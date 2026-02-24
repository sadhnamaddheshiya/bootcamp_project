import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";

const RegistrationPage = () => {
  const navigate = useNavigate();

  const initialState = {
    fullName: "",
    email: "",
    dob: "",
    gender: "",
    mobile: "",
    college: "",
    qualification: "",
    graduation_year: "",
    specialization: "",
    course_id: "",
    joining_date: "",
  };

  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        fullname: formData.fullName,
        email: formData.email,
        dob: formData.dob,
        gender: formData.gender,
        contact_number: formData.mobile,
        university: formData.college,
        qualification: formData.qualification,
        graduation_year: formData.graduation_year,
        specialization: formData.specialization,
        course_id: Number(formData.course_id),
        joining_date: formData.joining_date,
      };

      const res = await API.post("/internship/register", payload);
      const application_number = res.data.application_number;

      navigate("/internship/payment", {
        state: {
          application_number,
          ...payload,
        },
      });

    } catch (err) {
      alert(err.response?.data?.message || "Server Error");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 px-6 lg:px-20 py-20">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Register For The <span className="text-[#E5582E]">Internship</span>
          </h1>
          <p className="text-gray-500 mt-4">
            Secure your seat in our upcoming internship batch.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 md:p-14">
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-x-10 gap-y-8">

            {[
              { label: "Full Name *", name: "fullName", type: "text" },
              { label: "Email Address *", name: "email", type: "email" },
              { label: "Date of Birth *", name: "dob", type: "date" },
              { label: "Gender *", name: "gender", type: "select", options: ["Male", "Female", "Other"] },
              { label: "Contact No *", name: "mobile", type: "tel" },
              { label: "College Name *", name: "college", type: "text" },
            ].map((field, i) => (
              <div key={i} className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">{field.label}</label>

                {field.type === "select" ? (
                  <select name={field.name} value={formData[field.name]} onChange={handleChange} className="input" required>
                    <option value="">Select</option>
                    {field.options.map((opt, idx) => (
                      <option key={idx} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input type={field.type} name={field.name} value={formData[field.name]} onChange={handleChange} className="input" required />
                )}
              </div>
            ))}

            {[
  { label: "Degree *", name: "qualification", options: ["B.Tech (CSE)", "B.Tech (IT)", "Diploma (CSE)", "Diploma (IT)", "BCA", "MCA"] },
  { label: "Graduation Year *", name: "graduation_year", options: ["1st Year", "2nd Year", "3rd Year", "Final Year", "Passed Out"] },
  { label: "Specialization *", name: "specialization", options: ["Computer Science", "Information Technology", "Electronics", "Mechanical", "Civil", "Other"] },
  {
    label: "Course Applied For *",
    name: "course_id",
    options: [
      { label: "Full Stack Development", value: 1 },
      { label: "Data Science", value: 2 },
      { label: "Cyber Security", value: 3 },
      { label: "Digital Marketing", value: 4 }
    ]
  },
  { label: "Preferred Joining Date *", name: "joining_date", type: "date" },
].map((field, i) => (
  <div key={i} className="space-y-2">
    <label className="text-sm font-semibold text-gray-700">{field.label}</label>

    {field.type === "date" ? (
      <input
        type="date"
        name={field.name}
        value={formData[field.name]}
        onChange={handleChange}
        className="input"
        required
      />
    ) : (
      <select
        name={field.name}
        value={formData[field.name]}
        onChange={handleChange}
        className="input"
        required
      >
        <option value="">Select</option>
        {field.options.map((opt, idx) => (
          <option key={idx} value={typeof opt === "object" ? opt.value : opt}>
            {typeof opt === "object" ? opt.label : opt}
          </option>
        ))}
      </select>
    )}
  </div>
))}


            <div className="md:col-span-2 flex justify-center pt-8 border-t mt-6">
              <button type="submit" className="bg-[#E5582E] text-white px-12 py-4 rounded-full font-semibold hover:bg-black transition">
                Register & Pay Now →
              </button>
            </div>

          </form>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border: 1px solid #e5e5e5;
          padding: 14px;
          border-radius: 12px;
        }
      `}</style>
    </div>
  );
};

export default RegistrationPage;
