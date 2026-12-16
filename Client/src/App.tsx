
// import { Route, Routes, useLocation } from "react-router-dom";
// import HomePage from "./pages/HomePage";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import "./globals.css";
// import LenisScroll from "./components/LenisScroll";

// import Login from "./pages/Login";
// import PrivacyPolicy from "./pages/PrivacyPolicy";
// import TermsOfService from "./pages/TermsOfService";

// export default function App() {
//     const location = useLocation();

//     const hideLayout = ["/login", "/privacy", "/terms"].includes(
//         location.pathname
//     );

//     return (
//         <>
//             <LenisScroll />

//             {!hideLayout && <Navbar />}

//             <Routes>
//                 <Route path="/" element={<HomePage />} />
//                 <Route path="/login" element={<Login />} />
//                 <Route path="/privacy" element={<PrivacyPolicy />} />
//                 <Route path="/terms" element={<TermsOfService />} />
//             </Routes>

//             {!hideLayout && <Footer />}
//         </>
//     );
// }
