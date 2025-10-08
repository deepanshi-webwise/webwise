// import {
//   Outlet,
//   Route,
//   BrowserRouter as Router,
//   Routes,
// } from "react-router-dom";
// import "./App.css";
// import Footer from "./components/Footer";
// import Home from "./components/Home";
// import { Navbar } from "./components/Navbar";
// import { Toaster } from "./components/ui/toaster";
// import { ThemeProvider } from "./context/ThemeContext";
// import ScrollToTop from "./hooks/scrollToTop";
// import AboutUs from "./pages/AboutUs";
// import CaseStudy from "./pages/CaseStudy";
// import CaseStudyLayout from "./pages/CaseStudyLayout";
// import ContactUs from "./pages/Contact";
// import Disclaimer from "./pages/Disclaimer";
// import IndustryLayout from "./pages/IndustryLayout";
// import OurTeam from "./pages/OurTeams";
// import PrivacyPolicy from "./pages/PrivacyPolicy";
// import ServicesLayout from "./pages/ServicesLayout";
// import ServicesPage from "./pages/ServicesPage";
// import TermsAndConditions from "./pages/TermsAndCondition";

// function App() {
//   return (
//     <ThemeProvider>
//       <Router>
//         <ScrollToTop />
//         <Toaster />
//         <Routes>
//           {/* Define your main layout with header and footer */}
//           <Route
//             element={
//               <>
//                 <Navbar />
//                 <main>
//                   <Outlet />
//                 </main>
//                 <Footer />
//               </>
//             }
//           >
//             <Route path="/" element={<Home />} />
//             <Route path="/about-us" element={<AboutUs />} />
//             <Route path="/contact-us" element={<ContactUs />} />
//             <Route path="/privacy" element={<PrivacyPolicy />} />
//             <Route path="/tnc" element={<TermsAndConditions />} />
//             <Route path="/disclaimer" element={<Disclaimer />} />
//             <Route path="/industries/:industry" element={<IndustryLayout />} />
//             <Route path="/services" element={<ServicesPage />} />
//             <Route path="/services/:service" element={<ServicesLayout />} />
//             <Route path="/team" element={<OurTeam />} />
//             <Route path="/case-study" element={<CaseStudy />} />
//             <Route path="/case/:caseId" element={<CaseStudyLayout />} />
//           </Route>

//           {/* Catch-all route without layout */}
//           <Route
//             path="*"
//             element={

//                 <h4 style={{ textAlign: "center" }}>404 - Page Not Found</h4>

//             }
//           />
//         </Routes>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;

import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Home from "./components/Home";
import { Navbar } from "./components/Navbar";
import { Toaster } from "./components/ui/toaster";
import { ThemeProvider } from "./context/ThemeContext";
import ScrollToTop from "./hooks/scrollToTop";
import AboutUs from "./pages/AboutUs";
import CaseStudy from "./pages/CaseStudy";
import CaseStudyLayout from "./pages/CaseStudyLayout";
import ContactUs from "./pages/Contact";
import Disclaimer from "./pages/Disclaimer";
import IndustryLayout from "./pages/IndustryLayout";
import OurTeam from "./pages/OurTeams";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ServicesLayout from "./pages/ServicesLayout";
import ServicesPage from "./pages/ServicesPage";
import TermsAndConditions from "./pages/TermsAndCondition";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <Toaster />
        <Navbar />
        <main>
          <Routes>
            {/* Valid Routes */}
            <Route path="/*" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/tnc" element={<TermsAndConditions />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/industries/:industry" element={<IndustryLayout />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:service" element={<ServicesLayout />} />
            <Route path="/team" element={<OurTeam />} />
            <Route path="/case-study" element={<CaseStudy />} />
            <Route path="/case/:caseId" element={<CaseStudyLayout />} />

            {/* Catch-All Route for Invalid Paths */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
