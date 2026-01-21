"use client";

import CoursesMobile from "./CoursesMobile";
import CoursesDesktop from "./CoursesDesktop";

const Courses = () => {
  return (
    <div className="bg-black">
      <div className="block xl:hidden">
        <CoursesMobile />
      </div>
      <div className="hidden xl:block">
        <CoursesDesktop />
      </div>
    </div>
  );
};

export default Courses;
