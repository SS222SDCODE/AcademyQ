// import React, { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   removeFromCart,
//   increaseQty,
//   decreaseQty,
//   addToCart,
// } from "../../features/auth/cartSlice";
// import { supabase } from "../../config/supabase";


// const Cart = () => {
//   const cart = useSelector((state) => state.cart);
//   const dispatch = useDispatch();
//   const user = useUser();

//   useEffect(() => {
//     const fetchCartFromSupabase = async () => {
//       if (!user) return;
//       const { data, error } = await supabase
//         .from("cart_items")
//         .select("quantity, products(*)")
//         .eq("user_id", user.id);

//       if (data && !error) {
//         data.forEach((entry) => {
//           dispatch(addToCart({ ...entry.products, quantity: entry.quantity }));
//         });
//       }
//     };

//     fetchCartFromSupabase();
//   }, [user, dispatch]);

//   const getTotal = () =>
//     cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

//   return (
//     <div className="min-h-screen bg-[#111] text-white px-6 py-10">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-3xl font-bold mb-8">🛒 Your Cart</h1>

//         {cart.length === 0 ? (
//           <div className="text-center mt-20 text-gray-400 text-lg">
//             Your cart is currently empty.
//           </div>
//         ) : (
//           <div className="space-y-6">
//             {cart.map((item) => (
//               <div
//                 key={item.id}
//                 className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#1c1c1e] p-4 rounded-lg shadow-md"
//               >
//                 <img
//                   src={item.image}
//                   alt={item.title}
//                   className="w-28 h-28 object-cover rounded-lg"
//                 />

//                 <div className="flex-1 space-y-1">
//                   <h2 className="text-lg font-semibold">{item.title}</h2>
//                   <p className="text-green-400 font-bold">
//                     ₹{item.price}{" "}
//                     <span className="text-sm text-gray-400">+ GST</span>
//                   </p>
//                   <div className="flex items-center gap-3 mt-2">
//                     <button
//                       onClick={() => dispatch(decreaseQty(item.id))}
//                       className="bg-gray-600 text-white w-8 h-8 rounded-full text-lg font-bold hover:bg-gray-500"
//                     >
//                       −
//                     </button>
//                     <span className="text-lg">{item.quantity}</span>
//                     <button
//                       onClick={() => dispatch(increaseQty(item.id))}
//                       className="bg-gray-600 text-white w-8 h-8 rounded-full text-lg font-bold hover:bg-gray-500"
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => dispatch(removeFromCart(item.id))}
//                   className="text-red-500 font-semibold hover:underline"
//                 >
//                   Remove
//                 </button>
//               </div>
//             ))}

//             <div className="flex justify-between items-center mt-10 border-t pt-6">
//               <h2 className="text-2xl font-bold">Subtotal:</h2>
//               <span className="text-2xl text-green-400 font-bold">
//                 ₹{getTotal().toFixed(2)} + GST
//               </span>
//             </div>

//             <button className="w-full mt-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition">
//               Proceed to Checkout
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Cart;


// import React, { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   removeFromCart,
//   increaseQty,
//   decreaseQty,
//   addToCart,
// } from "../../features/auth/cartSlice";
// import { supabase } from "../../config/supabase";
// import { useGetUserQuery } from "../../features/auth/authApi"; // ✅ Import this

// const Cart = () => {
//   const cart = useSelector((state) => state.cart);
//   const dispatch = useDispatch();
//   const { data: user } = useGetUserQuery(); // ✅ Use this instead of useUser()

//   useEffect(() => {
//     const fetchCartFromSupabase = async () => {
//       if (!user) return;
//       const { data, error } = await supabase
//         .from("cart_items")
//         .select("quantity, products(*)")
//         .eq("user_id", user.id);

//       if (data && !error) {
//         data.forEach((entry) => {
//           dispatch(addToCart({ ...entry.products, quantity: entry.quantity }));
//         });
//       }
//     };

//     fetchCartFromSupabase();
//   }, [user, dispatch]);

//   const getTotal = () =>
//     cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

//   return (
//     <div className="min-h-screen bg-[#111] text-white px-6 py-10">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-3xl font-bold mb-8">🛒 Your Cart</h1>

