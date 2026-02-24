// // import React, { useState, useEffect } from "react";
// // import API from "../../api";
// // import { toast } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";
// // import ComingSoon from "./commingsoon"; // ✅ Import your ComingSoon component

// // const RegistrationModal = ({ isOpen, onClose }) => {
// //   const [formData, setFormData] = useState({
// //     fullname: "",
// //     email: "",
// //     contact_number: "",
// //     dob: "",
// //     gender: "",
// //     address: "",
// //     university: "",
// //     graduation_year: "",
// //     specialization: "",
// //   });

// //   const [errors, setErrors] = useState({});
// //   const [loading, setLoading] = useState(false);

// //   // ✅ New states for showing Coming Soon popup
// //   const [showComingSoon, setShowComingSoon] = useState(false);
// //   const [userData, setUserData] = useState(null);

// //   const inputStyle =
// //     "w-full border-b border-gray-300 focus:outline-none focus:border-[#782B8D] transition duration-200 py-2 text-sm sm:text-base bg-transparent";
// //   const gradient = "linear-gradient(90deg, #782B8D 0%, #FF6B00 100%)";

// //   useEffect(() => {
// //     const esc = (e) => e.key === "Escape" && onClose();
// //     window.addEventListener("keydown", esc);
// //     return () => window.removeEventListener("keydown", esc);
// //   }, [onClose]);

// //   if (!isOpen) return null;

// //   const validate = () => {
// //     const newErrors = {};
// //     if (!formData.fullname.trim()) newErrors.fullname = "Full name is required.";
// //     if (!formData.email.trim()) newErrors.email = "Email is required.";
// //     else if (!/\S+@\S+\.\S+/.test(formData.email))
// //       newErrors.email = "Invalid email format.";
// //     if (!formData.contact_number.trim())
// //       newErrors.contact_number = "Contact number is required.";
// //     else if (!/^[6-9]\d{9}$/.test(formData.contact_number))
// //       newErrors.contact_number = "Invalid contact number.";
// //     if (!formData.dob) newErrors.dob = "Date of birth is required.";
// //     if (!formData.gender) newErrors.gender = "Select gender.";
// //     if (!formData.address.trim()) newErrors.address = "Address is required.";
// //     if (!formData.university.trim()) newErrors.university = "University is required.";
// //     return newErrors;
// //   };

// //   const handleChange = (e) => {
// //     const { name, value, type, checked } = e.target;
// //     setFormData({
// //       ...formData,
// //       [name]: type === "checkbox" ? checked : value,
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     const validationErrors = validate();
// //     setErrors(validationErrors);

// //     if (Object.keys(validationErrors).length > 0) {
// //       toast.error("Please fill all required fields correctly!", {
// //         position: "top-center",
// //         autoClose: 3000,
// //       });
// //       return;
// //     }

// //     setLoading(true);

// //     const payload = {
// //       role_id: 4,
// //       application_number: `BB${Math.floor(Math.random() * 90000 + 10000)}`,
// //       fullname: formData.fullname,
// //       email: formData.email,
// //       contact_number: formData.contact_number,
// //       dob: formData.dob ? new Date(formData.dob).toISOString() : null,
// //       gender: formData.gender,
// //       address: formData.address,
// //       university: formData.university,
// //       graduation_year: formData.graduation_year,
// //       specialization: formData.specialization,
// //     };

// //     try {
// //       const res = await API.post("/auth/register-hackathonUser", payload);
// //       console.log("Backend response:", res.data);

// //       if (res.data?.success) {
// //         toast.success("Registration Successful!", {
// //           position: "top-center",
// //           autoClose: 2000,
// //         });

// //         setUserData(res.data.user || payload); // ✅ store user info
// //         setShowComingSoon(true); // ✅ open coming soon page
// //       } else {
// //         toast.error(res.data?.message || "Registration failed", {
// //           position: "top-center",
// //           autoClose: 3000,
// //         });
// //       }
// //     } catch (err) {
// //       console.error("Error sending data:", err);
// //       toast.error("Server error. Please try again later.", {
// //         position: "top-center",
// //         autoClose: 3000,
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // ✅ Step: If Coming Soon is active, render it fullscreen
// //   if (showComingSoon && userData) {
// //     return (
// //       <div className="fixed inset-0 bg-white z-50">
// //         <ComingSoon fullname={userData.fullname} email={userData.email} />
// //       </div>
// //     );
// //   }

// //   // ✅ Registration Form UI
// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
// //       <div className="bg-white rounded-xl shadow-2xl border-2 p-[1px] w-full max-w-[95%] sm:max-w-[80%] lg:max-w-[720px]">
// //         <div className="relative bg-white rounded-xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
// //           <button
// //             onClick={onClose}
// //             className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-3xl font-light"
// //           >
// //             &times;
// //           </button>

// //           <h2 className="text-2xl sm:text-3xl font-semibold mb-6 border-b pb-3 text-gray-900 text-center sm:text-left">
// //             Personal Information
// //           </h2>

