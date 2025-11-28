import React from "react";

export default function SidebarLogin() {
  return (
    <aside className="sidebar-login">
      <div className="sidebar-card">
        <p className="sidebar-heading">Connect with your classmates on your alumni portal</p>

        <ul className="sidebar-list">
          <li>-Create your Profile</li>
          <li>-Post Jobs and Internships</li>
          <li>-Share Memories</li>
          <li>-Exchange Opportunities and lot more</li>
        </ul>

        <div className="signin-title">Sign In / Sign Up</div>

        <div className="social-buttons">
          <button className="social fb">
            <span className="social-icon">f</span>
            <span>Login with Facebook</span>
          </button>

          <button className="social ln">
            <span className="social-icon">in</span>
            <span>Login with LinkedIn</span>
          </button>

          <button className="social g">
            <span className="social-icon">G</span>
            <span>Login with Google</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
