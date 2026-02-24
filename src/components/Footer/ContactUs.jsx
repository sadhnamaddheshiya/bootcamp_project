// import React, { useState } from "react";
// import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
// import { CheckCircle, XCircle } from "lucide-react";
// import API from "../../api";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });

//   const [modal, setModal] = useState({ show: false, success: false });
//   const [loading, setLoading] = useState(false);

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const { name, email, message, phone } = formData;

//     // required fields check
//     if (!name.trim() || !email.trim() || !message.trim()) {
//       setModal({ show: true, success: false });
//       return;
//     }

//     try {
//       setLoading(true);

//       await API.post("/hr/contact-us", {
//         fullname: name,
//         email: email,
//         contact_number: phone,
//         message: message,
//       });

//       // success
//       setModal({ show: true, success: true });

//       // reset form
//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         message: "",
//       });
//     } catch (error) {
//       console.error("Contact form error:", error);
//       setModal({ show: true, success: false });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="w-full flex justify-center bg-white py-16 relative">
//       <div className="w-full px-5 sm:px-6 md:px-[135px] flex justify-center">
//         <div className="w-full">
//           {/* Heading + Social Icons */}
//           <div className="flex flex-col sm:flex-row items-start justify-between relative mb-12 gap-8">
//             <div>
//               <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[1.2] font-medium text-gray-900">
//                 Get in touch with us.
//                 <br />
//                 We're here to assist you.
//               </h2>
//             </div>

//             {/* Social Icons */}
//             <div className="flex flex-row sm:flex-col gap-3 mt-2">
//               <a
//                 href="#"
//                 className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center text-gray-700 hover:bg-orange-600 hover:text-white transition"
//               >
//                 <FaFacebookF size={14} />
//               </a>
//               <a
//                 href="#"
//                 className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center text-gray-700 hover:bg-orange-600 hover:text-white transition"
//               >
//                 <FaInstagram size={14} />
//               </a>
//               <a
//                 href="#"
//                 className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center text-gray-700 hover:bg-orange-600 hover:text-white transition"
//               >
//                 <FaTwitter size={14} />
//               </a>
//             </div>
//           </div>

//           {/* Contact Form */}
//           <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
//             {/* Name, Email, Phone */}
//             <div className="flex flex-col sm:flex-row gap-5">
//               <div className="flex-1">
//                 <label className="text-sm text-gray-600">Your Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
//                 />
//               </div>
//               <div className="flex-1">
//                 <label className="text-sm text-gray-600">Email Address</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
//                 />
//               </div>
//               <div className="flex-1">
//                 <label className="text-sm text-gray-600">
//                   Phone Number (optional)
//                 </label>
//                 <input
//                   type="text"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
//                 />
//               </div>
//             </div>

//             {/* Message */}
//             <div className="pt-4">
//               <label className="text-sm text-gray-600 block mb-2">
//                 Message
//               </label>
//               <textarea
//                 rows="4"
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none resize-none leading-relaxed text-gray-800"
//               ></textarea>
//             </div>

//             {/* Button */}
//             <div>
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="bg-orange-600 text-white font-semibold px-8 py-3 rounded-md hover:bg-orange-700 transition disabled:opacity-70"
//               >
//                 {loading ? "Sending..." : "Leave us a Message →"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>

//       {/* ===== Modal ===== */}
//       {modal.show && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-8 shadow-lg text-center w-[90%] sm:w-[400px]">
//             {modal.success ? (
//               <>
//                 <CheckCircle className="mx-auto text-green-500" size={50} />
//                 <h3 className="text-xl font-semibold text-gray-900 mt-3">
//                   Successfully Submitted!
//                 </h3>
//                 <p className="text-gray-600 mt-2">
//                   Your message has been sent.
//                 </p>
//               </>
//             ) : (
//               <>
//                 <XCircle className="mx-auto text-red-500" size={50} />
//                 <h3 className="text-xl font-semibold text-gray-900 mt-3">
//                   Submission Failed!
//                 </h3>
//                 <p className="text-gray-600 mt-2">
//                   Please fill required fields or try again.
//                 </p>
//               </>
//             )}