// //           <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
// //             {/* Full Name */}
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Full Name
// //               </label>
// //               <input
// //                 name="fullname"
// //                 value={formData.fullname}
// //                 onChange={handleChange}
// //                 className={inputStyle}
// //               />
// //               {errors.fullname && (
// //                 <p className="text-red-500 text-xs mt-1">{errors.fullname}</p>
// //               )}
// //             </div>

// //             {/* Email & Contact Number */}
// //             <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
// //               <div className="flex-1">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">
// //                   Email ID
// //                 </label>
// //                 <input
// //                   type="email"
// //                   name="email"
// //                   value={formData.email}
// //                   onChange={handleChange}
// //                   className={inputStyle}
// //                 />
// //                 {errors.email && (
// //                   <p className="text-red-500 text-xs mt-1">{errors.email}</p>
// //                 )}
// //               </div>
// //               <div className="flex-1">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">
// //                   Contact Number
// //                 </label>
// //                 <input
// //                   type="tel"
// //                   name="contact_number"
// //                   value={formData.contact_number}
// //                   onChange={handleChange}
// //                   className={inputStyle}
// //                 />
// //                 {errors.contact_number && (
// //                   <p className="text-red-500 text-xs mt-1">{errors.contact_number}</p>
// //                 )}
// //               </div>
// //             </div>

// //             {/* DOB & Gender */}
// //             <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
// //               <div className="flex-1">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">
// //                   DOB
// //                 </label>
// //                 <input
// //                   type="date"
// //                   name="dob"
// //                   value={formData.dob}
// //                   onChange={handleChange}
// //                   className={inputStyle}
// //                 />
// //                 {errors.dob && (
// //                   <p className="text-red-500 text-xs mt-1">{errors.dob}</p>
// //                 )}
// //               </div>
// //               <div className="flex-1">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">
// //                   Gender
// //                 </label>
// //                 <select
// //                   name="gender"
// //                   value={formData.gender}
// //                   onChange={handleChange}
// //                   className={inputStyle}
// //                 >
// //                   <option value="" disabled hidden>
// //                     Select Gender
// //                   </option>
// //                   <option value="Male">Male</option>
// //                   <option value="Female">Female</option>
// //                   <option value="Other">Other</option>
// //                 </select>
// //                 {errors.gender && (
// //                   <p className="text-red-500 text-xs mt-1">{errors.gender}</p>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Address */}
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Address
// //               </label>
// //               <input
// //                 name="address"
// //                 value={formData.address}
// //                 onChange={handleChange}
// //                 className={inputStyle}
// //               />
// //               {errors.address && (
// //                 <p className="text-red-500 text-xs mt-1">{errors.address}</p>
// //               )}
// //             </div>

// //             {/* University & Semester */}
// //             <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
// //               <div className="flex-1">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">
// //                   University
// //                 </label>
// //                 <input
// //                   name="university"
// //                   value={formData.university}
// //                   onChange={handleChange}
// //                   className={inputStyle}
// //                 />
// //                 {errors.university && (
// //                   <p className="text-red-500 text-xs mt-1">{errors.university}</p>
// //                 )}
// //               </div>
// //               <div className="flex-1">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">
// //                   Semester
// //                 </label>
// //                 <input
// //                   name="graduation_year"
// //                   value={formData.graduation_year}
// //                   onChange={handleChange}
// //                   className={inputStyle}
// //                 />
// //               </div>
// //             </div>

// //             {/* Course */}
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Course
// //               </label>
// //               <input
// //                 name="specialization"
// //                 value={formData.specialization}
// //                 onChange={handleChange}
// //                 className={inputStyle}
// //               />
// //             </div>

// //             <button
// //               type="submit"
// //               disabled={loading}
// //               className="w-full py-3 mt-6 sm:mt-8 text-base sm:text-lg font-semibold text-white rounded-lg shadow-lg hover:opacity-90 disabled:opacity-70"
// //               style={{ background: gradient }}
// //             >
// //               {loading ? "Submitting..." : "Register Now"}
// //             </button>
// //           </form>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default RegistrationModal;




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../../api";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const RegistrationModal = ({ isOpen, onClose }) => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     fullname: "",
//     email: "",
//     contact_number: "",
//     dob: "",
//     gender: "",
//     address: "",
//     university: "",
//     graduation_year: "",
//     specialization: "",
//   });

//   const [loading, setLoading] = useState(false);

//   if (!isOpen) return null;

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // ✅ Ensure gender matches your Prisma enum (Male/Female/Other)
//       const genderFormatted =
//         formData.gender.charAt(0).toUpperCase() + formData.gender.slice(1).toLowerCase();

//       // ✅ Convert DOB into ISO format
//       const payload = {
//         ...formData,
//         gender: genderFormatted,
//         dob: new Date(formData.dob).toISOString(),
//       };

