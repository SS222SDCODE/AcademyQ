
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HiChevronRight } from "react-icons/hi";
import Courses from "./Courses";
import Banner from "../Banner/Banner";
import Pricing from "../Pricing/Pricing";

// ✅ Counter component for animated numbers
const Counter = ({ end, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = Math.ceil(end / (duration / 30));
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <h2 className="text-3xl font-bold text-[#0f0f0f]">
      {count.toLocaleString()} {suffix}
    </h2>
  );
};

function Home() {
  const rowsRef = useRef([]);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsLargeScreen(window.innerWidth >= 1024);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const visibleRows = isLargeScreen ? [0, 1] : [0, 1, 2];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      rowsRef.current.forEach((row, index) => {
        if (!row) return;
        const direction = index % 2 === 0 ? -1 : 1;
        const offset = scrollY * 0.3;
        const transform =
          direction === 1
            ? `translateX(calc(${offset}px - 24px))`
            : `translateX(${direction * offset}px)`;
        row.style.transform = transform;
      });
    };

    rowsRef.current.forEach((row, index) => {
      if (!row) return;
      if (index % 2 === 1) {
        row.style.transform = "translateX(-24px)";
      }
    });

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const imageRows = [
    [
      "./js.png",
      "./react.png",
      "./word.png",
      "./npm.png",
      "./jss.png",
      "./js.png",
      "./C.png",
      "./Ccc.png",
      "./do.png",
      "./php.png",
      "./Pro.png",
      "./ruby.png",
      "./Unity.png",
      "./veu.png",
      "./git.png",
      "./HTML.png",
      "./CSS.png",
      "./Redux.png",
    ],
    [
      "./js.png",
      "./react.png",
      "./word.png",
      "./npm.png",
      "./jss.png",
      "./js.png",
      "./C.png",
      "./Ccc.png",
      "./do.png",
      "./php.png",
      "./Pro.png",
      "./ruby.png",
      "./Unity.png",
      "./veu.png",
      "./git.png",
      "./HTML.png",
      "./CSS.png",
      "./Redux.png",
    ],
    [
      "./js.png",
      "./react.png",
      "./word.png",
      "./npm.png",
      "./jss.png",
      "./js.png",
      "./C.png",
      "./Ccc.png",
      "./do.png",
      "./php.png",
      "./Pro.png",
      "./ruby.png",
      "./Unity.png",
      "./veu.png",
      "./git.png",
      "./HTML.png",
      "./CSS.png",
      "./Redux.png",
    ],
  ];

  return (
    <div>
      {/* Hero Section */}
      <main
        id="home"
        className="relative min-h-screen bg-gradient-to-br from-purple-50 via-orange-50 to-transparent overflow-hidden"
      >
        <div className="flex items-center justify-center mx-auto px-6 pt-25 pb-20 ">
          <img
            src="./left1.svg"
            alt="Decoration Left"
            className="absolute right-0 top-0 w-[400px] md:w-[500px] opacity-40 blur-md z-0"
          />
          <img
            src="./right1.svg"
            alt="Decoration Right"
            className="absolute left-0 bottom-100 w-[400px] md:w-[500px] opacity-40 blur-md z-0"
          />

          {/* Content Container */}
          <div className="relative z-10 text-center max-w-5xl space-y-8 px-4 py-12 mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-snug tracking-tight font-poppins text-[#0f0f0f]">
              We Only{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-sky-500 to-purple-500 bg-clip-text text-transparent">
                teach
              </span>{" "}
              what we are really
              <br />
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
                really good
              </span>{" "}
              at.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-700">
              Learn from the best in the industry with practical, hands-on
              experience. Join thousands who’ve already launched successful
              careers with us!
            </p>

            <div className="flex items-center justify-center gap-2 border rounded-full hover:border-gray-600 border-gray-400 px-6 py-3 w-fit mx-auto transition-all duration-300 hover:shadow-md">
              <Link
                to="/course"
                className="font-medium text-base md:text-lg hover:text-blue-600"
              >
                Check Courses - Make an Impact
              </Link>
              <HiChevronRight className="text-xl" />
            </div>

            {/* ✅ Animated Counter Section */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-gray-800 mt-10">
              <div>
                <Counter end={25000} suffix="+" />
                <p className="text-sm sm:text-base text-[#0f0f0f]">
                  Students Taught
                </p>
              </div>
              <div>
                <Counter end={20} suffix="+" />
                <p className="text-sm sm:text-base text-[#0f0f0f]">
                  Instructors
                </p>
              </div>
              <div>
                <Counter end={555000} suffix="+" />
                <p className="text-sm sm:text-base text-[#0f0f0f]">
                  YouTube Subs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Tech Logos */}
        <div className="flex flex-col gap-18 px-4 pb-10">
          <div className="flex items-center justify-center text-center gap-8">
            <img className="h-10 translate-y-5" src="./Leftarrow.png" alt="←" />
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
              Popular We are Working On
            </h2>
            <img
              className="h-10 translate-y-5"
              src="./Rightarrow.png"
              alt="→"
            />
          </div>

          <div className="flex flex-col gap-10 overflow-hidden">
            {visibleRows.map((rowIndex) => (
              <div
                key={rowIndex}
                ref={(el) => (rowsRef.current[rowIndex] = el)}
                className={`flex will-change-transform transition-transform duration-500 ease-linear ${
                  rowIndex % 2 === 1 ? "ml-[-200px]" : ""
                }`}
              >
                {imageRows[rowIndex].map((img, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 flex flex-col items-center justify-center p-3 rounded-xl min-w-[100px] bg-gray-100 mr-6 last:mr-0"
                  >
                    <img
                      src={img}
                      alt={`tech-${i}`}
                      className="w-15 h-15 object-contain"
                    />
                    <p className="text-sm font-medium text-gray-700 mt-2">
                      Tech {i + 1}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Courses Section */}
      <section id="courses">
        <Courses />
      </section>
      <section id="banner">
        <Banner />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
    </div>
  );
}

export default Home;
