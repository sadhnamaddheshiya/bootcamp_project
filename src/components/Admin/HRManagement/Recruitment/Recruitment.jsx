import React, { useEffect, useState } from "react";
import { Pencil, Eye, Plus, X, Trash2  } from "lucide-react";
import API from "../../../../api";
import { toast } from "react-toastify";
import RecruitmentForm from "./RecruitmentForm";


function RecruitmentList() {
  const [employee, setemployee] = useState([]);
  const [editData, setEditData] = useState(null);
  const [viewData, setViewData] = useState(null);
  const [openForm, setOpenForm] = useState(false);

  const fetchemployee = async () => {
       const res = await API.post("/auth/users");

    if (res.data.status) {
      //  only role_id = 4
      const filtered = res.data.data.filter(
        (item) => Number(item.role_id) === 4
      );
      setemployee(filtered);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      const res = await API.post("/auth/update-status", {
        id,
        status: 2,
      });

      if (res.data.status) {
        toast.success("Employer deleted successfully");
        setemployee((prev) => prev.filter((item) => item.id !== id));
      } else {
        toast.error("Delete failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete employee");
    }
  };

  useEffect(() => {
    fetchemployee();
  }, []);

  const Detail = ({ label, value }) => (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-medium text-gray-800">{value || "—"}</p>
    </div>
  );

  return (
  <div>
    {/* HEADER */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Employer Management
        </h2>
        <p className="text-sm text-gray-500">
          Manage employers, view details, edit or remove records
        </p>
      </div>

      {/* ADD BUTTON */}
      <button
        onClick={() => {
          setEditData(null);
          setOpenForm(true);
        }}
        className="inline-flex items-center gap-2 bg-orange-500 text-white px-5 py-2.5 rounded-lg shadow hover:bg-orange-600 transition"
      >
        <Plus size={18} />
        Add Employer
      </button>
    </div>


      <div className="overflow-x-auto rounded-xl border border-gray-500">
        <table className="w-full text-sm">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Name</th>
              <th className="px-4 py-3 text-left font-semibold">Email</th>
              <th className="px-4 py-3 text-center font-semibold">Department</th>
              <th className="px-4 py-3 text-center font-semibold">Qualification</th>
              <th className="px-4 py-3 text-center font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {employee.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-10 text-center text-gray-500">
                  No employee found
                </td>
              </tr>
            ) : (
              employee.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {item.fullname}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {item.email}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-600">
                    {item.department}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-600">
                    {item.qualification}
                  </td>

                  {/* ACTIONS */}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      {/* EDIT */}
                      <button
                        onClick={() => {
                          setEditData(item);
                          setOpenForm(true);
                        }}
                        className="p-2 rounded-full text-blue-600 hover:bg-blue-50 transition"
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>

                      {/* VIEW */}
                      <button
                        onClick={() => setViewData(item)}
                        className="p-2 rounded-full text-green-600 hover:bg-green-50 transition"
                        title="View"
                      >
                        <Eye size={16} />
                      </button>

                      {/* DELETE */}
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 rounded-full text-red-600 hover:bg-red-50 transition"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>


      {/* FORM MODAL */}
        {openForm && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <RecruitmentForm
              initialData={editData}
              onCancel={() => setOpenForm(false)}
              onClose={() => setOpenForm(false)}
              onSave={() => {
                setOpenForm(false);
                fetchemployee();
              }}
            />
          </div>
        )}



      {/* VIEW MODAL */}
        {viewData && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 relative">

              <button
                onClick={() => setViewData(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
              >
                <X />
              </button>

              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Employee Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <Detail label="Name" value={viewData.fullname} />
                <Detail label="Email" value={viewData.email} />
                <Detail label="Gender" value={viewData.gender} />
                <Detail label="Department" value={viewData.department} />
                <Detail label="Qualification" value={viewData.qualification} />
                <Detail label="Phone" value={viewData.contact_number} />
                <Detail
                  label="Monthly Salary"
                  value={`₹${viewData.user_salary?.[0]?.monthly_salary ?? "N/A"}`}
                />
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setViewData(null)}
                  className="px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

    </div>
  );
}

export default RecruitmentList;