//             <button
//               onClick={() => setModal({ show: false, success: false })}
//               className="mt-6 bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 transition"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default Contact;





import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { CheckCircle, XCircle } from "lucide-react";
import API from "../../api"; 

const Contact = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    contact_number: "",
    message: "",
  });

  const [modal, setModal] = useState({ show: false, success: false });
  const [loading, setLoading] = useState(false);

  // Handle input changes (DESIGN SAME)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle submit (SENDGRID BACKEND API)
  const handleSubmit = async (e) => {
  e.preventDefault();

  const { fullname, email, message } = formData;

  if (!fullname?.trim() || !email?.trim() || !message?.trim()) {
    setModal({ show: true, success: false });
    return;
  }

  try {
    setLoading(true);

    // ✅ correct route with starting /
    const res = await API.post("/hr/contact-us", formData, {
      headers: { "Content-Type": "application/json" },
    });

    // ✅ backend returns "status"
    if (res?.data?.status === true) {
      setModal({ show: true, success: true });
      setFormData({
        fullname: "",
        email: "",
        contact_number: "",
        message: "",
      });
    } else {
      setModal({ show: true, success: false });
    }
  } catch (error) {
    console.error("Contact API Error:", error);
    setModal({ show: true, success: false });
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="w-full flex justify-center bg-white py-16 relative">
      <div className="w-full px-5 sm:px-6 md:px-[135px] flex justify-center">
        <div className="w-full">
          {/* Heading + Social Icons */}
          <div className="flex flex-col sm:flex-row items-start justify-between relative mb-12 gap-8">
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[1.2] font-medium text-gray-900">
                Get in touch with us.
                <br />
                We're here to assist you.
              </h2>
            </div>

            {/* Social Icons */}
            <div className="flex flex-row sm:flex-col gap-3 mt-2">
              <a
                href="https://facebook.com/buildupbootcamp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center hover:bg-orange-600 hover:text-white transition"
              >
                <FaFacebookF size={14} />
              </a>

              <a
                href="https://instagram.com/buildupbootcamp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center hover:bg-orange-600 hover:text-white transition"
              >
                <FaInstagram size={14} />
              </a>

              <a
                href="https://twitter.com/buildupbootcamp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center hover:bg-orange-600 hover:text-white transition"
              >
                <FaTwitter size={14} />
              </a>
            </div>
          </div>

          {/* ===== CONTACT FORM (DESIGN UNCHANGED) ===== */}
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex-1">
                <label className="text-sm text-gray-600">Your Name</label>
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
                />
              </div>

              <div className="flex-1">
                <label className="text-sm text-gray-600">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
                />
              </div>

              <div className="flex-1">
                <label className="text-sm text-gray-600">
                  Phone Number (optional)
                </label>
                <input
                  type="text"
                  name="contact_number"
                  value={formData.contact_number}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
                />
              </div>
            </div>

            <div className="pt-4">
              <label className="text-sm text-gray-600 block mb-2">
                Message
              </label>
              <textarea
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none resize-none leading-relaxed text-gray-800"
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className={`bg-orange-600 text-white font-semibold px-8 py-3 rounded-md hover:bg-orange-700 transition ${
                  loading ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Sending..." : "Leave us a Message →"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ===== MODAL (SAME AS ORIGINAL) ===== */}
      {modal.show && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 shadow-lg text-center w-[90%] sm:w-[400px]">
            {modal.success ? (
              <>
                <CheckCircle className="mx-auto text-green-500" size={50} />
                <h3 className="text-xl font-semibold mt-3">
                  Successfully Submitted!
                </h3>
                <p className="text-gray-600 mt-2">
                  Your message has been sent.
                </p>
              </>
            ) : (
              <>
                <XCircle className="mx-auto text-red-500" size={50} />
                <h3 className="text-xl font-semibold mt-3">
                  Please fill all fields!
                </h3>
                <p className="text-gray-500 mt-2 text-sm">
                  (Or email could not be sent, please try again.)
                </p>
              </>
            )}

            <button
              onClick={() => setModal({ show: false, success: false })}
              className="mt-6 bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
