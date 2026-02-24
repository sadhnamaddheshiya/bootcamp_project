import React, { useState } from "react";
import API from "../../../api";
import { toast } from "react-toastify";
const AddHoliday = ({ onClose, onSuccess }) => {

  const sessData = JSON.parse(sessionStorage.userData);

  const [form, setForm] = useState({
    holiday_date: "",
    holiday_name: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/hr/addHoliday", {
        ...form,
        created_by: sessData.id
      });

      if (res.data.status) {
        toast.success(res.data.message);
        onSuccess(); //  refresh AttendanceRegister
        setForm({ holiday_date: "", holiday_name: "", description: "" });
      } else {
        toast.error(res.data.message);
      }

    } catch {
      toast.error("Failed to add holiday");
    }
  };

  return (
    <div className="max-w-xl bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Add Holiday</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-semibold">Holiday Date</label>
          <input
            type="date"
            name="holiday_date"
            value={form.holiday_date}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="text-sm font-semibold">Holiday Name</label>
          <input
            type="text"
            name="holiday_name"
            value={form.holiday_name}
            onChange={handleChange}
            placeholder="e.g. Republic Day"
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="text-sm font-semibold">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>
          <div className="flex flex-col sm:flex-row justify-between items-start  mb-8 gap-4 w-full">
            {/* Text Section */}
            <div>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-orange-600"
              >
                Cancel
              </button>
              </div>
              <div>
              <button
                  type="submit"
                  className="w-full sm:w-auto bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600"
                >
                Add Student
              </button>
            </div>
          </div>
      </form>
    </div>
  );
};

export default AddHoliday;
