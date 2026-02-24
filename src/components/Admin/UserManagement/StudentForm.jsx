// StudentForm.jsx
import React, { useEffect, useState } from "react";
import API from "../../../api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const initial = {
  id: null,
  fullname: "",
  dob: "",
  gender: "",
  contact_number: "",
  email: "",
  address: "",
  qualification: "",
  university: "",
  graduation_year: "",
  specialization: "",
  program_lang: "",
  step: ""
};

function StudentForm({ initialData = null, onSave, onCancel }) {
  const steps = [
    { name: "Select Step", value: "" },
    {name: "Registration", url: "/registration", value: 1}, 
    {name: "Online Test", url: "/Calender", value: 3}, 
    {name: "Interview", url: "/interview", value: 4}, 
    {name: "Payment", url: "/payment", value: 5}, 
    {name: "Offer Letter", url: "/offer_letter", value: 6}
  ];

  //console.log('initial',initial);
  const [formData, setFormData] = useState(initial);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

useEffect(() => {
  if (initialData) {
    const date = new Date(initialData.dob);

    const formattedData = {
      ...initialData,
      dob: `${date.getUTCFullYear()}-${String(
        date.getUTCMonth() + 1
      ).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`,
    };

    setFormData(formattedData);
  }
}, [initialData]);




  const validate = () => {
    const e = {};
    if (!formData.fullname.trim()) e.fullname = "Full name required";
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email))
      e.email = "Valid email required";
    if (!formData.contact_number.trim() || !/^\d{10,}$/.test(formData.contact_number.replace(/\s+/g, "")))
      e.contact_number = "Valid phone required";
    if (!formData.declaration) e.declaration = "Please confirm declaration";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    

    try {
      formData.role_id = 10;

      const payload = {
        ...formData,
        dob: formData.dob ? new Date(formData.dob).toISOString() : null,
        declaration: 1,
        step: parseInt(formData.step)
      };

      let res;
      if(formData.id) {
        res = await API.post("/auth/update-user", payload);
      } else {
        res = await API.post("/auth/register", payload);
      }
      toast.success(res.data.message);
      if(res.data.status) {
        setTimeout(() => {
          window.location = "/admin/users";
        }, 2000);
      }
      
    } catch (err) {

      console.log('err',err);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-white p-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
        {formData.id ? "Edit Student" : "Add Student"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Personal Information */}
 <div className="bg-white rounded-2xl p-6 border border-gray-200">
  {/* Section Title */}
  <h4 className="text-xl font-bold  text-gray-900 mb-8">
    Personal Information
  </h4>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">

    {/* Full Name */}
    <div className="space-y-2">
      <label htmlFor="fullname" className="text-xs font-bold  text-gray-700 ml-1">
        Full Name
      </label>
      <input
        id="fullname"
        name="fullname"
        placeholder="Enter Full Name"
        value={formData.fullname}
        onChange={(e) =>
          setFormData({ ...formData, fullname: e.target.value })
        }
        className={`w-full rounded-xl border px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 ${
          errors.fullname ? "border-red-500" : "border-gray-300"
        }`}
      />
    </div>

    {/* Date of Birth */}
    <div className="space-y-2">
      <label htmlFor="dob" className="text-xs font-bold text-gray-700 ml-1">
        Date of Birth
      </label>
      <input
        id="dob"
        name="dob"
        type="date"
        value={formData.dob}
        onChange={(e) =>
          setFormData({ ...formData, dob: e.target.value })
        }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
    </div>

    {/* Gender */}
    <div className="space-y-2">
      <label htmlFor="gender" className="text-xs font-bold text-gray-700 ml-1">
        Gender
      </label>
      <select
        id="gender"
        name="gender"
        value={formData.gender}
        onChange={(e) =>
          setFormData({ ...formData, gender: e.target.value })
        }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400 appearance-none cursor-pointer"
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>
    </div>

    {/* Phone Number */}
    <div className="space-y-2">
      <label htmlFor="contact_number" className="text-xs font-bold  text-gray-700 ml-1">
        Phone Number
      </label>
      <input
        id="contact_number"
        name="contact_number"
        placeholder="Phone Number"
        value={formData.contact_number}
        onChange={(e) =>
          setFormData({ ...formData, contact_number: e.target.value })
        }
        className={`w-full rounded-xl border px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 ${
          errors.contact_number ? "border-red-500" : "border-gray-300"
        }`}
      />
    </div>

    {/* Email */}
    <div className="space-y-2">
      <label htmlFor="email" className="text-xs font-bold text-gray-700 ml-1">
        Email Address
      </label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="email@example.com"
        value={formData.email}
        onChange={(e) =>
          setFormData({ ...formData, email: e.target.value })
        }
        className={`w-full rounded-xl border px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 ${
          errors.email ? "border-red-500" : "border-gray-300"
        }`}
      />
    </div>

    {/* Address */}
    <div className="space-y-2 md:col-span-2">
      <label htmlFor="address" className="text-xs font-bold text-gray-700 ml-1">
        Address
      </label>
      <textarea
        id="address"
        name="address"
        rows={3}
        placeholder="Enter full address"
        value={formData.address}
        onChange={(e) =>
          setFormData({ ...formData, address: e.target.value })
        }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
    </div>

  </div>
</div>

{/* Education Details */}
<div className="bg-white rounded-2xl p-6 border border-gray-200">
  <h4 className="text-xl font-bold text-gray-900 mb-6">
    Education Details
  </h4>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

    {/* Qualification */}
    <div className="space-y-2">
      <label htmlFor="qualification" className="text-sm font-semibold text-gray-700">
        Select Course
      </label>
      <select
        id="qualification"
        name="qualification"
        value={formData.qualification}
        onChange={(e) =>
          setFormData({ ...formData, qualification: e.target.value })
        }
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
      >
        <option value="">Select Qualification</option>
        <option>B.Tech</option>
        <option>M.Tech</option>
        <option>BCA</option>
        <option>MCA</option>
        <option>Other</option>
      </select>
    </div>

    {/* University */}
    <div className="space-y-2">
      <label htmlFor="university" className="text-sm font-semibold text-gray-700">
        University / College
      </label>
      <input
        id="university"
        name="university"
        placeholder="University / College"
        value={formData.university}
        onChange={(e) =>
          setFormData({ ...formData, university: e.target.value })
        }
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
    </div>

    {/* Graduation Year */}
    <div className="space-y-2">
      <label htmlFor="graduation_year" className="text-sm font-semibold text-gray-700">
        Graduation Year
      </label>
      <input
        id="graduation_year"
        name="graduation_year"
        placeholder="Graduation Year"
        value={formData.graduation_year}
        onChange={(e) =>
          setFormData({ ...formData, graduation_year: e.target.value })
        }
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
    </div>

    {/* Specialization */}
    <div className="space-y-2">
      <label htmlFor="specialization" className="text-sm font-semibold text-gray-700">
        Specialization / Branch
      </label>
      <input
        id="specialization"
        placeholder="Specialization"
        value={formData.specialization}
        onChange={(e) =>
          setFormData({ ...formData, specialization: e.target.value })
        }
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
    </div>

  </div>
</div>

{/* Technical Skills */}
<div className="bg-white rounded-2xl p-6 border border-gray-200">
  <h4 className="text-xl font-bold text-gray-900 mb-4">
    Technical Skills
  </h4>

  <textarea
    id="program_lang"
    name="program_lang"
    rows={3}
    placeholder="List your skills..."
    value={formData.program_lang}
    onChange={(e) =>
      setFormData({ ...formData, program_lang: e.target.value })
    }
    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
  />
</div>


{/* Update Step */}
<div className="bg-white rounded-2xl p-6 border border-gray-200">
  <h4 className="text-xl font-bold text-gray-900 mb-4">
    Update Step
  </h4>

  <select
    value={formData.step}
    onChange={(e) =>
      setFormData({ ...formData, step: e.target.value })
    }
    className="w-full md:w-1/2 rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
  >
    {steps.map((s) => (
      <option key={s.value} value={s.value}>
        {s.name}
      </option>
    ))}
  </select>
</div>



        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2 border rounded-lg text-gray-600 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg shadow-md transition"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
