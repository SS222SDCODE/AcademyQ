

import React, { useEffect, useState } from "react";
import { supabase } from "../../config/supabase";
import CourseItems from "../Courses/CourseItems";

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const { data, error } = await supabase.from("products").select("*");
      if (data) setCourses(data);
    };
    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen  bg-gradient-to-br from-purple-50 via-orange-50 to-transparent overflow-hidden py-10 px-4 sm:px-6 lg:px-12">
      <h1 className="text-3xl sm:text-4xl text-[#0f0f0f] font-bold mb-20 mt-10 text-left">
        📚 Explore Our Courses
      </h1>

      {/* Grid layout with more row spacing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
        {courses.map((product) => (
          <CourseItems key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Courses;
