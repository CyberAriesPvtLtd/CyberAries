import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Clock,
  Calendar as CalendarIcon,
  Globe,
  ChevronLeft,
  ChevronRight,
  Phone,
  Video,
  AlertCircle,
  Copy,
  Check
} from "lucide-react";
import logoImage from "../images/logos/cyberaries-logo.webp";
import "./appointment.css";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const TIMEZONES = [
  { value: "Asia/Kolkata", label: "Asia/Calcutta (GMT+5:30)" },
  { value: "America/New_York", label: "America/New_York (EST/EDT)" },
  { value: "America/Los_Angeles", label: "America/Los_Angeles (PST/PDT)" },
  { value: "Europe/London", label: "Europe/London (GMT/BST)" },
  { value: "Asia/Dubai", label: "Asia/Dubai (GST)" },
  { value: "Asia/Singapore", label: "Asia/Singapore (SGT)" }
];

const DEFAULT_SLOTS = [
  "9:00 am", "9:30 am", "10:00 am", "10:30 am", "11:00 am", "11:30 am",
  "12:00 pm", "12:30 pm", "1:00 pm", "1:30 pm", "2:00 pm", "2:30 pm",
  "3:00 pm", "3:30 pm", "4:00 pm", "4:30 pm", "5:00 pm", "5:30 pm"
];

function formatDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatFriendlyDate(dateObj) {
  const dayName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dateObj.getDay()];
  const d = dateObj.getDate();
  const monthName = MONTH_NAMES[dateObj.getMonth()].substring(0, 3);
  const y = dateObj.getFullYear();
  return `${dayName}, ${d} ${monthName} ${y}`;
}

