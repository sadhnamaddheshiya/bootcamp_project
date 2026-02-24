import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaUserGraduate, FaLaptopCode, FaUserTie, FaUsers, FaLinkedin } from "react-icons/fa";

// Registration Form Component
// function Register({ onClose }) {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     countryCode: "+91",
//     phone: "",
//     terms: false,
//   });

//   const handleChange = (e) => {
//     const { name, type, value, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//     alert("OTP Sent Successfully");
//     setFormData({ name: "", email: "", countryCode: "+91", phone: "", terms: false });
//   };

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
//       <div
//         className="w-full max-w-sm bg-white p-6 rounded-xl shadow-lg relative"
//         data-aos="zoom-in"
//       >
//         <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-black">
//           ✕
//         </button>
//         <h2 className="text-lg font-semibold text-center">Book a Live Class, For Free!</h2>
//         <button
//           onClick={() => (window.location.href = "/account-login")}
//           className="mt-4 w-full border flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <img src="https://www.svgrepo.com/show/355037/google.svg" alt="google" className="w-5 h-5" />
//           Sign up with Google
//         </button>
//         <div className="flex items-center my-4">
//           <hr className="flex-1 border-gray-300" />
//           <span className="px-2 text-gray-500 text-sm">OR</span>
//           <hr className="flex-1 border-gray-300" />
//         </div>
//         <form className="space-y-4" onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
//             required
//             data-aos="fade-right"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Enter Email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
//             required
//             data-aos="fade-left"
//           />

//           <div
//             className="flex items-center border rounded-lg overflow-hidden max-w-md mx-auto"
//             data-aos="flip-up"
//           >
//             <div className="bg-gray-100 px-3 py-3 flex-shrink-0">
//               <img
//                 src="https://flagcdn.com/w20/in.png"
//                 alt="India Flag"
//                 className="w-6 h-4 object-cover"
//               />
//             </div>

//             <div className="relative flex-1">
//               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 font-medium">
//                 +91
//               </span>
//               <input
//                 type="tel"
//                 name="phone"
//                 placeholder="Phone Number"
//                 value={formData.phone}
//                 onChange={(e) => {
//                   const val = e.target.value.replace(/\D/g, "");
//                   if (val.length <= 10) {
//                     handleChange({ target: { name: "phone", value: val } });
//                   }
//                 }}
//                 className="w-full pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                 required
//               />
//             </div>
//           </div>

//           <div className="flex items-center gap-2 text-sm text-gray-600" data-aos="zoom-in-up">
//             <input
//               type="checkbox"
//               id="terms"
//               name="terms"
//               checked={formData.terms}
//               onChange={handleChange}
//               required
//               className="h-4 w-4 border-gray-300 rounded"
//             />
//             <label htmlFor="terms">
//               I agree to the{" "}
//               <a href="#" className="text-orange-500 underline">
//                 Terms & Conditions
//               </a>
//             </label>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium"
//             data-aos="fade-up"
//           >
//             Send OTP
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// Main WhoIsItFor Component
function WhoIsItFor() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="py-16 px-4 md:px-0 "
      // style={{
      //   background:
      //     "radial-gradient(circle at 20% 40%, #a5b4fc 0%, transparent 60%), radial-gradient(circle at 70% 70%, #c7d2fe 0%, transparent 70%), #f9fafb",
      // }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          data-aos="fade-down"
          className="text-gray-700 text-lg font-semibold uppercase flex justify-center"
        >
          The Right program for
        </h2>
        <h1
          data-aos="zoom-in"
          className="text-center text-2xl sm:text-2xl md:text-4xl lg:text-4xl font-bold text-gray-900 flex justify-center mt-2 mb-10"
        >
          Future-Ready Developers
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-4">
            <div
              data-aos="flip-left"
              className="bg-gray-100 p-6 rounded-lg shadow flex flex-col items-center justify-center min-h-[220px]"
            >
              <FaUserGraduate className="text-orange-500 text-4xl mb-4" />
              <h1 className="font-semibold text-xl flex text-center">B.Tech, BCA, MCA Students</h1>
              <p className="text-gray-900 mb-1 text-center">
                Final-year or recently graduated B.Tech, BCA, MCA students.
              </p>
            </div>
            <div
              data-aos="fade-up"
              data-aos-delay="150"
              className="bg-gray-100 p-6 rounded-lg shadow flex flex-col items-center justify-center min-h-[220px]"
            >
              <FaLaptopCode className="text-orange-500 text-4xl mb-4" />
              <h1 className="font-semibold text-xl">Non-IT Backgrounds</h1>
              <p className="text-gray-900 mb-1 text-center">
                Professionals from non-IT backgrounds who have learned programming and want to switch careers.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div
              data-aos="fade-right"
              className="bg-gray-100 p-6 rounded-lg shadow flex flex-col items-center justify-center min-h-[220px]"
            >
              <FaUserTie className="text-orange-500 text-4xl mb-4" />
              <h1 className="font-semibold text-xl flex text-center">Self-taught Developers</h1>
              <p className="text-gray-900 mb-1 text-center">
                Self-taught developers with basic coding knowledge.
              </p>
            </div>
            <div
              data-aos="fade-left"
              data-aos-delay="150"
              className="bg-gray-100 p-6 rounded-lg shadow flex flex-col items-center justify-center min-h-[220px]"
            >
              <FaUsers className="text-orange-500 text-4xl mb-4" />
              <h1 className="font-semibold text-xl">Job-ready through Real Work</h1>
              <p className="text-gray-900 mb-1 text-center">
                Anyone who wants to become job-ready through real work — not just tutorials.
              </p>
            </div>
          </div>

          <div data-aos="zoom-in-up" className="flex flex-col items-center gap-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden w-full">
              <video
                src="/path-to-your-video.mp4"
                controls
                className="w-full aspect-video h-85 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-lg">Arun Kumar</h3>
                <div className="p-4 flex items-center justify-between">
                  <p className="text-gray-600 text-sm">Data Analyst · CTC: 10LPA</p>
                  <a
                    href="https://www.linkedin.com/in/username"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-500 text-2xl"
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            </div>
            <button
              onClick={() => (window.location.href = "/#registrationForm")}
              data-aos="slide-up"
              data-aos-delay="200"
              className="mt-2 cursor-pointer w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 text-white px-6 py-2 rounded"
              >
              Register now
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isRegisterOpen && <Register onClose={() => setIsRegisterOpen(false)} />}
    </section>
  );
}
export default WhoIsItFor;
