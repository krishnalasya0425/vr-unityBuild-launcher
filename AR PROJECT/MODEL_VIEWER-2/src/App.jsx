
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import AdminDashboard from "./pages/AdminDashboard";
// import UserDashboard from "./pages/UserDashboard";
// import VRViewer from "./pages/VRViewer";
// import LandingPage from "./pages/LandingPage"; // 👈 new
// import AboutUs from "./pages/AboutUs";
// import { ThemeProvider } from "./context/ThemeContext";
// import ForgotPassword from "./pages/ForgotPassword";
// import "./index.css"

// const PrivateRoute = ({ children, role }) => {
//   const token = localStorage.getItem("token");
//   const userRole = localStorage.getItem("role");

//   if (!token) return <Navigate to="/login" />;
//   if (role && userRole !== role) return <Navigate to="/login" />;

//   return children;
// };

// function App() {
//   return (
//     <ThemeProvider>
//     <BrowserRouter>
//       <Routes>
   
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/about" element={<AboutUs />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//          <Route path="/forgot-password" element={<ForgotPassword />} />

//         <Route
//           path="/admin"
//           element={
//             <PrivateRoute role="admin">
//               <AdminDashboard />
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/user"
//           element={
//             <PrivateRoute role="user">
//               <UserDashboard />
//             </PrivateRoute>
//           }
//         />
//         <Route path="/vr-viewer" element={<VRViewer />} />
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </BrowserRouter>
//     </ThemeProvider>
//   );
// }

// export default App;




import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import VRViewer from "./pages/VRViewer";
import LandingPage from "./pages/LandingPage";
import AboutUs from "./pages/AboutUs";
import { ThemeProvider } from "./context/ThemeContext";
import ForgotPassword from "./pages/ForgotPassword";
import "./index.css";

const PrivateRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");
  const location = useLocation();
  const [isInitialCheck, setIsInitialCheck] = useState(true);

  useEffect(() => {
    setIsInitialCheck(false);
  }, []);

  // Don't redirect on initial render
  if (isInitialCheck) {
    return null; // or a loading spinner
  }

  // If no token, redirect to login
  if (!token) {
    // Only redirect if we're not already going to login
    if (location.pathname !== '/login') {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }
    return children;
  }

  // If role doesn't match, redirect to appropriate dashboard
  if (role && userRole !== role) {
    const redirectTo = userRole === 'admin' ? '/admin' : '/user';
    // Only redirect if we're not already on the correct path
    if (!location.pathname.startsWith(redirectTo)) {
      return <Navigate to={redirectTo} replace />;
    }
  }

  return children;
};

function App() {
  return (
    <ThemeProvider>
    <BrowserRouter>
      <Routes>
   
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/admin"
          element={
            <PrivateRoute role="admin">
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/user"
          element={
            <PrivateRoute role="user">
              <UserDashboard />
            </PrivateRoute>
          }
        />
        <Route path="/vr-viewer" element={<VRViewer />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;