function formatLongDate(dateObj) {
  return dateObj.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function calculateEndTime(startTimeStr) {
  const match = startTimeStr.match(/(\d{1,2}):(\d{2})\s*(am|pm)/i);
  if (!match) return startTimeStr;
  let h = parseInt(match[1], 10);
  let m = parseInt(match[2], 10);
  let ampm = match[3].toLowerCase();

  m += 30;
  if (m >= 60) {
    m -= 60;
    h += 1;
    if (h === 12) {
      ampm = ampm === "am" ? "pm" : "am";
    } else if (h > 12) {
      h -= 12;
    }
  }

  const mStr = String(m).padStart(2, "0");
  return `${h}:${mStr} ${ampm}`;
}

// A number without a country code needs at least ten digits, as in India.
function isPhoneNumber(value) {
  const digits = value.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(value) && digits <= 15 && digits >= (value.startsWith("+") ? 8 : 10);
}

// Google's own booking page for the same consultation. It works even when our
// form cannot reach the calendar.
const GOOGLE_BOOKING_PAGE = "https://calendar.app.google/4GFSzhyHvSv41A7UA";

const BOOKING_FAILED =
  "We could not confirm your booking. Please try again, or call +91 88284 95202 or email info@cyberaries.com and we will book it for you.";

export default function Appointment() {
  // Step navigation: 1: Service Overview, 2: Calendar & Slots, 3: Details Form, 4: Confirmation
  const [step, setStep] = useState(1);

  // Calendar State
  const today = useMemo(() => new Date(), []);
  const [currentMonthDate, setCurrentMonthDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [activeSlotPending, setActiveSlotPending] = useState("");
  const [timezone, setTimezone] = useState("Asia/Kolkata");

  // Slots State
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Form State
  const [meetingType, setMeetingType] = useState("Video call");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [slotUnavailableError, setSlotUnavailableError] = useState(false);
  const [bookingFailed, setBookingFailed] = useState(false);

  // Booking Result State
  const [bookingResult, setBookingResult] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const isVideoCall = !!bookingResult && bookingResult.meetingType === "Video call";
  const bookedHeading = useRef(null);

  // Scroll to top on step change. The confirmation heading takes focus so
  // screen readers announce that the booking went through.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (step === 4 && bookedHeading.current) bookedHeading.current.focus({ preventScroll: true });
  }, [step]);

  // Fetch available slots when selectedDate or timezone changes
  const fetchSlotsForDate = useCallback(async (dateKey, tz) => {
    setLoadingSlots(true);
    setErrorMessage("");
    setSlotUnavailableError(false);

    try {
      const res = await fetch(`/api/booking/slots?date=${encodeURIComponent(dateKey)}&timezone=${encodeURIComponent(tz)}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.success && Array.isArray(data.slots)) {
          setAvailableSlots(data.slots);
          return;
        }
      }
      // Fallback slots if API is unreachable or offline
      filterLocalSlots(dateKey);
    } catch (err) {
      console.warn("Slots fetch note (using local fallback):", err.message);
      filterLocalSlots(dateKey);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  const filterLocalSlots = (dateKey) => {
    const parts = dateKey.split("-").map(Number);
    const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
    const now = new Date();

    const isToday =
      now.getFullYear() === dateObj.getFullYear() &&
      now.getMonth() === dateObj.getMonth() &&
      now.getDate() === dateObj.getDate();

    if (!isToday) {
      setAvailableSlots(DEFAULT_SLOTS);
      return;
    }

    const currentH = now.getHours();
    const currentM = now.getMinutes();

    const filtered = DEFAULT_SLOTS.filter((s) => {
      const match = s.match(/(\d{1,2}):(\d{2})\s*(am|pm)/i);
      if (!match) return true;
      let h = parseInt(match[1], 10);
      const m = parseInt(match[2], 10);
      const ampm = match[3].toLowerCase();
      if (ampm === "pm" && h < 12) h += 12;
      if (ampm === "am" && h === 12) h = 0;
      return h > currentH || (h === currentH && m > currentM);
    });

    setAvailableSlots(filtered);
  };

  const handleDateSelect = (dObj) => {
    setSelectedDate(dObj);
    setSelectedTime("");
    setActiveSlotPending("");
    setErrorMessage("");
    const dateKey = formatDateKey(dObj);
    fetchSlotsForDate(dateKey, timezone);
  };

  const handleSlotClick = (slotStr) => {
    setActiveSlotPending(slotStr);
  };

  const handleConfirmSlot = (slotStr) => {
    setSelectedTime(slotStr);
    setErrorMessage("");
    setBookingFailed(false);
    setStep(3);
  };

  // Month navigation
  const prevMonth = () => {
    const prev = new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() - 1, 1);
    const todayMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    if (prev >= todayMonth) {
      setCurrentMonthDate(prev);
    }
  };

  const nextMonth = () => {
    const next = new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() + 1, 1);
    setCurrentMonthDate(next);
  };

  // Generate calendar days grid (Monday to Sunday)
  const calendarGrid = useMemo(() => {
    const year = currentMonthDate.getFullYear();
    const month = currentMonthDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Monday-based indexing: Sunday is 6, Monday is 0
    let startDay = firstDayOfMonth.getDay() - 1;
    if (startDay < 0) startDay = 6;

    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const grid = [];

    // Previous month padding
    for (let i = startDay - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      grid.push({
        date: new Date(year, month - 1, dayNum),
        dayNum,
        isCurrentMonth: false,
        isPast: true
      });
    }

    // Current month days
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();

    for (let day = 1; day <= daysInMonth; day++) {
      const dObj = new Date(year, month, day);
      const isPast = dObj.getTime() < todayMidnight;
      const isToday = dObj.getTime() === todayMidnight;

      grid.push({
        date: dObj,
        dayNum: day,
        isCurrentMonth: true,
        isPast,
        isToday
      });
    }

    // Trailing padding to make complete rows (multiples of 7)
    const remaining = 7 - (grid.length % 7);
    if (remaining < 7) {
      for (let i = 1; i <= remaining; i++) {
        grid.push({
          date: new Date(year, month + 1, i),
          dayNum: i,
          isCurrentMonth: false,
          isPast: false
        });
      }
    }

    return grid;
  }, [currentMonthDate, today]);

  // Can go to previous month?
  const canGoPrev = useMemo(() => {
    const todayMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    return currentMonthDate > todayMonth;
  }, [currentMonthDate, today]);

  // Submit Booking Form
  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setBookingFailed(false);
    setSlotUnavailableError(false);

    if (!name.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    const isPhoneCall = meetingType === "Phone call";
    if (isPhoneCall && !phone.trim()) {
      setErrorMessage("Please enter the phone number we should call.");
      return;
    }
    if (isPhoneCall && !isPhoneNumber(phone.trim())) {
      setErrorMessage("Please enter a valid phone number. Add the country code if it is outside India.");
      return;
    }

    if (!selectedDate || !selectedTime) {
      setErrorMessage("Session expired. Please select a date and time slot.");
      setStep(2);
      return;
    }

    setSubmitting(true);

    const payload = {
      date: formatDateKey(selectedDate),
      time: selectedTime,
      name: name.trim(),
      email: email.trim(),
      ...(isPhoneCall && { phone: phone.trim() }),
      meetingType,
      note: note.trim(),
      timezone
    };

    try {
      const res = await fetch("/api/booking/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.status === 409 || data.code === "SLOT_UNAVAILABLE") {
        setSlotUnavailableError(true);
        setErrorMessage(data.error || "The selected time slot is no longer available. Please select another slot.");
        setSubmitting(false);
        return;
      }

      if (res.ok && data.success) {
        setBookingResult({
          ...data,
          phone: payload.phone,
          dateObj: selectedDate,
          timeStr: selectedTime,
          endTimeStr: calculateEndTime(selectedTime)
        });
        setStep(4);
      } else {
        setErrorMessage(data.error || BOOKING_FAILED);
        setBookingFailed(res.status >= 500);
      }
    } catch (err) {
      console.error("Booking error:", err);
      // Never show a confirmation we did not receive: the visitor would wait
      // for a call nobody knows about.
      setErrorMessage(BOOKING_FAILED);
      setBookingFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMeetLink = () => {
    if (bookingResult && bookingResult.meetLink) {
      navigator.clipboard.writeText(bookingResult.meetLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const generateGoogleCalendarUrl = () => {
    if (!bookingResult || !selectedDate) return "#";
    const dateStr = formatDateKey(selectedDate).replace(/-/g, "");
    const title = encodeURIComponent("CyberAries Free Cybersecurity Consultation");
    const details = encodeURIComponent(
      `Free Cybersecurity Consultation (30 mins)\nMeeting Type: ${bookingResult.meetingType}\n${bookingResult.meetLink ? "Google Meet: " + bookingResult.meetLink + "\n" : ""}Organized by CyberAries Pvt Ltd`
    );
    const toStamp = (t) => {
      const [, h, m, ampm] = t.match(/(\d{1,2}):(\d{2})\s*(am|pm)/i);
      const hour = (Number(h) % 12) + (ampm.toLowerCase() === "pm" ? 12 : 0);
      return `${dateStr}T${String(hour).padStart(2, "0")}${m}00`;
    };
    const start = toStamp(bookingResult.timeStr);
    const end = toStamp(bookingResult.endTimeStr);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${start}/${end}&ctz=${encodeURIComponent(timezone)}`;
  };

  const resetBookingFlow = () => {
    setStep(1);
    setSelectedDate(null);
    setSelectedTime("");
    setActiveSlotPending("");
    setName("");
    setEmail("");
    setPhone("");
    setNote("");
    setErrorMessage("");
    setSlotUnavailableError(false);
    setBookingResult(null);
  };

  return (
    <div className="appointment-page-wrapper">
      <div className="appointment-card-container">
        
        {/* Top Native Badge */}
        {step !== 4 && (
          <div className="card-top-tab">
            <span className="card-tab-badge">CyberAries Consultation</span>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 1: SERVICE OVERVIEW CARD                                             */}
        {/* ========================================================================= */}
        {step === 1 && (
          <div className="booking-step-overview" data-testid="booking-step-1">
            <div className="overview-header-section">
              <div className="logo-badge-wrapper">
                <img src={logoImage} alt="CyberAries" className="consultation-logo" />
              </div>
              <h1 className="consultation-main-title">
                CyberAries Pvt Ltd – Free Cybersecurity Consultation
              </h1>
              <p className="consultation-overview-desc">
                CyberAries provides professional cybersecurity services including VAPT, SOC, cloud security, and compliance assessments. This free consultation helps you: <span className="highlight-check">✓ Identify real security risks</span> <span className="highlight-check">✓ Understand attack exposure</span> <span className="highlight-check">✓ Plan the right defense strategy</span> Confidential. Expert-led. Obligation-free.
              </p>
            </div>

            <div className="services-list-container">
              <button
                type="button"
                className="service-selection-card"
                onClick={() => setStep(2)}
                data-testid="select-consultation-btn"
                aria-label="Select Free Cybersecurity Consultation"
              >
                <div className="service-card-content">
                  <div className="service-card-title-row">
                    <h2 className="service-card-title">Free Cybersecurity Consultation</h2>
                    <ChevronRight className="service-card-chevron" size={20} />
                  </div>
                  <p className="service-card-desc">
                    Get a free 30-minute consultation with CyberAries cybersecurity experts. We'll understand your security requirements, identify potential risks, and guide you on the best protection strategy for your organization.
                  </p>
                  <div className="service-duration-badge">
                    <Clock size={15} />
                    <span>30 mins</span>
                  </div>
                </div>
              </button>
              <p className="google-booking-note">
                You can also <a href={GOOGLE_BOOKING_PAGE} target="_blank" rel="noopener noreferrer">pick a time on Google Calendar</a>.
              </p>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 2: CALENDAR & TIME SLOTS SELECTION                                   */}
        {/* ========================================================================= */}
        {step === 2 && (
          <div className="booking-step-calendar" data-testid="booking-step-2">
            <button
              type="button"
              className="booking-back-nav"
              onClick={() => setStep(1)}
              data-testid="calendar-back-btn"
            >
              <ChevronLeft size={18} />
              <span>Back</span>
            </button>

            <div className="calendar-step-layout">
              {/* Left Column: Service Details */}
              <div className="calendar-left-summary">
                <img src={logoImage} alt="CyberAries" className="summary-logo" />
                <h2 className="summary-service-title">Free Cybersecurity Consultation</h2>
                <div className="summary-duration-badge">
                  <Clock size={15} />
                  <span>30 mins</span>
                </div>
                <p className="summary-service-desc">
                  Get a free 30-minute consultation with CyberAries cybersecurity experts. We'll understand your security requirements, identify potential risks, and guide you on the best protection strategy for your organization. No cost. No obligation. Just expert advice.
                </p>
              </div>

              {/* Center Column: Interactive Month Calendar */}
              <div className="calendar-center-widget">
                <div className="calendar-month-header">
                  <span className="current-month-heading">
                    {MONTH_NAMES[currentMonthDate.getMonth()]} {currentMonthDate.getFullYear()}
                  </span>
                  <div className="month-nav-controls">
                    <button
                      type="button"
                      className="month-nav-btn"
                      onClick={prevMonth}
                      disabled={!canGoPrev}
                      aria-label="Previous Month"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="month-nav-btn"
                      onClick={nextMonth}
                      aria-label="Next Month"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>

                <div className="calendar-day-names-row">
                  {DAY_NAMES.map((dn) => (
                    <div key={dn} className="calendar-day-header-cell">
                      {dn}
                    </div>
                  ))}
                </div>

                <div className="calendar-days-grid" role="grid">
                  {calendarGrid.map((item, idx) => {
                    const isSelected = selectedDate && formatDateKey(selectedDate) === formatDateKey(item.date);
                    const isDisabled = item.isPast || !item.isCurrentMonth;

                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`calendar-date-cell ${item.isCurrentMonth ? "in-month" : "out-month"} ${isSelected ? "selected" : ""} ${isDisabled ? "disabled" : "active"} ${item.isToday ? "today" : ""}`}
                        disabled={isDisabled}
                        onClick={() => handleDateSelect(item.date)}
                        aria-label={`Select ${formatFriendlyDate(item.date)}`}
                      >
                        <span className="date-number">{item.dayNum}</span>
                        {item.isToday && !isSelected && <span className="today-dot" />}
                      </button>
                    );
                  })}
                </div>

                {/* Timezone Selector */}
                <div className="calendar-timezone-footer">
                  <label htmlFor="timezone-select" className="timezone-label">
                    Timezone
                  </label>
                  <div className="timezone-input-wrapper">
                    <Globe size={16} className="timezone-globe-icon" />
                    <select
                      id="timezone-select"
                      className="timezone-dropdown"
                      value={timezone}
                      onChange={(e) => {
                        const newTz = e.target.value;
                        setTimezone(newTz);
                        if (selectedDate) {
                          fetchSlotsForDate(formatDateKey(selectedDate), newTz);
                        }
                      }}
                    >
                      {TIMEZONES.map((tz) => (
                        <option key={tz.value} value={tz.value}>
                          {tz.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Column: Time Slots */}
              {selectedDate && (
                <div className="calendar-right-slots" data-testid="slots-column">
                  <div className="slots-header-date">
                    {formatFriendlyDate(selectedDate)}
                  </div>

                  {loadingSlots ? (
                    <div className="slots-loading-state">
                      <div className="slot-skeleton" />
                      <div className="slot-skeleton" />
                      <div className="slot-skeleton" />
                      <div className="slot-skeleton" />
                    </div>
                  ) : availableSlots.length === 0 ? (
                    <div className="no-slots-notice">
                      <p>No available slots for this date. Please pick another date.</p>
                    </div>
                  ) : (
                    <div className="slots-buttons-list">
                      {availableSlots.map((slotStr) => {
                        const isPending = activeSlotPending === slotStr;

                        return (
                          <div key={slotStr} className="slot-action-row">
                            <button
                              type="button"
                              className={`slot-time-btn ${isPending ? "active-pending" : ""}`}
                              onClick={() => handleSlotClick(slotStr)}
                              data-testid={`slot-${slotStr.replace(/[:\s]/g, "")}`}
                            >
                              {slotStr}
                            </button>
                            {isPending && (
                              <button
                                type="button"
                                className="slot-confirm-btn"
                                onClick={() => handleConfirmSlot(slotStr)}
                                data-testid="confirm-slot-btn"
                              >
                                Confirm
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 3: DETAILS FORM                                                      */}
        {/* ========================================================================= */}
        {step === 3 && (
          <div className="booking-step-form" data-testid="booking-step-3">
            <button
              type="button"
              className="booking-back-nav"
              onClick={() => setStep(2)}
              data-testid="form-back-btn"
            >
              <ChevronLeft size={18} />
              <span>Back</span>
            </button>

            <div className="form-step-layout">
              {/* Left Column: Summary of chosen date/time */}
              <div className="form-left-summary">
                <img src={logoImage} alt="CyberAries" className="summary-logo" />
                <h2 className="summary-service-title">Free Cybersecurity Consultation</h2>
                <div className="summary-duration-badge">
                  <Clock size={15} />
                  <span>30 mins</span>
                </div>

                <div className="chosen-slot-meta-card">
                  <div className="meta-item">
                    <Clock size={18} className="meta-icon" />
                    <span>{selectedTime} - {calculateEndTime(selectedTime)}</span>
                  </div>
                  <div className="meta-item">
                    <CalendarIcon size={18} className="meta-icon" />
                    <span>{selectedDate ? formatFriendlyDate(selectedDate) : ""}</span>
                  </div>
                  <div className="meta-item">
                    <Globe size={18} className="meta-icon" />
                    <span>
                      {TIMEZONES.find((tz) => tz.value === timezone)?.label || timezone}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Submission Form */}
              <div className="form-right-inputs">
                <form onSubmit={handleSubmitBooking} noValidate>
                  {/* Meeting Type Selection */}
                  <div className="form-field-group">
                    <label className="form-field-label">
                      Meeting Type<span className="required-star">*</span>
                    </label>
                    <div className="meeting-type-options-row">
                      <label
                        className={`meeting-type-option-card ${meetingType === "Phone call" ? "selected" : ""}`}
                      >
                        <input
                          type="radio"
                          name="meetingType"
                          value="Phone call"
                          checked={meetingType === "Phone call"}
                          onChange={() => setMeetingType("Phone call")}
                          className="meeting-radio-input"
                        />
                        <div className="meeting-option-details">
                          <div className="option-title-row">
                            <Phone size={16} />
                            <span className="option-title">Phone call</span>
                          </div>
                          <span className="option-subtext">Details will be sent on email</span>
                        </div>
                      </label>

                      <label
                        className={`meeting-type-option-card ${meetingType === "Video call" ? "selected" : ""}`}
                      >
                        <input
                          type="radio"
                          name="meetingType"
                          value="Video call"
                          checked={meetingType === "Video call"}
                          onChange={() => setMeetingType("Video call")}
                          className="meeting-radio-input"
                        />
                        <div className="meeting-option-details">
                          <div className="option-title-row">
                            <Video size={16} />
                            <span className="option-title">Video call</span>
                          </div>
                          <span className="option-subtext">Details will be sent on email</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Name Input */}
                  <div className="form-field-group">
                    <label htmlFor="booking-name" className="form-field-label">
                      Name<span className="required-star">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      className="form-text-input"
                      placeholder="Type here"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div className="form-field-group">
                    <label htmlFor="booking-email" className="form-field-label">
                      Email Address<span className="required-star">*</span>
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      className="form-text-input"
                      placeholder="Type here"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  {/* Phone Input: only for phone calls */}
                  {meetingType === "Phone call" && (
                    <div className="form-field-group">
                      <label htmlFor="booking-phone" className="form-field-label">
                        Phone Number<span className="required-star">*</span>
                      </label>
                      <p id="booking-phone-help" className="note-field-helper">
                        We will call you on this number. Add the country code if it is outside India.
                      </p>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        className="form-text-input"
                        placeholder="Type here"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        aria-describedby="booking-phone-help"
                        maxLength={25}
                        required
                      />
                    </div>
                  )}

                  {/* Note Input */}
                  <div className="form-field-group">
                    <label htmlFor="booking-note" className="form-field-label">
                      Note
                    </label>
                    <p className="note-field-helper">
                      Tell us about your security requirements, current challenges, or the services you're looking for.
                    </p>
                    <textarea
                      id="booking-note"
                      className="form-textarea-input"
                      placeholder="Type here"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>

                  {/* Error Banner */}
                  {errorMessage && (
                    <div className="form-error-banner" role="alert">
                      <AlertCircle size={18} className="error-icon" />
                      <div className="error-text-content">
                        <span>{errorMessage}</span>
                        {slotUnavailableError && (
                          <button
                            type="button"
                            className="error-retry-slot-btn"
                            onClick={() => {
                              setStep(2);
                              if (selectedDate) {
                                fetchSlotsForDate(formatDateKey(selectedDate), timezone);
                              }
                            }}
                          >
                            Choose another time
                          </button>
                        )}
                        {bookingFailed && (
                          <a className="error-google-link" href={GOOGLE_BOOKING_PAGE} target="_blank" rel="noopener noreferrer">
                            Book on Google Calendar instead
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Submit Action */}
                  <button
                    type="submit"
                    className="booking-submit-btn"
                    disabled={submitting}
                    data-testid="submit-booking-btn"
                  >
                    {submitting ? "Confirming..." : "Confirm"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 4: CONFIRMATION SUCCESS VIEW                                         */}
        {/* ========================================================================= */}
        {step === 4 && bookingResult && (
          <div className="booked" data-testid="booking-step-4">
            <div className="booked-head">
              <svg className="booked-tick" viewBox="0 0 30 24" aria-hidden="true">
                <path pathLength="1" d="M3 13c3 2 5 5 6 8C13 13 19 6 27 2" />
              </svg>
              <h1 ref={bookedHeading} tabIndex={-1}>Your consultation is booked</h1>
              <p>We sent a calendar invitation to <strong>{bookingResult.email}</strong></p>
            </div>

            <div className="booked-main">
              <p className="booked-date">
                {bookingResult.dateObj ? formatLongDate(bookingResult.dateObj) : bookingResult.date}
              </p>
              <p className="booked-time">{bookingResult.timeStr} to {bookingResult.endTimeStr}</p>
              <ul className="booked-facts">
                <li>
                  <Globe size={18} aria-hidden="true" />
                  {TIMEZONES.find((tz) => tz.value === (bookingResult.timezone || timezone))?.label || bookingResult.timezone}
                </li>
                <li>
                  {isVideoCall ? <Video size={18} aria-hidden="true" /> : <Phone size={18} aria-hidden="true" />}
                  {bookingResult.meetingType}, 30 minutes
                </li>
              </ul>

              {isVideoCall && bookingResult.meetLink && (
                <div className="booked-meet">
                  <a href={bookingResult.meetLink} target="_blank" rel="noopener noreferrer">
                    {bookingResult.meetLink}
                  </a>
                  <button type="button" onClick={handleCopyMeetLink}>
                    {copiedLink ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    <span aria-live="polite">{copiedLink ? "Copied" : "Copy link"}</span>
                  </button>
                </div>
              )}

              <div className="booked-actions">
                <a href={generateGoogleCalendarUrl()} target="_blank" rel="noopener noreferrer" className="booked-add">
                  <CalendarIcon size={18} aria-hidden="true" />
                  Add to Google Calendar
                </a>
                <button type="button" className="booked-again" onClick={resetBookingFlow}>
                  Book another consultation
                </button>
              </div>
            </div>

            <div className="booked-next">
              <h2>Before the call</h2>
              <ul>
                <li>
                  <h3>Check your inbox</h3>
                  <p>The invitation comes from Google Calendar. If you can't see it, look in your spam folder.</p>
                </li>
                <li>
                  {isVideoCall ? (
                    <>
                      <h3>Find your joining link</h3>
                      <p>
                        {bookingResult.meetLink
                          ? "Use the Google Meet link above. It is in your invitation too."
                          : "It should be in your invitation. If it isn't, contact us and we will send it."}
                      </p>
                    </>
                  ) : (
                    <>
                      <h3>Keep your phone free</h3>
                      <p>We will call you on <strong>{bookingResult.phone}</strong> at {bookingResult.timeStr}.</p>
                    </>
                  )}
                </li>
                <li>
                  <h3>Keep your papers handy</h3>
                  <p>A regulator's notice, a client questionnaire or your last audit report all help.</p>
                </li>
              </ul>
              <p className="booked-change">
                Need a different time? Call <a href="tel:+918828495202">+91 88284 95202</a> or
                email <a href="mailto:info@cyberaries.com">info@cyberaries.com</a>.
              </p>
              <Link to="/" className="booked-home">Back to home</Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}