// import { useState } from "react";
// import { Routes, Route } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import LandingPage from "./pages/LandingPage";
// import SignUp from "./pages/SignUp";
// import SignIn from "./pages/SignIn";
// import Home from "./pages/Home";
// import Insights from "./pages/Insights";
// import Profile from "./pages/Profile";
// import Settings from "./pages/Settings";
// import ForgotPassword from "./pages/ForgotPassword";
// import Notesboard from "./pages/Notesboard";
// function App() {
//   return (
//     <div>
//       <AnimatePresence mode="wait">
//         <Routes>
//           <Route
//             path="/"
//             element={
//               <motion.div
//                 key="landing"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <LandingPage />
//               </motion.div>
//             }
//           />
//           <Route
//             path="/signup"
//             element={
//               <motion.div
//                 key="signup"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <SignUp />
//               </motion.div>
//             }
//           />
//           <Route
//             path="/signin"
//             element={
//               <motion.div
//                 key="signin"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <SignIn />
//               </motion.div>
//             }
//           />
//           <Route
//             path="/home"
//             element={
//               <motion.div
//                 key="home"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <Home />
//               </motion.div>
//             }
//           />
//           <Route
//             path="/insights"
//             element={
//               <motion.div
//                 key="insights"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <Insights />
//               </motion.div>
//             }
//           />
//           <Route
//             path="/profile"
//             element={
//               <motion.div
//                 key="profile"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <Profile />
//               </motion.div>
//             }
//           />
//           <Route
//             path="/settings"
//             element={
//               <motion.div
//                 key="settings"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <Settings />
//               </motion.div>
//             }
//           />
//           <Route
//             path="/forgot-password"
//             element={
//               <motion.div
//                 key="forgot"
//                 initial={{ opacity: 0, x: 20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -20 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <ForgotPassword />
//               </motion.div>
//             }
//           />
//         </Routes>
//       </AnimatePresence>
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import LandingPage from "./pages/LandingPage";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Home from "./pages/Home";
import Insights from "./pages/Insights";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import ForgotPassword from "./pages/ForgotPassword";
import Notesboard from "./pages/Notesboard";

function App() {
  return (
    <div>
      <AnimatePresence mode="wait">
        <Routes>
          <Route
            path="/"
            element={
              <motion.div
                key="landing"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <LandingPage />
              </motion.div>
            }
          />
          <Route
            path="/signup"
            element={
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <SignUp />
              </motion.div>
            }
          />
          <Route
            path="/signin"
            element={
              <motion.div
                key="signin"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <SignIn />
              </motion.div>
            }
          />
          <Route
            path="/home"
            element={
              <motion.div
                key="home"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Home />
              </motion.div>
            }
          />
          <Route
            path="/insights"
            element={
              <motion.div
                key="insights"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Insights />
              </motion.div>
            }
          />
          <Route
            path="/profile"
            element={
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Profile />
              </motion.div>
            }
          />
          <Route
            path="/settings"
            element={
              <motion.div
                key="settings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Settings />
              </motion.div>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <motion.div
                key="forgot"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <ForgotPassword />
              </motion.div>
            }
          />
          <Route
            path="/notes/view/:token"
            element={
              <motion.div
                key="notesboard"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Notesboard />
              </motion.div>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
