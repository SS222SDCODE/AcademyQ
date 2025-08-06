// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Home from "../Component/Pages/Home";
// import Nav from "../Component/Navbar/Nav";
// import Footers from "../Component/Footer/Footers";
// import CourseItems from "../Component/Courses/CourseItems";
// import Pricing from "../Component/Pricing/Pricing";
// import Banner from "../Component/Banner/Banner";
// import Signin from "../Component/FormPages/Signin";
// import Signup from "../Component/FormPages/Signup";
// function App_Router() {
//   return (
//     <Router>
//       <Nav />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/course" element={<CourseItems />} />
//         <Route path="/pricing" element={<Pricing/>} />
//         <Route path="/about" element={<Banner/>} />
//         <Route path="/signin" element={<Signin/>} />
//         <Route path="/signup" element={<Signup/>} />
//       </Routes>
//       <Footers />
//     </Router>
//   )
// }

// export default App_Router;




// import React from "react";
// import {
//   BrowserRouter as Router,
//   Route,
//   Routes,
//   useLocation,
// } from "react-router-dom";
// import Home from "../Component/Pages/Home";
// import Nav from "../Component/Navbar/Nav";
// import Footers from "../Component/Footer/Footers";
// import Pricing from "../Component/Pricing/Pricing";
// import Banner from "../Component/Banner/Banner";
// import Signin from "../Component/FormPages/Signin";
// import Signup from "../Component/FormPages/Signup";
// import CourseDetails from "../Component/Courses/CourseDetails";
// import Cart from "../Component/Courses/Cart";

// import Payment from "../Component/Courses/Payment";
// import Courses from "../Component/Pages/Courses";



// function LayoutWrapper() {
//   const location = useLocation();
//   const hideLayout =
//     location.pathname === "/signin" || location.pathname === "/signup";

//   return (
//     <>
//       {!hideLayout && <Nav />}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/course" element={<Courses />} />{" "}
//         {/* ✅ All courses page */}
//         <Route path="/course/:id" element={<CourseDetails />} />{" "}
//         {/* ✅ Details */}
//         <Route path="/payment" element={<Payment />} />
//         {/* ✅ Payment page */}
//         <Route path="/cart" element={<Cart />} />
//         {/* ✅ Cart page */}
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/pricing" element={<Pricing />} />
//         <Route path="/about" element={<Banner />} />
//         <Route path="/signin" element={<Signin />} />
//         <Route path="/signup" element={<Signup />} />
//       </Routes>
//       {!hideLayout && <Footers />}
//     </>
//   );
// }

// function App_Router() {
//   return (
//     <Router>
//       <LayoutWrapper />
//     </Router>
//   );
// }

// export default App_Router;



import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Home from "../Component/Pages/Home";
import Nav from "../Component/Navbar/Nav";
import Footers from "../Component/Footer/Footers";
import Pricing from "../Component/Pricing/Pricing";
import Banner from "../Component/Banner/Banner";
import Signin from "../Component/FormPages/Signin";
import Signup from "../Component/FormPages/Signup";
import CourseDetails from "../Component/Courses/CourseDetails";
import Cart from "../Component/Courses/Cart";
import Payment from "../Component/Courses/Payment";
import Courses from "../Component/Pages/Courses";
import ProtectedRoute from "./ProtectedRoute";

function LayoutWrapper() {
  const location = useLocation();
  const hideLayout =
    location.pathname === "/signin" || location.pathname === "/signup";

  return (
    <>
      {!hideLayout && <Nav />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Courses />} />

        {/* ✅ Protected Routes */}
        <Route
          path="/course/:id"
          element={
            <ProtectedRoute>
              <CourseDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          }
        />

        {/* ✅ Public Routes */}
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<Banner />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      {!hideLayout && <Footers />}
    </>
  );
}

function App_Router() {
  return (
    <Router>
      <LayoutWrapper />
    </Router>
  );
}

export default App_Router;