//       const res = await API.post("/auth/register", payload);

//       if (res.status === 200 || res.status === 201) {
//         toast.success("Registration successful!");
//         const appNo = res.data.application_no;

//         // ✅ Close modal first
//         onClose();

//         // ✅ Navigate after short delay (so modal closes smoothly)
//         setTimeout(() => {
//           navigate(`/coming-soon/${appNo}`);
//         }, 400);
//       } else {
//         toast.error(res.data?.message || "Registration failed!");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(error.response?.data?.message || "Server error occurred!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
//       <div className="bg-white rounded-2xl shadow-lg w-[95%] max-w-2xl p-6 relative overflow-y-auto max-h-[90vh]">
//         {/* Close button */}
//         <button
//           onClick={onClose}
//           className="absolute top-3 right-4 text-gray-600 hover:text-red-500 text-2xl"
//         >
//           &times;
//         </button>

//         <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
//           Hackathon Registration
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {/* Full Name */}
//             <div>
//               <label className="block text-sm font-medium mb-1">Full Name</label>
//               <input
//                 type="text"
//                 name="fullname"
//                 value={formData.fullname}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block text-sm font-medium mb-1">Email</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>

//             {/* Contact Number */}
//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Contact Number
//               </label>
//               <input
//                 type="text"
//                 name="contact_number"
//                 value={formData.contact_number}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>

//             {/* DOB */}
//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Date of Birth
//               </label>
//               <input
//                 type="date"
//                 name="dob"
//                 value={formData.dob}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>

//             {/* Gender */}
//             <div>
//               <label className="block text-sm font-medium mb-1">Gender</label>
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               >
//                 <option value="">Select</option>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//                 <option value="Other">Other</option>
//               </select>
//             </div>

//             {/* Graduation Year */}
//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Graduation Year
//               </label>
//               <input
//                 type="text"
//                 name="graduation_year"
//                 value={formData.graduation_year}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>

//             {/* Specialization */}
//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Specialization
//               </label>
//               <input
//                 type="text"
//                 name="specialization"
//                 value={formData.specialization}
//                 onChange={handleChange}
//                 className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>

//             {/* University */}
//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 University
//               </label>
//               <input
//                 type="text"
//                 name="university"
//                 value={formData.university}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>
//           </div>

//           {/* Address */}
//           <div>
//             <label className="block text-sm font-medium mb-1">Address</label>
//             <textarea
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               required
//               rows="2"
//               className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
//             ></textarea>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-3 mt-4 rounded-lg font-semibold text-white transition-all ${
//               loading
//                 ? "bg-gray-400 cursor-not-allowed"
//                 : "bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-blue-600 hover:to-indigo-600"
//             }`}
//           >
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default RegistrationModal;












import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SeminarRegistrationPopup = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    contact_number: "",
    email: "",
    dob: "",
    gender: "",
    address: "",
    university: "",
    graduation_year: "",
    specialization: "",
  });

  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const genderFormatted =
        formData.gender.charAt(0).toUpperCase() +
        formData.gender.slice(1).toLowerCase();

      const payload = {
        ...formData,
        role_id: 9,
        gender: genderFormatted,
        dob: new Date(formData.dob).toISOString(),
      };

      const res = await API.post("/auth/register", payload);

      if (res.status === 200 || res.status === 201) {
        toast.success("🎉 Registration successful!");
        const appNo = res.data.application_no; // ✅ dynamic application no

        onClose(); // close registration popup
        setTimeout(() => {
          navigate(`/coming-soon/${appNo}`); // ✅ go to full page
        }, 600);
      } else {
        toast.error(res.data?.message || "Registration failed.");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Server error occurred!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-[95%] max-w-3xl p-6 sm:p-10 relative overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-600 hover:text-red-500 text-2xl"
        >
          &times;
        </button>

        <h2 className="text-3xl font-semibold text-center mb-8 text-gray-900">
          Seminar Registration
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              required
              className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1"
            />
          </div>

          {/* Email + Contact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Email ID
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Contact Number
              </label>
              <input
                type="tel"
                name="contact_number"
                value={formData.contact_number}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1"
              />
            </div>
          </div>

          {/* DOB + Gender */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Date of Birth
              </label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1 bg-transparent"
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">
              Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="2"
              className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1 resize-none"
            ></textarea>
          </div>

          {/* Education Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Course / Specialization
              </label>
              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Year / Semester
              </label>
              <input
                type="text"
                name="graduation_year"
                value={formData.graduation_year}
                onChange={handleChange}
                required
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1"
              />
            </div>
          </div>

          {/* University */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">
              College / University
            </label>
            <input
              type="text"
              name="university"
              value={formData.university}
              onChange={handleChange}
              required
              className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 mt-6 rounded-lg font-semibold text-white transition-all ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-amber-600 hover:bg-amber-700"
            }`}
          >
            {loading ? "Registering..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SeminarRegistrationPopup;
