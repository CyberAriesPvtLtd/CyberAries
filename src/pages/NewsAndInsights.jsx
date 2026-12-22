import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, BookOpen, Bell, ArrowRight } from 'lucide-react';
import './NewsAndInsights.css';
import heroBg from '../images/news-insights/news-insights-hero.webp';
import { insightsData } from '../data/insights';

export const calculateReadingTime = (text) => {
  if (!text) return "1 min read";
  const wordsPerMinute = 225;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return `${minutes} min read`;
};

const NewsAndInsights = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const section = document.getElementById("all-publications");
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredInsights = insightsData.filter(insight => {
    if (activeCategory === "ALL") return true;
    return insight.category === activeCategory;
  });

  return (
    <div className="news-insights-page">
      {/* 1. PREMIUM DARK HERO SECTION */}
      <section className="insights-hero bg-dark-cyber" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="tech-bg-effects">
          <div className="hero-cyber-grid"></div>
          <div className="hero-glow-overlay"></div>
        </div>
        <div className="container insights-hero-content">
          <div className="breadcrumb-nav">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-active">News & Insights</span>
          </div>
          <h1 className="hero-title">News & Insights</h1>
          <p className="hero-subtitle">
            Cybersecurity perspectives, compliance intelligence, and industry insights from the CyberAries team.
          </p>
        </div>
      </section>

      {/* 2. OFF-WHITE FEATURED INSIGHT */}
      <section className="featured-insight-section bg-light">
        <div className="container">
          <div className="section-header-minimal">
            <span className="accent-label-red">Featured insight</span>
          </div>
          <div className="featured-card">
            <div className="featured-card-content">
              <div className="featured-meta">
                <span className="meta-category">{insightsData[0].category}</span>
                <span className="meta-dot">•</span>
                <span className="meta-read-time">{calculateReadingTime(insightsData[0].content)}</span>
              </div>
              <h2 className="featured-title">{insightsData[0].title}</h2>
              <p className="featured-desc">{insightsData[0].subtitle}</p>
              <Link to={`/resources/news/${insightsData[0].id}`} className="read-more-btn">
                Read insight <ArrowRight size={16} className="btn-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHITE + SUBTLE GRID LATEST INSIGHTS */}
      <section className="latest-insights-section bg-white-grid">
        <div className="container">
          <div className="section-header-minimal">
            <span className="accent-label-red">Publications</span>
            <h2 className="section-title-editorial">Latest insights</h2>
          </div>

          <div className="insights-grid">
            {insightsData.slice(1).map((insight) => (
              <div key={insight.id} className="insight-card-editorial">
                <div className="card-top-indicator"></div>
                <div className="card-category">{insight.category}</div>
                <h3 className="card-heading-editorial">{insight.title}</h3>
                <p className="card-desc-editorial">{insight.subtitle}</p>
                <div className="card-footer-editorial">
                  <span className="card-read-time">{calculateReadingTime(insight.content)}</span>
                  <Link to={`/resources/news/${insight.id}`} className="card-link-editorial">
                    Read insight <ArrowRight size={14} className="link-arrow" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OFF-WHITE EXPLORE OUR INSIGHTS */}
      <section className="explore-categories-section bg-light">
        <div className="container">
          <div className="section-header-minimal">
            <span className="accent-label-red">Categories</span>
            <h2 className="section-title-editorial">Explore our insights</h2>
          </div>
          <div className="categories-grid">
            <div className="category-card-editorial" onClick={() => handleCategoryChange("Cybersecurity insights")}>
              <div className="category-card-icon">
                <Shield size={24} className="cat-icon" />
              </div>
              <div className="category-card-num">01</div>
              <h3 className="category-card-title">Cybersecurity Insights</h3>
              <p className="category-card-text">Technical, actionable, and practical cybersecurity knowledge designed for security practitioners and technology leaders.</p>
            </div>

            <div className="category-card-editorial" onClick={() => handleCategoryChange("GRC and compliance")}>
              <div className="category-card-icon">
                <BookOpen size={24} className="cat-icon" />
              </div>
              <div className="category-card-num">02</div>
              <h3 className="category-card-title">GRC & Compliance</h3>
              <p className="category-card-text">Expert reviews on frameworks such as ISO, RBI Guidelines, DPDP, compliance, privacy, risk management, and governance standards.</p>
            </div>

            <div className="category-card-editorial" onClick={() => handleCategoryChange("CyberAries updates")}>
              <div className="category-card-icon">
                <Bell size={24} className="cat-icon" />
              </div>
              <div className="category-card-num">03</div>
              <h3 className="category-card-title">CyberAries Updates</h3>
              <p className="category-card-text">Official announcements, team developments, certification events, and major product/platform updates from CyberAries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHITE + SUBTLE GRID FILTER & CONTENT */}
      <section className="filter-insights-section bg-white-grid" id="all-publications">
        <div className="container">
          <div className="filter-bar">
            <button 
              className={`filter-tab ${activeCategory === "ALL" ? "is-active" : ""}`}
              onClick={() => setActiveCategory("ALL")}
            >
              All
            </button>
            <button 
              className={`filter-tab ${activeCategory === "Cybersecurity insights" ? "is-active" : ""}`}
              onClick={() => setActiveCategory("Cybersecurity insights")}
            >
              Cybersecurity insights
            </button>
            <button 
              className={`filter-tab ${activeCategory === "GRC and compliance" ? "is-active" : ""}`}
              onClick={() => setActiveCategory("GRC and compliance")}
            >
              GRC and compliance
            </button>
            <button 
              className={`filter-tab ${activeCategory === "CyberAries updates" ? "is-active" : ""}`}
              onClick={() => setActiveCategory("CyberAries updates")}
            >
              CyberAries updates
            </button>
          </div>

          <div className="filtered-results-container">
            {activeCategory === "CyberAries updates" ? (
              /* Intentional Empty State */
              <div className="insights-empty-state">
                <div className="empty-state-icon">
                  <Bell size={32} />
                </div>
                <h3 className="empty-state-title">CyberAries Updates Coming Soon</h3>
                <p className="empty-state-desc">
                  We're preparing updates, announcements, and corporate insights. Check back soon for the latest news from CyberAries.
                </p>
              </div>
            ) : filteredInsights.length === 0 ? (
              <div className="insights-empty-state">
                <h3 className="empty-state-title">No Insights Found</h3>
                <p className="empty-state-desc">There are currently no insights matching this category.</p>
              </div>
            ) : (
              <div className="filtered-insights-list">
                {filteredInsights.map((insight) => (
                  <div key={insight.id} className="list-insight-item">
                    <div className="list-meta">
                      <span className="list-category">{insight.category}</span>
                      <span className="list-dot">•</span>
                      <span className="list-date">{insight.date}</span>
                      <span className="list-dot">•</span>
                      <span className="list-read-time">{calculateReadingTime(insight.content)}</span>
                    </div>
                    <h3 className="list-title">
                      <Link to={`/resources/news/${insight.id}`} className="list-title-link">
                        {insight.title}
                      </Link>
                    </h3>
                    <p className="list-subtitle">{insight.subtitle}</p>
                    <Link to={`/resources/news/${insight.id}`} className="list-read-more">
                      Read insight <ArrowRight size={14} className="list-arrow" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsAndInsights;
