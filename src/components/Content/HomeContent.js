import React from "react";
import "./Content.css";
import HeroBox from "./HeroBox";
import SidebarLogin from "./SidebarLogin";
import JobsBox from "./JobsBox";
import NewsBox from "./NewsBox";
import DistinguishedAlumni from "./DistinguishedAlumni";
import LatestMembers from "./LatestMembers";

export default function HomeContent() {
  return (
    <main className="content-wrapper">
      <div className="content-inner">

        {/* Top row: left hero + right sidebar */}
        <div className="top-row">
          <HeroBox />
          <SidebarLogin />
        </div>

        {/* Second row: Jobs (left) + News (right) */}
        <div className="second-row">
          <JobsBox />
          <NewsBox />
        </div>

        {/* Full width sections */}
        <DistinguishedAlumni />
        <LatestMembers />
      </div>
    </main>
  );
}
