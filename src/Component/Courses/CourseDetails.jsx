



import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../../config/supabase";
import { useDispatch } from "react-redux";
import { useGetUserQuery } from "../../features/auth/authApi";
import { addToCart } from "../../features/auth/cartSlice";
import { toast } from "react-toastify";
import {
  FaLanguage,
  FaSignal,
  FaCalendarAlt,
  FaClock,
  FaBookOpen,
  FaCertificate,
} from "react-icons/fa";

const CourseDetails = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data: user } = useGetUserQuery();

  useEffect(() => {
    const fetchCourse = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      if (error) console.error("Error loading course:", error);
      else setCourse(data);
    };
    fetchCourse();
  }, [id]);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0e0e0e] text-white">
        Loading course details...
      </div>
    );
  }

  const handleBuyNow = () => {
    if (!user) {
      toast.info("Please sign in to buy this course.");
      navigate("/signin");
    } else {
      dispatch(addToCart(course));
      toast.success("Course added to cart! Redirecting to payment...");
      navigate("/payment");
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-white">
      {/* 🔷 Banner Section */}
      <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center px-6 md:px-20">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            {course.title}
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl">
            {course.description}
          </p>
        </div>
      </div>

      {/* 🔷 Main Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 items-start">
        {/* 🔹 Left: Title, Price, Details */}
        <div className="space-y-6">
          <h2 className="text-sm uppercase tracking-wide text-gray-400">
            Full Course Details
          </h2>

          <h1 className="text-3xl md:text-4xl font-bold text-white leading-snug">
            {course.title}
          </h1>

          <div className="space-y-1">
            <p className="text-3xl font-bold text-green-400">
              ₹{course.price}
              <span className="text-base text-gray-400 ml-2">+ GST</span>
            </p>
            {course.original_price && (
              <p className="line-through text-gray-500 text-sm">
                ₹{course.original_price}
              </p>
            )}
            {course.discount && (
              <span className="inline-block mt-2 bg-yellow-400 text-black text-xs font-semibold px-3 py-1 rounded-full shadow">
                {course.discount}% OFF • Limited Time
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 bg-[#1c1c1e] p-6 rounded-xl border border-[#2a2a2d] shadow-sm text-sm">
            <div className="flex items-center gap-2">
              <FaLanguage className="text-blue-400" />
              {course.language}
            </div>
            <div className="flex items-center gap-2">
              <FaSignal className="text-yellow-400" />
              {course.status.replace("_", " ")}
            </div>
            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-orange-400" />
              {course.start_date}
            </div>
            <div className="flex items-center gap-2">
              <FaClock className="text-pink-400" />
              {course.schedule}
            </div>
            <div className="flex items-center gap-2">
              <FaBookOpen className="text-green-400" />
              {course.total_content}
            </div>
            <div className="flex items-center gap-2">
              <FaCertificate className="text-purple-400" />
              {course.certificate ? "YES" : "NO"}
            </div>
          </div>

          <button
            onClick={handleBuyNow}
            className="w-full md:w-auto bg-[#3DE8E1] hover:bg-[#2cd8d1] text-black font-semibold text-base px-8 py-3 rounded-lg transition-all duration-300 shadow-md hover:scale-105"
          >
            ✅ Buy Now – Start Learning
          </button>
        </div>

        {/* 🔹 Right: Image Preview */}
        <div className="rounded-2xl overflow-hidden shadow-xl border border-[#2a2a2d] transition-transform duration-300 hover:scale-105">
          <img
            src={course.image}
            alt={course.title}
            className="w-full object-cover"
          />
        </div>
      </div>

      {/* 🔷 Projects Section */}
      <div className="bg-[#1c1c1e] py-12 px-6 md:px-20">
        <h2 className="text-2xl font-bold mb-6">What You'll Build</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, idx) => (
            <div
              key={idx}
              className="bg-[#2a2a2d] rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105"
            >
              <img
                src={course.image}
                alt={`project-${idx}`}
                className="w-full h-36 object-cover"
              />
              <div className="p-3">
                <p className="text-sm font-medium">Project #{idx + 1}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;