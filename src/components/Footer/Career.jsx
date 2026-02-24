// import React, { useState, useEffect } from "react";
// import { Upload, CheckCircle, XCircle } from "lucide-react";
// import Team1 from "../../assets/images/Team1.png";

// const Career = () => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     experience: "",
//     position: "",
//     additionalInfo: "",
//     cv: null,
//   });

//   const [modal, setModal] = useState({ show: false, success: false });

//   useEffect(() => {
//     const scrollContainer = document.getElementById("highlightScroll");
//     if (scrollContainer) scrollContainer.scrollLeft = 0;
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     setFormData((prev) => ({ ...prev, cv: file }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const { fullName, email, phone, experience, position, cv } = formData;

//     if (!fullName || !email || !phone || !experience || !position || !cv) {
//       setModal({ show: true, success: false });
//       return;
//     }

//     const formDataToSend = new FormData();
//     for (let key in formData) {
//       formDataToSend.append(key, formData[key]);
//     }

//     try {
//       const response = await fetch("http://localhost:4101/send-career-mail", {
//         method: "POST",
//         body: formDataToSend,
//       });

//       if (response.ok) {
//         setModal({ show: true, success: true });
//         setFormData({
//           fullName: "",
//           email: "",
//           phone: "",
//           experience: "",
//           position: "",
//           additionalInfo: "",
//           cv: null,
//         });
//       } else {
//         setModal({ show: true, success: false });
//       }
//     } catch (error) {
//       console.error("Error sending form:", error);
//       setModal({ show: true, success: false });
//     }
//   };

//   return (
//     <section className="w-full bg-white py-16 relative">
//       <div className="w-full mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-[135px]">
//         {/* ======= Header ======= */}
//         <div className="text-center mb-12">
//           <h1 className="text-5xl sm:text-6xl leading-[64px] font-medium text-gray-900">
//             Join Our Team
//           </h1>
//           <p className="text-gray-600 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
//             Build your career with BuildUp Bootcamp and help shape the future of
//             tech education.
//           </p>
//         </div>

//         {/* ======= Highlights ======= */}
//         <div className="relative mb-20 md:ml-20">
//           <div
//             id="highlightScroll"
//             className="flex justify-start gap-5 overflow-x-auto md:overflow-visible scroll-smooth snap-x snap-mandatory px-4 pb-4"
//           >
//             <div className="bg-gray-200 rounded-xl w-[227px] h-[294px] flex-shrink-0 flex flex-col snap-center">
//               <div className="p-5">
//                 <h3 className="text-lg font-semibold text-center text-gray-900 mb-2">
//                   Impactful Work
//                 </h3>
//                 <p className="text-gray-600 text-sm text-center">
//                   Work on real-world problems under time pressure — just like in
//                   tech companies.
//                 </p>
//               </div>
//             </div>

//             <div className="bg-gray-200 rounded-xl w-[227px] h-[294px] flex-shrink-0 overflow-hidden snap-center">
//               <img
//                 src={Team1}
//                 alt="Team"
//                 className="h-full w-full object-cover rounded-2xl"
//               />
//             </div>

//             {[{ num: "01", text: "Team Collaboration" },
//               { num: "02", text: "Mentorship Sessions" },
//               { num: "03", text: "Corporate Simulation" }].map((card, i) => (
//               <div
//                 key={i}
//                 className="bg-orange-600 text-white rounded-xl w-[178px] h-[294px] flex-shrink-0 flex flex-col justify-between items-center py-8 text-center snap-center"
//               >
//                 <h2 className="text-4xl font-bold mt-4">{card.num}</h2>
//                 <p className="text-base font-medium leading-tight mb-6 px-4">
//                   {card.text.split(" ").map((line, i) => (
//                     <span key={i}>
//                       {line}
//                       <br />
//                     </span>
//                   ))}
//                 </p>
//               </div>
//             ))}
//           </div>

//           <div className="flex justify-between items-center mt-5 w-[140px] mx-auto md:hidden">
//             <button
//               onClick={() =>
//                 document
//                   .getElementById("highlightScroll")
//                   .scrollBy({ left: -250, behavior: "smooth" })
//               }
//               className="bg-gray-800 text-white p-2 rounded-full hover:bg-gray-900 transition"
//             >
//               ❮
//             </button>
//             <button
//               onClick={() =>
//                 document
//                   .getElementById("highlightScroll")
//                   .scrollBy({ left: 250, behavior: "smooth" })
//               }
//               className="bg-gray-800 text-white p-2 rounded-full hover:bg-gray-900 transition"
//             >
//               ❯
//             </button>
//           </div>
//         </div>

//         {/* ======= Apply Now Section ======= */}
//         <div className="text-center mb-8">
//           <h2 className="text-4xl sm:text-5xl leading-[60px] font-medium text-gray-900">
//             Apply Now
//           </h2>
//         </div>

//         {/* ======= Form ======= */}
//         <div className="w-full mx-auto bg-white shadow-md rounded-xl p-6 sm:p-10 border border-gray-100">
//           <h3 className="text-2xl font-semibold text-gray-900 mb-8">
//             Fill The Information
//           </h3>

//           <form className="space-y-8" onSubmit={handleSubmit}>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               <div>
//                 <label className="text-sm text-gray-700">Full Name</label>
//                 <input
//                   name="fullName"
//                   type="text"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
//                 />
//               </div>
//               <div>
//                 <label className="text-sm text-gray-700">Email ID</label>
//                 <input
//                   name="email"
//                   type="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               <div>
//                 <label className="text-sm text-gray-700">Phone Number</label>
//                 <input
//                   name="phone"
//                   type="text"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
//                 />
//               </div>
//               <div>
//                 <label className="text-sm text-gray-700">
//                   Years Of Experience
//                 </label>
//                 <input
//                   name="experience"
//                   type="text"
//                   value={formData.experience}
//                   onChange={handleChange}
//                   className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="text-sm text-gray-700">
//                 Position You're Applying For
//               </label>
//               <input
//                 name="position"
//                 type="text"
//                 value={formData.position}
//                 onChange={handleChange}
//                 className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none py-2"
//               />
//             </div>

//             <div className="border border-dashed border-gray-300 rounded-lg p-8 text-center">
//               <Upload className="mx-auto mb-3 text-gray-500" size={30} />
//               <p className="text-sm text-gray-600 mb-3">
//                 Drag and drop your CV here, or click to browse
//               </p>
//               <input
//                 type="file"
//                 id="cvUpload"
//                 onChange={handleFileChange}
//                 className="hidden"
//               />
//               <label
//                 htmlFor="cvUpload"
//                 className="bg-orange-100 text-orange-600 px-5 py-2 rounded-md font-medium hover:bg-orange-200 transition cursor-pointer"
//               >
//                 {formData.cv ? formData.cv.name : "Browse Files"}
//               </label>
//             </div>

//             <div>
//               <label className="text-sm text-gray-700">
//                 Additional Information
//               </label>
//               <textarea
//                 name="additionalInfo"
//                 rows="3"
//                 value={formData.additionalInfo}
//                 onChange={handleChange}
//                 className="w-full border-b border-gray-300 focus:border-orange-500 focus:outline-none resize-none py-2"
//               ></textarea>
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-orange-600 text-white py-3 rounded-md font-medium hover:bg-orange-700 transition"
//             >
//               Submit Application
//             </button>
//           </form>
//         </div>
//       </div>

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
//                   Your application has been sent.
//                 </p>
//               </>
//             ) : (
//               <>
//                 <XCircle className="mx-auto text-red-500" size={50} />
//                 <h3 className="text-xl font-semibold text-gray-900 mt-3">
//                   Please fill all fields!
//                 </h3>
//                 <p className="text-gray-600 mt-2">
//                   Make sure all required fields are completed.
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

// export default Career;

import React, { useState, useEffect } from "react";
import { Upload, CheckCircle, XCircle } from "lucide-react";
import Team1 from "../../assets/images/Team1.png";
import API from "../../api";

const Career = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    position: "",
    additionalInfo: "",
    cv: null,
  });

  const [modal, setModal] = useState({ show: false, success: false });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const scrollContainer = document.getElementById("highlightScroll");
    if (scrollContainer) scrollContainer.scrollLeft = 0;
  }, []);

  // Handle input changes (DESIGN SAME)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle CV file change
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF, DOC, DOCX allowed");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("CV must be under 5MB");
      return;
    }

    setFormData((prev) => ({ ...prev, cv: file }));
  };

  // Handle submit (SENDGRID BACKEND API)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      fullName,
      email,
      phone,
      experience,
      position,
      additionalInfo,
      cv,
    } = formData;

    if (!fullName || !email || !phone || !experience || !position || !cv) {
      setModal({ show: true, success: false });
      return;
    }

    try {
      setLoading(true);

      const payload = new FormData();
      payload.append("fullName", fullName);
      payload.append("email", email);
      payload.append("phone", phone);
      payload.append("experience", experience);
      payload.append("position", position);
      payload.append("additionalInfo", additionalInfo || "");
      payload.append("cv", cv); // ✅ multer field name should be "cv"

      const response = await API.post("/hr/send-career-mail", payload)

      if (response?.data?.status === true) {
        setModal({ show: true, success: true });

        setFormData({
          fullName: "",
          email: "",
          phone: "",
          experience: "",
          position: "",
          additionalInfo: "",
          cv: null,
        });
      } else {
        setModal({ show: true, success: false });
      }
    } catch (err) {
      console.error("Career form error:", err);
      setModal({ show: true, success: false });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-white py-16 relative">
      <div className="w-full mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-[135px]">
        {/* ======= Header ======= */}
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl leading-[64px] font-medium text-gray-900">
            Join Our Team
          </h1>
          <p className="text-gray-600 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
            Build your career with BuildUp Bootcamp and help shape the future of
            tech education.
          </p>
        </div>

        {/* ======= Highlights ======= */}
        <div className="relative mb-20 md:ml-20">
          <div
            id="highlightScroll"
            className="flex justify-start gap-5 overflow-x-auto md:overflow-visible scroll-smooth snap-x snap-mandatory px-4 pb-4"
          >
            <div className="bg-gray-200 rounded-xl w-[227px] h-[294px] flex-shrink-0 flex flex-col snap-center">
              <div className="p-5">
                <h3 className="text-lg font-semibold text-center text-gray-900 mb-2">
                  Impactful Work
                </h3>
                <p className="text-gray-600 text-sm text-center">
                  Work on real-world problems under time pressure — just like in
                  tech companies.
                </p>
              </div>
            </div>

            <div className="bg-gray-200 rounded-xl w-[227px] h-[294px] flex-shrink-0 overflow-hidden snap-center">
              <img
                src={Team1}
                alt="Team"
                className="h-full w-full object-cover rounded-2xl"
              />
            </div>

            {[
              { num: "01", text: "Team Collaboration" },
              { num: "02", text: "Mentorship Sessions" },
              { num: "03", text: "Corporate Simulation" },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-orange-600 text-white rounded-xl w-[178px] h-[294px] flex-shrink-0 flex flex-col justify-between items-center py-8 text-center snap-center"
              >
                <h2 className="text-4xl font-bold mt-4">{card.num}</h2>
                <p className="text-base font-medium leading-tight mb-6 px-4">
                  {card.text.split(" ").map((line, idx) => (
                    <span key={idx}>
                      {line}
                      <br />
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-5 w-[140px] mx-auto md:hidden">
            <button
              onClick={() =>
                document
                  .getElementById("highlightScroll")
                  .scrollBy({ left: -250, behavior: "smooth" })
              }
              className="bg-gray-800 text-white p-2 rounded-full hover:bg-gray-900 transition"
            >
              ❮
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("highlightScroll")
                  .scrollBy({ left: 250, behavior: "smooth" })
              }
              className="bg-gray-800 text-white p-2 rounded-full hover:bg-gray-900 transition"
            >
              ❯
            </button>
          </div>
        </div>

        {/* ======= Form ======= */}
        <div className="w-full mx-auto bg-white shadow-md rounded-xl p-6 sm:p-10 border border-gray-100">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">
            Fill The Information
          </h3>

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className="border-b py-2"
                required
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="border-b py-2"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="border-b py-2"
                required
              />
              <input
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Experience"
                className="border-b py-2"
                required
              />
            </div>

            <input
              name="position"
              value={formData.position}
              onChange={handleChange}
              placeholder="Position"
              className="border-b py-2 w-full"
              required
            />

            {/* CV Upload */}
            <div
              className="border border-dashed border-gray-300 rounded-lg p-6 text-center"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const files = e.dataTransfer.files;
                if (files && files.length > 0) {
                  handleFileChange({ target: { files } });
                }
              }}
            >
              <Upload className="mx-auto mb-2 text-gray-500" size={30} />

              <p className="text-sm text-gray-600 mb-2">
                Drag and drop your CV here, or click to browse
              </p>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
                id="cvUpload"
              />

              <label
                htmlFor="cvUpload"
                className="bg-orange-100 text-orange-600 px-5 py-2 rounded-md font-medium hover:bg-orange-200 cursor-pointer"
              >
                {formData.cv ? formData.cv.name : "Browse Files"}
              </label>

              {formData.cv && (
                <p className="text-xs text-green-600 mt-2">
                  ✔ CV selected successfully
                </p>
              )}
            </div>

            <textarea
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              placeholder="Additional Info"
              className="border-b py-2 w-full"
            />

            <button
              disabled={loading}
              className={`w-full bg-orange-600 text-white py-3 rounded-md ${
                loading ? "opacity-60 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>

      {/* Modal */}
      {modal.show && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl text-center w-[90%] sm:w-[400px]">
            {modal.success ? (
              <>
                <CheckCircle className="mx-auto text-green-500" size={50} />
                <h3 className="text-xl font-semibold mt-3">
                  Application sent successfully
                </h3>
              </>
            ) : (
              <>
                <XCircle className="mx-auto text-red-500" size={50} />
                <h3 className="text-xl font-semibold mt-3">
                  Please fill all required fields
                </h3>
              </>
            )}
            <button
              onClick={() => setModal({ show: false, success: false })}
              className="mt-6 bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Career;
