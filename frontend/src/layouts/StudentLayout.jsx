
import { useState } from "react";
import { Outlet } from "react-router-dom";

import StudentSidebar from "./StudentSidebar";
import StudentNavbar from "./StudentNavbar";

import "../App.css";

function StudentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openSidebar = () => {
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="student-layout">

      {/* SIDEBAR */}
      <StudentSidebar
        isOpen={sidebarOpen}
        closeSidebar={closeSidebar}
      />

      {/* MAIN CONTENT */}
      <div className="student-layout-main">

        {/* NAVBAR */}
        <StudentNavbar
          openSidebar={openSidebar}
        />

        {/* CURRENT PAGE */}
        <main className="student-layout-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default StudentLayout;