//         {cart.length === 0 ? (
//           <div className="text-center mt-20 text-gray-400 text-lg">
//             Your cart is currently empty.
//           </div>
//         ) : (
//           <div className="space-y-6">
//             {cart.map((item) => (
//               <div
//                 key={item.id}
//                 className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#1c1c1e] p-4 rounded-lg shadow-md"
//               >
//                 <img
//                   src={item.image}
//                   alt={item.title}
//                   className="w-28 h-28 object-cover rounded-lg"
//                 />

//                 <div className="flex-1 space-y-1">
//                   <h2 className="text-lg font-semibold">{item.title}</h2>
//                   <p className="text-green-400 font-bold">
//                     ₹{item.price}{" "}
//                     <span className="text-sm text-gray-400">+ GST</span>
//                   </p>
//                   <div className="flex items-center gap-3 mt-2">
//                     <button
//                       onClick={() => dispatch(decreaseQty(item.id))}
//                       className="bg-gray-600 text-white w-8 h-8 rounded-full text-lg font-bold hover:bg-gray-500"
//                     >
//                       −
//                     </button>
//                     <span className="text-lg">{item.quantity}</span>
//                     <button
//                       onClick={() => dispatch(increaseQty(item.id))}
//                       className="bg-gray-600 text-white w-8 h-8 rounded-full text-lg font-bold hover:bg-gray-500"
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => dispatch(removeFromCart(item.id))}
//                   className="text-red-500 font-semibold hover:underline"
//                 >
//                   Remove
//                 </button>
//               </div>
//             ))}

//             <div className="flex justify-between items-center mt-10 border-t pt-6">
//               <h2 className="text-2xl font-bold">Subtotal:</h2>
//               <span className="text-2xl text-green-400 font-bold">
//                 ₹{getTotal().toFixed(2)} + GST
//               </span>
//             </div>

//             <button className="w-full mt-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition">
//               Proceed to Checkout
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Cart;


import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  addToCart,
} from "../../features/auth/cartSlice";
import { supabase } from "../../config/supabase";
import { useGetUserQuery } from "../../features/auth/authApi";
import { Link } from "react-router-dom"; // ✅ Import Link
import { useNavigate } from "react-router-dom";
const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const { data: user } = useGetUserQuery();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCartFromSupabase = async () => {
      if (!user) return;
      const { data, error } = await supabase
        .from("cart_items")
        .select("quantity, products(*)")
        .eq("user_id", user.id);

      if (data && !error) {
        data.forEach((entry) => {
          dispatch(addToCart({ ...entry.products, quantity: entry.quantity }));
        });
      }
    };

    fetchCartFromSupabase();
  }, [user, dispatch]);

  const getTotal = () =>
    cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#111] text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        {/* ✅ Back Button */}
        <Link
          to="/course"
          className="inline-block mb-8 text-sm text-blue-400 hover:underline hover:text-blue-300"
        >
          ← Back to Courses
        </Link>

        <h1 className="text-3xl font-bold mb-8">🛒 Your Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center mt-20 text-gray-400 text-lg">
            Your cart is currently empty.
          </div>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#1c1c1e] p-4 rounded-lg shadow-md"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-28 h-28 object-cover rounded-lg"
                />

                <div className="flex-1 space-y-1">
                  <h2 className="text-lg font-semibold">{item.title}</h2>
                  <p className="text-green-400 font-bold">
                    ₹{item.price}{" "}
                    <span className="text-sm text-gray-400">+ GST</span>
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => dispatch(decreaseQty(item.id))}
                      className="bg-gray-600 text-white w-8 h-8 rounded-full text-lg font-bold hover:bg-gray-500"
                    >
                      −
                    </button>
                    <span className="text-lg">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(increaseQty(item.id))}
                      className="bg-gray-600 text-white w-8 h-8 rounded-full text-lg font-bold hover:bg-gray-500"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-500 font-semibold hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="flex justify-between items-center mt-10 border-t pt-6">
              <h2 className="text-2xl font-bold">Subtotal:</h2>
              <span className="text-2xl text-green-400 font-bold">
                ₹{getTotal().toFixed(2)} + GST
              </span>
            </div>

            <button
              onClick={() => navigate("/payment")}
              className="w-full mt-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
