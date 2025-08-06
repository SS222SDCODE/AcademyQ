


import React, { useState } from "react";
import { CgMenuRightAlt } from "react-icons/cg";
import { FaArrowRight, FaConnectdevelop } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa"; // ✅ correct location
import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import {
  useGetUserQuery,
  useLogoutUserMutation,
} from "../../features/auth/authApi";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 🔹 Redux: Cart data
  const cart = useSelector((state) => state.cart);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // 🔹 Auth info
  const { data: user, isLoading, refetch } = useGetUserQuery();
  const [logoutUser] = useLogoutUserMutation();

  const handleMenuToggle = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
      await refetch();
      toast.success("Signed out successfully");
    } catch (error) {
      toast.error("Sign out failed");
    }
  };

  const avatar = user?.user_metadata?.avatar_url;
  const userName = user?.user_metadata?.name;

  return (
    <nav className="w-full p-4 flex items-center shadow-md justify-between min-h-[30px] bg-white sticky top-0 z-50">
      {/* Logo */}
      <div>
        <span className="font-poppins font-medium text-blue-600 tracking-[0.1em] text-[25px]">
          AcademyQ
        </span>
      </div>

      {/* Desktop Navigation */}
      <div className="nav-menu hidden lg:flex gap-12">
        <Link
          to="/"
          className="font-medium hover:text-blue text-[18px] tracking-[0.1em] text-[#0f0f0f]"
        >
          HOME
        </Link>
        <Link
          to="/course"
          className="font-medium hover:text-blue text-[18px] tracking-[0.1em] text-[#0f0f0f]"
        >
          COURSES
        </Link>
        <Link
          to="/about"
          className="font-medium hover:text-blue text-[18px] tracking-[0.1em] text-[#0f0f0f]"
        >
          ABOUT
        </Link>
        <Link
          to="/pricing"
          className="font-medium hover:text-blue text-[18px] tracking-[0.1em] text-[#0f0f0f]"
        >
         FAQ
        </Link>
      </div>

      {/* CTA Buttons */}
      <div className="hidden lg:flex gap-4 items-center">
        {/* Cart Icon */}
        <Link to="/cart" className="relative">
          <FaShoppingCart className="text-2xl text-gray-700 hover:text-indigo-600" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          )}
        </Link>

        {/* Auth Section */}
        {!isLoading && user ? (
          <>
            <div className="flex items-center gap-2">
              {avatar && (
                <img
                  src={avatar}
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover border"
                />
              )}
              <span className="font-medium text-gray-700">{userName}</span>
            </div>
            <Link
              onClick={handleLogout}
              className="px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition tracking-[0.1em]"
            >
              Sign Out
            </Link>
          </>
        ) : (
          <div className="flex gap-2 items-center border rounded-lg hover:border-gray-600 border-gray-400 px-6 py-2">
            <FaConnectdevelop />
            <Link
              to="/signin"
              className="font-medium hover:text-blue text-[18px] tracking-[0.1em]"
            >
              Let's Start
            </Link>
            <FaArrowRight />
          </div>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden">
        <button onClick={handleMenuToggle}>
          <CgMenuRightAlt className="text-gray-600 text-3xl" />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 md:hidden bg-white p-4 z-10">
          <div className="flex justify-between items-center mb-6">
            <span className="font-poppins text-3xl font-medium text-blue-600 tracking-[0.1em]">
              AcademyQ
            </span>
            <button onClick={handleMenuToggle}>
              <IoCloseSharp className="text-gray-600 text-3xl" />
            </button>
          </div>

          <div className="flex flex-col gap-6 text-lg">
            <Link
              to="/"
              onClick={closeMenu}
              className="hover:text-blue-600 tracking-[0.1em] font-medium"
            >
              Home
            </Link>
            <Link
              to="/course"
              onClick={closeMenu}
              className="hover:text-blue-600 tracking-[0.1em] font-medium"
            >
              Courses
            </Link>
            <Link
              to="/about"
              onClick={closeMenu}
              className="hover:text-blue-600 tracking-[0.1em] font-medium"
            >
              About
            </Link>
            <Link
              to="/pricing"
              onClick={closeMenu}
              className="hover:text-blue-600 tracking-[0.1em] font-medium"
            >
              Pricing
            </Link>

            {/* Mobile Cart */}
            <Link
              to="/cart"
              onClick={closeMenu}
              className="hover:text-blue-600 tracking-[0.1em] font-medium flex items-center gap-2"
            >
              <FaShoppingCart />
              Cart
              {totalItems > 0 && (
                <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Auth Section */}
            {!isLoading && user ? (
              <div className="flex flex-col gap-4 mt-4">
                <div className="h-[1px] bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  {avatar && (
                    <img
                      src={avatar}
                      alt="Profile"
                      className="w-10 h-10 rounded-full object-cover border"
                    />
                  )}
                  <span className="font-medium">{userName}</span>
                </div>
                <button
                  onClick={async () => {
                    await handleLogout();
                    closeMenu();
                  }}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition tracking-[0.1em]"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/signin"
                onClick={closeMenu}
                className="flex items-center gap-2 border rounded-lg hover:border-gray-600 border-gray-400 px-4 py-2 w-fit"
              >
                <FaConnectdevelop />
                <span className="tracking-[0.1em] font-medium">
                  Let's Start
                </span>
                <FaArrowRight />
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Nav;
