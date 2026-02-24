import React, { useEffect, useState } from 'react';
import { IndianRupee, TrendingUp, TrendingDown, SquareCheckBig  } from 'lucide-react';
import API from "../../../api";
import { toast } from "react-toastify";

const StatCard = ({ title, amount, icon, colorClass }) => (
  <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-2xl font-bold ${colorClass}`}>
        ₹{Number(amount || 0).toLocaleString()}
      </p>
    </div>
    <div className={`p-3 rounded-full ${colorClass} bg-opacity-10`}>
      {icon}
    </div>
  </div>
);

const ROLE_MAP = {
  3: 'Mentor',
  4: 'Employer',
  5: 'HR',
  6: 'Counsellor',
  7: 'Coordinator',
  8: 'Project Manager',
};

const SalarySheet = () => {
  const [salaryData, setSalaryData] = useState([]);
  const [loading, setLoading] = useState(false);
const [confirmData, setConfirmData] = useState(null);
const [paying, setPaying] = useState(false);

  useEffect(() => {
  Promise.all([  
    fetchSalaryData(),
    ]);
  }, []);

  const fetchSalaryData = async () => {
    try {
      setLoading(true);
      const res = await API.post('/auth/users', {});

      if (!res.data?.status) {
        toast.error(res.data?.message || 'Failed to fetch salary data');
        return;
      }

      const filtered = res.data.data.filter(u =>
        [3, 4, 5, 6, 7, 8].includes(Number(u.role_id))
      );

      setSalaryData(filtered);
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong while fetching salary data');
    } finally {
      setLoading(false);
    }
  };

  /* ===== DASHBOARD ===== */
  const totalGross = salaryData.reduce((sum, u) => sum + (u.user_salary?.[0]?.monthly_salary || 0), 0);
  const totalBasic = salaryData.reduce((sum, u) => sum + (u.user_salary?.[0]?.basic_salary || 0), 0);
  const totalNet = totalGross - totalBasic;
  const totalPaid = salaryData.filter(u => u.user_salary?.[0]?.salary_status === 'paid').length;
const updateSalaryStatus = async (user, salary, newStatus) => {
  try {
    setPaying(true);

    // 1️ Save salary first
    const res = await API.post("/auth/save-salary", {
      id: salary?.id || null,
      user_id: user.id,
      monthly_salary: salary?.monthly_salary || 0,
      basic_salary: salary?.basic_salary || 0,
      allowances: salary?.allowances || 0,
      bonus: salary?.bonus || 0,
      status: salary?.status || 1,
      salary_status: newStatus,
    });

    if (!res.data?.status) {
      toast.error("Failed to save salary");
      return;
    }

    const savedSalary = res.data.data; //  yahin se salary_id

    // 2️ if PAID  → generate slip
    if (newStatus === "paid") {
      await API.post("/auth/generate-salary-slip", {
        salary_id: savedSalary.id,
        user_id: user.id, // optional, backend salary se hi lega
      });

      toast.success("Salary paid & salary slip sent to email");
    } else {
      toast.success("Salary marked unpaid");
    }

    fetchSalaryData();
  } catch (err) {
    console.error(err);
    toast.error("Failed to update salary");
  } finally {
    setPaying(false);
  }
};


  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-orange-600">Salary Sheet Management</h1>
        <p className="text-gray-600 text-sm">Manage employee salaries, allowances, and deductions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard title="Total Gross" amount={totalGross} colorClass="text-blue-600" icon={<TrendingUp />} />
        <StatCard title="Total Net" amount={totalNet} colorClass="text-green-600" icon={<IndianRupee />} />
        <StatCard title="Total Deductions" amount={totalBasic} colorClass="text-red-600" icon={<TrendingDown />} />
        <StatCard title="Paid Employees" amount={totalPaid} colorClass="text-green-600" icon={<SquareCheckBig />} />
      </div>

      {/* Table */}
      {loading ? (
        <p className="text-center text-gray-500">Loading salary records...</p>
      ) : salaryData.length === 0 ? (
        <p className="text-center text-gray-500">No salary records found</p>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Employee</th>
                <th className="p-3">Email</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Role</th>
                <th className="p-3">Gross</th>
                <th className="p-3">Basic</th>
                <th className="p-3">Allowances</th>
                <th className="p-3">Bonus</th>
                <th className="p-3">Salary Status</th>
              </tr>
            </thead>
            <tbody>
              {salaryData.map(user => {
                const salary = user.user_salary?.[0] || {
                  id: null,
                  monthly_salary: 0,
                  basic_salary: 0,
                  allowances: 0,
                  bonus: 0,
                  status: 1,
                  salary_status: 'unpaid',
                };

                return (
                  <tr key={user.id} className="border-t">
                    <td className="p-3 font-medium">{user.fullname}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">{user.contact_number}</td>
                    <td className="p-3">{ROLE_MAP[user.role_id]}</td>
                    <td className="p-3">₹{salary.monthly_salary}</td>
                    <td className="p-3">₹{salary.basic_salary}</td>
                    <td className="p-3">₹{salary.allowances}</td>
                    <td className="p-3">₹{salary.bonus}</td>
                    <td className="p-3">
                      
                    <select
                      value={salary.salary_status}
                      disabled={salary.salary_status === "paid"} //  already paid → lock
                      onChange={(e) => {
                        if (e.target.value === "paid") {
                          setConfirmData({
                            user,
                            salary,
                            prevStatus: salary.salary_status, //  save old
                          });
                        } else {
                          updateSalaryStatus(user, salary, "unpaid");
                        }
                      }}
                      className={`border rounded px-2 py-1 text-xs ${
                        salary.salary_status === "paid"
                          ? "bg-gray-100 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      <option value="paid">Paid</option>
                      <option value="unpaid">Unpaid</option>
                    </select>

                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {confirmData && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-lg w-[420px]">
                <h2 className="text-lg font-bold mb-3">Confirm Salary Payment</h2>

                <p className="text-sm text-gray-600 mb-4">
                  Are you sure you want to generate & send salary slip to
                  <b> {confirmData.user.fullname}</b>?
                </p>

                <div className="flex justify-end gap-3">
                  <button
                    className="px-4 py-2 border rounded"
                    onClick={() => setConfirmData(null)}
                  >
                    Cancel
                  </button>

                  <button
                    className="px-4 py-2 bg-orange-600 text-white rounded"
                    onClick={() => {
                      updateSalaryStatus(
                        confirmData.user,
                        confirmData.salary,
                        "paid"
                      );
                      setConfirmData(null);
                    }}
                  >
                    Yes, Pay & Send
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
};

export default SalarySheet;