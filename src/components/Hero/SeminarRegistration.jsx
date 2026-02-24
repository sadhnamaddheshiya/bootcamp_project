import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API from "../../api";

function SeminarRegistration() {
  const navigate = useNavigate();
  // We only need one state for the form data
  const [formData, setFormData] = useState({
    fullname: "",
    contact_number: "",
    email: "",
    university: "",
    graduation_year: "",
    specialization: "",
  });
    const [loading, setLoading] = useState(false);

  // --- NEW: Generic change handler ---
  // It uses the 'name' attribute of the input to update the correct state key
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // --- UPDATED: Simplified handleSubmit ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Add role_id = 9 for seminar participants
      const payload = { ...formData, role_id: 9 };

      // ✅ We only make ONE API call.
      // If the email exists, the backend will send an error,
      // and our 'catch' block will handle it.
      const res = await API.post("/auth/register", payload);

      // if (res.data.status) {
      //   toast.success("🎉 Registration successful!");
      //   // ✅ Redirect to Thank You page
      //   navigate("/thank-you");
      // }
      if (res.data.status) {
        toast.success("🎉 Registration successful!");
        navigate("/ThankYou", {
          state: {
            fullname: formData.fullname,
            email: formData.email,
          },
        });
      }

        else {
        // Handle non-error responses that are still failures
        toast.error(res.data.message || "Registration failed.");
      }
    } catch (err) {
      // This 'catch' block will now handle server errors AND
      // user errors (like "Email already exists").
      console.error("Registration Error:", err);
      toast.error(err.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <section className="bg-gray-50  px-2 md:px-2 lg:px-4 xl:px-[135px] max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-6 xl:py-16">
      <form
        onSubmit={handleSubmit}
        className="bg-white text-black w-full max-w-5xl mx-auto p-6 sm:p-10 rounded-2xl shadow-2xl space-y-10"
      >
        <h2 className="text-4xl font-semibold text-black mb-14">
          Register for Seminar
        </h2>

        {/* --- UPDATED: Full Name Field --- */}
        <section>
          <div className="grid grid-cols-1 gap-6">
            <label htmlFor="fullname" className="text-base text-gray-900 font-medium">
              Full Name
              <input
                type="text"
                id="fullname" // Added id
                name="fullname" // Added name
                placeholder=""
                required
                value={formData.fullname}
                onChange={handleChange} // Use generic handler
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1 placeholder-gray-400 transition-colors duration-300"
              />
            </label>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* --- UPDATED: Email Field --- */}
            <label htmlFor="email" className="text-base text-gray-900 font-medium">
              Email ID
              <input
                type="email"
                id="email" // Added id
                name="email" // Added name
                placeholder=""
                required
                value={formData.email}
                onChange={handleChange} // Use generic handler
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1 placeholder-gray-400 transition-colors duration-300"
              />
            </label>

            {/* --- UPDATED: Contact Field --- */}
            <label htmlFor="contact_number" className="text-base text-gray-900 font-medium">
              Contact Number
              <input
                type="tel"
                id="contact_number" // Added id
                name="contact_number" // Added name
                placeholder=""
                required
                value={formData.contact_number}
                onChange={handleChange} // Use generic handler
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1 placeholder-gray-400 transition-colors duration-300"
              />
            </label>
          </div>
          {/* emailMessage state is removed as it's no longer needed */}
        </section>

        {/* Education Info */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* --- UPDATED: Course Field --- */}
            <label htmlFor="specialization" className="text-base text-gray-900 font-medium">
              Course
              <input
                type="text"
                id="specialization" // Added id
                name="specialization" // Added name
                placeholder=""
                required
                value={formData.specialization}
                onChange={handleChange} // Use generic handler
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1 placeholder-gray-400 transition-colors duration-300"
              />
            </label>

            {/* --- UPDATED: Year Field --- */}
            <label htmlFor="graduation_year" className="text-base text-gray-900 font-medium">
              Year/semester
              <input
                type="text"
                id="graduation_year" // Added id
                name="graduation_year" // Added name
                placeholder=""
                required
                value={formData.graduation_year}
                onChange={handleChange} // Use generic handler
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1 placeholder-gray-400 transition-colors duration-3S00"
              />
            </label>
          </div>
          <div className="mt-6">
            {/* --- UPDATED: University Field --- */}
            <label htmlFor="university" className="text-base text-gray-900 font-medium">
              College/University
              <input
                type="text"
                id="university" // Added id
                name="university" // Added name
                placeholder=""
                required
                value={formData.university}
                onChange={handleChange} // Use generic handler
                className="w-full border-b-2 border-gray-300 focus:border-amber-500 outline-none py-1 placeholder-gray-400 transition-colors duration-300"
              />
            </label>
          </div>
        </section>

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
    </section>
  );
}

export default SeminarRegistration;