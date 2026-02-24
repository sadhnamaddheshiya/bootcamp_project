import React from "react";
import { useForm } from "react-hook-form";

function ContactUs() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    console.log(data);
    //Send Mail
    //console.log('reg data',res.data.data)
    const payload1 = {
      access_key: "1b6665cc-c88e-4eaa-996a-0ce68ee87fd0",
      name: data.fullName,
      email: data.email,
      subject: "Enquiry through Contact Us Form",
      message: `An Enquiry has come as per the below details:\n\nName: ${data.fullName}\Email: ${data.email}\Phone: ${data.phone}\nHelp Type: ${data.helpType}\nEnquiry: ${data.enquiry}\nMessage: ${data.message}`
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload1),
      });

      const result = await response.json();
      console.log(result);
    } catch (error) {
      console.error("Error:", error);
    }

    alert("Form submitted successfully!");
  };

  return (
    <div className="min-h-screen px-4 md:px-0 bg-gray-50 flex flex-col items-center p-6">
      <div className="grid md:grid-cols-3 gap-10 bg-white shadow-lg rounded-2xl p-8 max-w-[1210px] w-full">
        
        {/* Left Section - Slim & Taller */}
        <div className="md:col-span-1 md:sticky md:top-20 self-start">
          <div className="bg-green-100 rounded-xl p-8 min-h-[550px] flex flex-col items-center justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
              alt="support"
              className="w-40 mb-8 h-40"
            />
            <h2 className="text-lg font-semibold text-gray-800 text-center">
              Do you need help finding the courses?
            </h2>
            <p className="mt-3 text-gray-600 text-sm text-center">
              Our inbox is always open. <br />
              Reach out to us at{" "}
              <a
                href="abcd@socialpranaam.co"
                className="text-blue-600 underline"
              >
                support@socialpranaam.co
              </a>
              <br />
              We respond within 60–120 minutes during office hours.
            </p>
          </div>
        </div>

        {/* Right Section (Form) - Wider */}
        <div className="md:col-span-2 max-w-2xl w-full">
          <h2 className="text-2xl font-semibold mb-6">
            Complete the form to get in touch with us.
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* Full Name */}
            <div>
              <label className="block font-medium">Full Name *</label>
              <input
                type="text"
                {...register("fullName", { required: "Full Name is required" })}
                className="w-full border rounded-lg px-4 py-2 mt-1 focus:ring focus:ring-blue-300"
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm">{errors.fullName.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block font-medium">Email ID *</label>
              <input
                type="email"
                {...register("email", { required: "Email is required" })}
                className="w-full border rounded-lg px-4 py-2 mt-1 focus:ring focus:ring-blue-300"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block font-medium">Phone Number *</label>
              <input
                type="tel"
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Enter a valid 10-digit phone number",
                  },
                })}
                className="w-full border rounded-lg px-4 py-2 mt-1 focus:ring focus:ring-blue-300"
                placeholder="Enter your phone number"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone.message}</p>
              )}
            </div>

            {/* Enquiry Type */}
            <div>
              <label className="block font-medium">
                Is the enquiry for Data Science Certification? or NST? *
              </label>
              <div className="space-y-2 mt-2">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="B.Tech in CS & AI"
                    {...register("enquiry", { required: "Please select an option" })}
                  />
                  B.Tech in CS & AI from Newton School of Technology
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="Data Science Certification"
                    {...register("enquiry")}
                  />
                  Professional Certification in Data Science & AI
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="Advanced Software Development"
                    {...register("enquiry")}
                  />
                  Professional Certification in Advanced Software Development
                </label>
              </div>
              {errors.enquiry && (
                <p className="text-red-500 text-sm">{errors.enquiry.message}</p>
              )}
            </div>

            {/* Help Type */}
            <div>
              <label className="block font-medium">What do you need help with? *</label>
              <div className="flex flex-wrap gap-4 mt-2">
                {["Admissions", "Placement Enquiry", "Others"].map((item) => (
                  <label key={item} className="flex items-center gap-2">
                    <input
                      type="radio"
                      value={item}
                      {...register("helpType", {
                        required: "Please select an option",
                      })}
                    />
                    {item}
                  </label>
                ))}
              </div>
              {errors.helpType && (
                <p className="text-red-500 text-sm">{errors.helpType.message}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block font-medium">Type your message here</label>
              <textarea
                {...register("message")}
                className="w-full border rounded-lg px-4 py-2 mt-1 focus:ring focus:ring-blue-300"
                placeholder="Write your message..."
                rows="3"
              />
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
