import React, { useEffect, useState } from "react";
import API from "../../../api";
import { toast } from "react-toastify";

const initial = {
  id: null,
  emp_id: "",
  fullname: "",
  gender: "",
  dob: "",
  email: "",
  contact_number: "",
  department: '',
  qualification: "",
  graduation_year: "",
  address: "",
  salary_id: null,
  joining_date: "",
  monthly_salary: "",
  basic_salary: "", 
  allowances: 0,
  bonus: 0,
  password: "",
  confirmPassword: "",
  role_id: "",
};

function StaffForm({ initialData = null, onSave, onCancel }) {
  const [formData, setFormData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [date, setDate] = useState("");

  // Format date from YYYY-MM-DD to DD-MM-YYYY
  const formatDate = (value) => {
    if (!value) return "";
    const [year, month, day] = value.split("-");
    return `${day}-${month}-${year}`;
  };

useEffect(() => {
  if (initialData) {

    // Fix date formatting
    const date = new Date(initialData.dob);
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const year = date.getUTCFullYear();
    initialData.dob = `${year}-${month}-${day}`;

    // Format Joining Date
    const joinDate = new Date(initialData.joining_date);
    const j_day = String(joinDate.getUTCDate()).padStart(2, '0');
    const j_month = String(joinDate.getUTCMonth() + 1).padStart(2, '0');
    const j_year = joinDate.getUTCFullYear();
    initialData.joining_date = `${j_year}-${j_month}-${j_day}`;


    const salary = initialData.user_salary?.length > 0
      ? initialData.user_salary[0]
      : null;

    setFormData({
      ...initialData,

      salary_id: salary?.id || null,
      monthly_salary: salary?.monthly_salary || "",
      basic_salary: salary?.basic_salary || "",
      allowances: salary?.allowances || "",
      bonus: salary?.bonus || "",
      salary_status: salary?.status || 1
    });
  }
}, [initialData]);

console.log("EDIT MODE salary_id = ", formData.salary_id);


  const validate = () => {
    const e = {};
    if (!formData.fullname.trim()) e.fullname = "Full name is required";
    if (!formData.gender.trim()) e.gender = "gender is required";
    if (!formData.dob.trim()) e.dob = "dob is required";
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email))
      e.email = "Valid email is required";
    if (!formData.qualification.trim())
      e.qualification = "qualification is required";
    if (!formData.password) e.password = "Password is required";
    if (formData.password !== formData.confirmPassword)
      e.confirmPassword = "Passwords do not match";
    return e;
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  //  Run validation only on Create mode
  if (!formData.id) {
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error("Please fill required fields!");
      return;
    }
  }


