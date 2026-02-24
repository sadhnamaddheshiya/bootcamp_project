import React, { useState, useEffect } from "react";
import { CalendarDays } from "lucide-react";
import API from "../../../api";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';

const EODReports = () => {
  const [formData, setFormData] = useState({
    report_date: "",
    summary: ""
  });

  // 🟠 Dummy Data
  const [reports, setReports] = useState([
    {
      report_date: "2025-11-07",
      summary:
        "Visited two colleges in the morning and conducted a session for final-year students. Followed up with 5 potential leads from yesterday.",
      leads: 8,
      followups: 5,
      visits: 2
    }
  ]);
  const [allLeadsData, setAllLeadsData] = useState([]);
  const navigate = useNavigate();
  const sessData = JSON.parse(sessionStorage.userData);

  //console.log('sessData',sessData.college_visits);
  //sessData.college_visits.filter((cv) => new Date(cv.visit_date).setHours(0,0,0,0) === new Date().setHours(0,0,0,0))
  //console.log('sessData1',sessData.college_visits.filter((cv) => new Date(cv.visit_date).setHours(0,0,0,0) === new Date().setHours(0,0,0,0)));

  useEffect(() => {

    async function fetchEodReport() {
      try {
        const leadsData = await API.post("/auth/getLeads", {user_id: sessData.id});
        const eodData = await API.post("/auth/getEodReport", {user_id: sessData.id});
        //console.log('eodData',eodData);
        let allFollowUps = [];
        leadsData.data.data.filter((ald) => ald.followup.length > 0).forEach(ls => {
          ls.followup.forEach(fu => {
            allFollowUps.push(fu);
          });          
        });

        const allEodData = [];
        eodData.data.data.forEach(element => {
          //console.log('element',element);
          const visits = sessData.college_visits.filter((cv) => new Date(cv.visit_date).setHours(0,0,0,0) === new Date(element.report_date).setHours(0,0,0,0)).length;
          //console.log('leadsData',leadsData.data.data)

          leadsData.data.data.filter((ald) => { ald.followup.filter((aldf) =>  new Date(aldf.followup_date).setHours(0,0,0,0) === new Date(element.report_date).setHours(0,0,0,0) ) })

          const leads = leadsData.data.data.filter((ald) => new Date(ald.lead_date).setHours(0,0,0,0) === new Date(element.report_date).setHours(0,0,0,0)).length;

          const followups = allFollowUps.filter((af) => new Date(af.followup_date).setHours(0,0,0,0) === new Date(element.report_date).setHours(0,0,0,0)).length;

          allEodData.push({report_date: element.report_date, summary: element.summary, visits: visits, leads: leads, followups: followups});
        });
        setReports(allEodData);
      } catch {
        toast.error("Failed to fetch EOD Reports.");
      }
    }
    fetchEodReport();
  }, []);

  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setReports([{ ...formData }, ...reports]); // add new report at top
    
    //console.log('formData',formData);
    try {
      const payload = {
        ...formData,
        user_id: sessData.id,
        report_date: formData.report_date ? new Date(formData.report_date).toISOString() : null
      };
      const res = await API.post("/auth/eod-report-entry", payload);
      if(res.data.status) {
        toast.success(res.data.message);
        window.location = "/admin/coordinator/eod-reports";
        //navigate("/admin/coordinator/eod-reports");
      }
    } catch (error) {
      console.log('error in entry', error);
    }

    setShowModal(false);
  };

  return (
    <div className="min-h-screen space-y-6 p-4 md:p-6 lg:p-8 ">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <CalendarDays className="w-6 h-6 text-orange-500" />
          End of Day Reports
        </h1>
        <button
          className="bg-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600"
          onClick={() => setShowModal(true)}
        >
          + Submit EOD Report
        </button>
      </div>

      {/* Reports Display */}
      <div className="space-y-8">
        {reports.map((report, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow-sm border border-orange-100"
          >
            <div className="flex items-center gap-2 text-orange-600 font-semibold text-lg mb-3">
              <CalendarDays className="w-5 h-5" />
              {new Date(report.report_date).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>

            <p className="text-gray-700 mb-4">{report.summary}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-blue-50 p-3 rounded-lg text-center">
                <p className="text-blue-700 font-bold text-xl">{report.leads}</p>
                <p className="text-sm text-gray-600">Leads Handled</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg text-center">
                <p className="text-green-700 font-bold text-xl">
                  {report.followups}
                </p>
                <p className="text-sm text-gray-600">Follow-ups</p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg text-center">
                <p className="text-purple-700 font-bold text-xl">{report.visits}</p>
                <p className="text-sm text-gray-600">College Visits</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Center Modal */}
      {showModal && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
    <div className="bg-white w-[95%] md:w-[750px] max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-orange-100 p-8 animate-fadeIn relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 border-b pb-3">
        <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          📝 Submit End of Day Report
        </h2>
        <button
          onClick={() => setShowModal(false)}
          className="text-gray-400 hover:text-red-500 transition text-2xl font-bold"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Report Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="report_date"
            value={formData.report_date}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none transition"
          />
        </div>

        {/* Summary */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Activities Summary <span className="text-red-500">*</span>
          </label>
          <textarea
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            placeholder="Briefly summarize your day's key activities..."
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 resize-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none transition"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4 pt-4 border-t mt-6">
          <button
            type="button"
            onClick={() => setShowModal(false)}
            className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-orange-500 text-white font-medium hover:bg-orange-600 transition shadow-sm"
          >
            Submit Report
          </button>
        </div>
      </form>
    </div>
  </div>
)}
    </div>
  );
};

export default EODReports;