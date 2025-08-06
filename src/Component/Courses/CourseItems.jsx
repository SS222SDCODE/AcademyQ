import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const CourseItems = ({ product }) => {
  const {
    id,
    title = "Untitled Product",
    price = 0,
    original_price,
    discount,
    image,
    rating = 0,
    is_popular = false,
    language = "Hinglish",
    status = "available",
    tags,
  } = product || {};

  const [hoveredStar, setHoveredStar] = useState(null);

  // Parse Postgres-style array string
  const parsePostgresArray = (input) => {
    if (Array.isArray(input)) return input;
    if (typeof input === "string") {
      return input
        .replace(/^{|}$/g, "")
        .split(",")
        .map((tag) => tag.trim());
    }
    return [];
  };

  const parsedTags = parsePostgresArray(tags);

  const tagColor = {
    NEW: "bg-blue-600",
    TRENDING: "bg-purple-600",
    BESTSELLER: "bg-green-600",
  };

  const renderStars = () => {
    const fullStars = Math.floor(rating);
    return Array.from({ length: 5 }, (_, i) => {
      const isActive = i < (hoveredStar ?? fullStars);
      return (
        <FaStar
          key={i}
          className={`cursor-pointer transition-colors duration-200 ${
            isActive ? "text-yellow-400" : "text-gray-500"
          }`}
          onMouseEnter={() => setHoveredStar(i + 1)}
          onMouseLeave={() => setHoveredStar(null)}
          onClick={() => alert(`You clicked ${i + 1} stars!`)}
        />
      );
    });
  };

  return (
    <div className="flex justify-center">
      <div className="bg-[#1C1C1E] text-white rounded-2xl shadow-lg overflow-hidden w-full max-w-sm sm:max-w-md transform transition duration-300 hover:scale-[1.02]">
        {/* Image Section */}
        <div className="relative w-full h-56 sm:h-64 md:h-72 overflow-hidden">
          <img
            src={image || "https://via.placeholder.com/400x250?text=No+Image"}
            alt={title}
            className={`w-full h-full object-cover transition duration-300 ${
              status === "coming_soon" ? "brightness-50" : ""
            }`}
          />

          {/* LIVE Badge */}
          {is_popular && (
            <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded shadow">
              🔥 LIVE
            </div>
          )}

          {/* Badge Tag */}
          {(() => {
            const badgeTag = parsedTags.find((tag) =>
              ["NEW", "TRENDING", "BESTSELLER"].includes(tag.toUpperCase())
            );
            if (!badgeTag) return null;

            return (
              <div
                className={`absolute top-3 right-3 ${
                  tagColor[badgeTag.toUpperCase()] || "bg-gray-600"
                } text-white text-xs font-semibold px-3 py-1 rounded shadow`}
              >
                {badgeTag.toUpperCase()}
              </div>
            );
          })()}

          {/* Coming Soon Overlay */}
          {status === "coming_soon" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-lg font-bold bg-black bg-opacity-60 px-4 py-2 rounded shadow">
                Coming Soon
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5">
          <h2 className="text-lg sm:text-xl font-bold mb-1">{title}</h2>

          <div className="flex gap-2 mb-2 text-xs font-medium">
            <span className="bg-gray-700 px-2 py-1 rounded">{language}</span>
          </div>

          {/* Price Section */}
          <div className="text-sm mb-3 space-y-1">
            <p className="text-cyan-400 font-semibold">Limited Time Discount</p>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-lg text-green-400 font-bold">
                  ₹{price}
                </span>{" "}
                <span className="text-xs text-gray-400">+ GST</span>
                {original_price && (
                  <p className="text-sm text-gray-500 line-through">
                    ₹{original_price}
                  </p>
                )}
              </div>
              {discount && (
                <span className="text-xs text-black bg-white px-2 py-1 rounded font-bold">
                  {discount}% OFF
                </span>
              )}
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1">{renderStars()}</div>

          {/* View Details Button */}
          <div className="mt-4">
            {status === "coming_soon" ? (
              <button
                className="bg-gray-600 text-white w-full py-2 rounded cursor-not-allowed"
                disabled
              >
                Coming Soon
              </button>
            ) : (
              <Link to={`/course/${id}`}>
                <button className="w-full py-2 rounded font-semibold text-black bg-[#3DE8E1] hover:scale-105 transition-transform">
                  View Details
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseItems;