setLoading(true);


  try {
    const payload = {
      ...formData,
      role_id: Number(formData.role_id),
      dob: formData.dob ? new Date(formData.dob).toISOString() : null,
      joining_date: formData.joining_date ? new Date(formData.joining_date).toISOString() : null
    };

    let res;
    if (formData.id) {
      res = await API.post("/auth/update-user", payload);
    } else {
      res = await API.post("/auth/register", payload);
    }

    if (!res.data.status) return;

    const userId = formData.id ? formData.id : res.data.data.id;

    const salaryPayload = {
      id: formData.salary_id ? Number(formData.salary_id) : null,
      user_id: Number(userId),
      monthly_salary: Number(formData.monthly_salary),
      basic_salary: Number(formData.basic_salary),
      allowances: Number(formData.allowances),
      bonus: Number(formData.bonus),
      status: 1
    };

    const resSal = await API.post("/auth/save-salary", salaryPayload);

    if (resSal.data.status) {
      toast.success("Staff details saved successfully");
      setTimeout(() => {
        window.location = "/admin/users";
      }, 2000);
    }

  } catch (err) {
    console.log(err);
    toast.error("Something went wrong!");
  }

  setLoading(false);
};




  console.log('formData', formData);
  return (
    <div className="w-full max-w-3xl mx-auto bg-white   p-6 sm:p-8 ">
      <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 pb-3">
        {formData.id ? "Edit Staff" : "Add Staff"}
      </h3>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        aria-label="Staff form"
      >
        {/* All Type Dropdown */}
        <div className="col-span-1 sm:col-span-1">
          <label
            htmlFor="role_id"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            All Role
          </label>
          <select
            id="role_id"
            name="role_id"
            value={formData.role_id}
            onChange={(e) =>
              setFormData({ ...formData, role_id: e.target.value })
            }
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition border-gray-300 text-sm bg-white"
          >
            <option value="" disabled>
              Select Role
            </option>
            <option value="3">Mentor</option>
            <option value="4">Employer</option>
            <option value="5">HR</option>
            <option value="6">Counsellor</option>
            <option value="7">Coordinator</option>
            <option value="8">Project Manager</option>
          </select>
        </div>
        <div>
            <label 
              htmlFor="emp_id"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >Employee ID 
            </label>
            <input type="text"
              id="emp_id"
              name="emp_id"
              value={formData.emp_id ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, emp_id: e.target.value })
              }
              placeholder="Employee ID "
              className="w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
            />
          </div>

        {/* Full Name */}
        <div>
          <label
            htmlFor="fullname"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Full Name
          </label>
          <input
            id="fullname"
            name="fullname"
            value={formData.fullname}
            onChange={(e) =>
              setFormData({ ...formData, fullname: e.target.value })
            }
            placeholder="Enter full name"
            className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm ${
              errors.fullname ? "border-red-500" : "border-gray-300"
            }`}
            aria-invalid={!!errors.fullname}
          />
          {errors.fullname && (
            <p className="text-xs text-red-500 mt-1">{errors.fullname}</p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label
            htmlFor="gender"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Gender
          </label>
          {/*
          <select
            id="gender"
            value={formData.gender}
            onChange={(e) =>
              setFormData({ ...formData, gender: e.target.value })
            }
            className={`w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm ${
              errors.gender ? "border-red-500" : "border-gray-300"
            }`}
            aria-label="Gender"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          */}
          <select
          id="gender"
          name="gender"
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400 border-gray-300"
            >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        {/* DOB */}
        <div>
          <label
            htmlFor="dob"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Date Of Birth
          </label>

          <input
            type="date"
            name="dob"
            id="dob"
            value={formData.dob}
            onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
            placeholder="Date Of Birth"
            className={`w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm ${
            errors.dob ? "border-red-500" : "border-gray-300"
            }`}
            />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            placeholder="example@email.com"
            className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="contact_number"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Phone
          </label>
          <input
            id="contact_number"
            name="contact_number"
            value={formData.contact_number}
            onChange={(e) =>
              setFormData({ ...formData, contact_number: e.target.value })
            }
            placeholder="+91 98765 43210"
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
          />
        </div>
        <div>
            <label htmlFor="departmentBatch"
            className="block text-sm font-semibold text-gray-700 mb-2">Department/Batch</label>
            <input type="text" id="departmentBatch" name="departmentBatch"
            value={formData.department ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, department: e.target.value })
              }
              placeholder="departmentBatch"
              className="w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
            />
            </div>

        {/* Qualification */}
        <div>
          <label
            htmlFor="qualification"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Qualification
          </label>
          <select
            id="qualification"
            name="qualification"
            value={formData.qualification}
            onChange={(e) =>
              setFormData({ ...formData, qualification: e.target.value })
            }
            className="w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
          >
            <option value="">Select Your Qualification</option>
            <option value="btech">B Tech</option>
            <option value="diploma">Diploma</option>
            <option value="bca">BCA</option>
            <option value="mca">MCA</option>
            {/* <option value="">PhD</option>
            <option value="other">Other</option> */}
          </select>
        </div>

        {/* Pass out Year */}
        {/* <div>
          <label
            htmlFor="passout_year"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Year
          </label>
          <select
            id="passout_year"
            value={formData.passout_year}
            onChange={(e) =>
              setFormData({ ...formData, passout_year: e.target.value })
            }
            className="w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
          >
            <option value="">Select Your Passout Year</option>
            {Array.from({ length: new Date().getFullYear() - 1979 }, (_, i) => {
              const year = new Date().getFullYear() - i;
              return (
                <option key={year} value={year}>
                  {year}
                </option>
              );
            })}
          </select>
        </div> */}

        <div>
            <label
              htmlFor="graduation_year"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Qualification Year
            </label>
            <input
              type="text"
              id="graduation_year"
              name="graduation_year"
              value={formData.graduation_year}
              onChange={(e) =>
                setFormData({ ...formData, graduation_year: e.target.value })
              }
              placeholder="Enter Your Passout Year"
              className="w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
            />
          </div>


        {/* Address */}
        <div className="col-span-1 sm:col-span-2">
          <label
            htmlFor="address"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Address
          </label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
            placeholder="Enter full address"
            rows={4}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300 resize-none"
          />
        </div>

        <div className="col-span-1 sm:col-span-2"></div>
        {!formData.id && (
          <>
            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                autoComplete="new-password"
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="Enter password"
                className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.password && (
                <p className="text-xs text-red-500 mt-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                autoComplete="new-password"
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                placeholder="Re-enter password"
                className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm ${
                  errors.confirmPassword ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.confirmPassword && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </>
        )}


        <div className="col-span-1 sm:col-span-2">
          <h3 className="text-2xl font-semibold text-gray-700">
            Salary Details
          </h3>
          </div>
          <div>
          <label
            htmlFor="joining_date"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Joining Date
          </label>

          <input
            type="date"
            id="joining_date"
            name="joining_date"
            value={formData.joining_date ?? ""}
            onChange={(e) => setFormData({ ...formData, joining_date: e.target.value })}
            placeholder="Joining Date"
            className={`w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm ${
            errors.joining_date ? "border-red-500" : "border-gray-300"
            }`}
            />
        </div>
          <div>
            <label htmlFor="monthly_salary"
            className="block text-sm font-semibold text-gray-700 mb-2">Monthly Salary</label>
            <input type="text" id="monthly_salary" name="monthly_salary"
            value={formData.monthly_salary ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, monthly_salary: e.target.value })
              }
              placeholder="e.g., 50000"
              className="w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
            />
          </div>

          <div>
            <label htmlFor="basic_salary"
            className="block text-sm font-semibold text-gray-700 mb-2">Basic Salary</label>
            <input type="number" id="basic_salary" name="basic_salary" value={formData.basic_salary ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, basic_salary: e.target.value })
              }
              placeholder="basic salary"
              className="w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
            />
            </div>
          <div>
            <label htmlFor="allowances"
            className="block text-sm font-semibold text-gray-700 mb-2">Allowances (HRA, DA, etc.)</label>
            <input type="number" id="allowances" name="allowances" value={formData.allowances ?? ""}
              onChange={(e) =>
                setFormData({ ...formData, allowances: e.target.value })
              }
              placeholder="Allowances"
              className="w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
            />
            </div>
            <div>
              <label htmlFor="bonus"
              className="block text-sm font-semibold text-gray-700 mb-2">Bonus</label>
              <input type="number" id="bonus" name="bonus" value={formData.bonus ?? ""}
                onChange={(e) =>
                  setFormData({ ...formData, bonus: e.target.value })
                }
                placeholder="bonus"
                className="w-full border text-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm border-gray-300"
              />
            </div>


        {/* Action Buttons */}
        <div className="col-span-1 sm:col-span-2 flex flex-col sm:flex-row justify-end gap-3 pt-3">
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:w-auto px-6 py-3 border rounded-lg text-gray-600 hover:bg-gray-100 transition font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`w-full sm:w-auto px-6 py-3 font-semibold rounded-lg shadow-md transition 
              ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600 text-white"}`}
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default StaffForm;
