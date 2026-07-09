// import React, { useState } from "react";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import MemberReport from "./pages/MemberReport";
// import ManagerDashboard from "./pages/ManagerDashboard"; // Import the dashboard page

// export default function App() {
//   const [page, setPage] = useState("login");
//   const [currentUser, setCurrentUser] = useState(null);

//   const handleLoginSuccess = (user) => {
//     setCurrentUser(user);
//   };

//   const handleLogout = () => {
//     setCurrentUser(null);
//     setPage("login");
//   };

//   return (
//     <div>
//       {page === "login" && (
//         <Login changePage={setPage} onLoginSuccess={handleLoginSuccess} />
//       )}
//       {page === "register" && <Register changePage={setPage} />}
//       {page === "report" && (
//         <MemberReport currentUser={currentUser} onLogout={handleLogout} />
//       )}
//       {page === "dashboard" && (
//         <ManagerDashboard currentUser={currentUser} onLogout={handleLogout} />
//       )}
//     </div>
//   );
// }

import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MemberReport from "./pages/MemberReport";
import ManagerDashboard from "./pages/ManagerDashboard";
import ProjectManagement from "./pages/ProjectManagement"; // Import new page
import Chatbot from "./components/Chatbot";

export default function App() {
  const [page, setPage] = useState("login");
  const [currentUser, setCurrentUser] = useState(null);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPage("login");
  };

  return (
    <div>
      {page === "login" && (
        <Login changePage={setPage} onLoginSuccess={handleLoginSuccess} />
      )}
      {page === "register" && <Register changePage={setPage} />}
      {page === "report" && (
        <MemberReport currentUser={currentUser} onLogout={handleLogout} />
      )}
      {page === "dashboard" && (
        <ManagerDashboard
          currentUser={currentUser}
          onLogout={handleLogout}
          changePage={setPage}
        />
      )}
      {page === "project-management" && (
        <ProjectManagement changePage={setPage} />
      )}

      <Chatbot />
    </div>
  );
}