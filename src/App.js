import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Seo from './components/Seo';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import ServiceFaqs from './components/home/ServiceFaqs';
import { serviceFaqs } from './data/serviceFaqs';
import { routes } from './routes';

// Router-agnostic page shell, shared by the browser app and the prerenderer.
export const AppShell = () => (
  <>
    <ScrollToTop />
    <div className="App">
      <Header />
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
        <Routes>
          {routes.map(({ path, Page, props, themed }) => (
            <Route key={path} path={path} element={(
              <>
                {themed ? <div className="tp"><Page {...props} /></div> : <Page {...props} />}
                {serviceFaqs[path] && <ServiceFaqs path={path} />}
              </>
            )} />
          ))}

          {/* Old URLs. vercel.json redirects these on the server too. */}
          <Route path="/slidedeck" element={<Navigate to="/" replace />} />
          <Route path="/blog" element={<Navigate to="/resources/news" replace />} />
          <Route path="/resources/blogs" element={<Navigate to="/resources/news" replace />} />
        </Routes>
      </Suspense>
      <Footer />
    </div>
    <CookieConsent />
    <Seo />
  </>
);

function App() {
  useEffect(() => {
    // Only disable in production
    if (process.env.NODE_ENV === "production") {
      const handleContextMenu = (e) => {
        e.preventDefault();
      };

      const handleKeyDown = (e) => {
        if (
          e.key === "F12" ||
          (e.ctrlKey && e.shiftKey && e.key === "I") ||
          (e.ctrlKey && e.ctrlKey && e.key === "J") ||
          (e.ctrlKey && e.key === "u")
        ) {
          e.preventDefault();
        }
      };

      document.addEventListener("contextmenu", handleContextMenu);
      document.addEventListener("keydown", handleKeyDown);

      return () => {
        document.removeEventListener("contextmenu", handleContextMenu);
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, []);
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
