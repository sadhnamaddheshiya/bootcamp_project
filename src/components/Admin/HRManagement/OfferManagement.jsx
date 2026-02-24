// import React, { useState } from "react";
// import {
//   FileText,
//   CheckCircle2,
//   CircleCheckBig,
//   Plus,
//   Search,
//   X,
//   Pencil,
//   Trash2,
// } from "lucide-react";
// import { PiClockCountdownBold } from "react-icons/pi";
// import API from "../../../api";
// import { useEffect } from "react";

// const OfferManagement = () => {
//   const [search, setSearch] = useState("");


//   // ====== DEMO DATA ADDED HERE ======
//   const [offers, setOffers] = useState([
//     {
//       studentName: "Rahul Verma",
//       companyName: "TechWave Solutions",
//       position: "Software Engineer",
//       offerType: "Full Time",
//       salaryPackage: "6.5 LPA",
//       location: "Bangalore",
//       offerDate: "2024-02-10",
//       joiningDate: "2024-07-01",
//       status: "Accepted",
//       bondPeriod: "2 Years",
//       offerLetter: "https://example.com/offer-letter-rahul",
//       benefits: "Health Insurance, PF, Free Lunch",
//       notes: "Great performance in interview",
//     },
//     {
//       studentName: "Sneha Patel",
//       companyName: "Digital Minds Pvt Ltd",
//       position: "Digital Marketing Intern",
//       offerType: "Internship",
//       salaryPackage: "15,000/month",
//       location: "Remote",
//       offerDate: "2024-01-15",
//       joiningDate: "2024-03-01",
//       status: "Joined",
//       bondPeriod: "No Bond",
//       offerLetter: "https://example.com/offer-letter-sneha",
//       benefits: "Work From Home, Training Certificate",
//       notes: "Completed digital marketing certification",
//     },
//     {
//       studentName: "Aman Sharma",
//       companyName: "DataInsight AI",
//       position: "Data Analyst",
//       offerType: "Full Time",
//       salaryPackage: "5.2 LPA",
//       location: "Hyderabad",
//       offerDate: "2024-03-20",
//       joiningDate: "",
//       status: "Pending",
//       bondPeriod: "",
//       offerLetter: "",
//       benefits: "",
//       notes: "",
//     },
//   ]);

//   const [showModal, setShowModal] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [editIndex, setEditIndex] = useState(null);

//   const emptyForm = {
//     studentName: "",
//     companyName: "",
//     position: "",
//     offerType: "Full Time",
//     salaryPackage: "",
//     location: "",
//     offerDate: "",
//     joiningDate: "",
//     status: "Pending",
//     bondPeriod: "",
//     offerLetter: "",
//     benefits: "",
//     notes: "",
//   };

//   const [formData, setFormData] = useState(emptyForm);

//   // Stats
//   const stats = [
//     {
//       label: "Total Offers",
//       count: offers.length,
//       icon: <FileText className="text-orange-500 w-8 h-8" />,
//     },
//     {
//       label: "Accepted",
//       count: offers.filter((o) => o.status === "Accepted").length,
//       icon: <CheckCircle2 className="text-green-500 w-8 h-8" />,
//     },
//     {
//       label: "Joined",
//       count: offers.filter((o) => o.status === "Joined").length,
//       icon: <CircleCheckBig className="text-purple-500 w-8 h-8" />,
//     },
//     {
//       label: "Pending",
//       count: offers.filter((o) => o.status === "Pending").length,
//       icon: <PiClockCountdownBold className="text-yellow-500 w-8 h-8" />,
//     },
//   ];

//   // Search Filter
//   const filteredOffers = offers.filter(
//     (o) =>
//       o.studentName.toLowerCase().includes(search.toLowerCase()) ||
//       o.companyName.toLowerCase().includes(search.toLowerCase()) ||
//       o.position.toLowerCase().includes(search.toLowerCase())
//   );

//   // Handle Input Change
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Add New Offer
//   const handleAddOffer = () => {
//     setOffers([...offers, formData]);
//     closeModal();
//   };

//   // Edit Offer
//   const handleEdit = (index) => {
//     setIsEdit(true);
//     setEditIndex(index);
//     setFormData(offers[index]);
//     setShowModal(true);
//   };

//   // Update Offer
//   const handleUpdateOffer = () => {
//     const updated = [...offers];
//     updated[editIndex] = formData;
//     setOffers(updated);
//     closeModal();
//   };

//   // Reset + Close Modal
//   const closeModal = () => {
//     setShowModal(false);
//     setIsEdit(false);
//     setEditIndex(null);
//     setFormData(emptyForm);
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Offer Management</h1>
//           <p className="text-gray-500">Track job offers and joining details</p>
//         </div>
//         <button
//           onClick={() => {
//             setIsEdit(false);
//             setShowModal(true);
//           }}
//           className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg shadow cursor-pointer"
//         >
//           <Plus size={18} /> Add Offer
//         </button>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
//         {stats.map((item, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex justify-between items-center"
//           >
//             <div>
//               <p className="text-gray-600 text-sm">{item.label}</p>
//               <p className="text-2xl font-bold text-gray-900">{item.count}</p>
//             </div>
//             {item.icon}
//           </div>
//         ))}
//       </div>

//       {/* Search */}
//       <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-300 mb-8">
//         <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-4 py-3">
//           <Search className="text-gray-400 w-5 h-5" />
//           <input
//             type="text"
//             placeholder="Search by student name, company, or position..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full text-sm focus:outline-none text-gray-700"
//           />
//         </div>
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
//         <table className="min-w-full text-left text-sm text-gray-600">
//           <thead className="bg-gray-50 text-gray-700 font-semibold">
//             <tr>
//               <th className="px-4 py-3">Student</th>
//               <th className="px-4 py-3">Company</th>
//               <th className="px-4 py-3">Position</th>
//               <th className="px-4 py-3">Package</th>
//               <th className="px-4 py-3">Type</th>
//               <th className="px-4 py-3">Offer Date</th>
//               <th className="px-4 py-3">Joining Date</th>
//               <th className="px-4 py-3">Status</th>
//               <th className="px-4 py-3">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredOffers.length === 0 ? (
//               <tr className="border-t border-gray-200 text-center">
//                 <td colSpan="9" className="py-6 text-gray-400">
//                   No offers found
//                 </td>
//               </tr>
//             ) : (
//               filteredOffers.map((offer, index) => (
//                 <tr key={index} className="border-t hover:bg-gray-50">
//                   <td className="px-4 py-3 font-medium text-black">{offer.studentName}</td>
//                   <td className="px-4 py-3">{offer.companyName}</td>
//                   <td className="px-4 py-3">{offer.position}</td>
//                   <td className="px-4 py-3 text-green-600 font-semibold">{offer.salaryPackage}</td>
//                   <td className="px-4 py-3">{offer.offerType}</td>
//                   <td className="px-4 py-3">{offer.offerDate}</td>
//                   <td className="px-4 py-3">{offer.joiningDate || "-"}</td>
//                   <td className="px-4 py-3">
//                     <span
//                       className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                         offer.status === "Joined"
//                           ? "bg-green-100 text-green-700"
//                           : offer.status === "Accepted"
//                           ? "bg-blue-100 text-blue-700"
//                           : offer.status === "Pending"
//                           ? "bg-yellow-100 text-yellow-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {offer.status}
//                     </span>
//                   </td>

//                   <td className="px-4 py-3 flex gap-3">
//                     <button
//                       onClick={() => handleEdit(index)}
//                       className="text-gray-600  cursor-pointer hover:bg-gray-200 p-2 rounded-md"
//                     >
//                       <Pencil size={18} />
//                     </button>

//                     <button
//                       onClick={() =>
//                         setOffers(offers.filter((_, i) => i !== index))
//                       }
//                       className="text-red-500 cursor-pointer hover:bg-gray-200 p-2 rounded-md"
//                     >
//                       <Trash2 size={18} />
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal (Add + Edit) */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
//           <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-6 max-h-[90vh] overflow-y-auto">
//             {/* Modal Header */}
//             <div className="flex justify-between items-center mb-4 pb-3">
//               <h2 className="text-xl font-semibold text-gray-800">
//                 {isEdit ? "Edit Offer" : "Add New Offer"}
//               </h2>
//               <button onClick={closeModal}>
//                 <X className="text-gray-500 hover:text-gray-700 cursor-pointer" />
//               </button>
//             </div>

//             {/* Form */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {/* Student Name */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Student Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="studentName"
//                   value={formData.studentName}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full"
//                 />
//               </div>

//               {/* Company Name */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Company Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="companyName"
//                   value={formData.companyName}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full"
//                 />
//               </div>

//               {/* Position */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Position *
//                 </label>
//                 <input
//                   type="text"
//                   name="position"
//                   value={formData.position}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full"
//                 />
//               </div>

//               {/* Offer Type */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Offer Type
//                 </label>
//                 <select
//                   name="offerType"
//                   value={formData.offerType}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full cursor-pointer"
//                 >
//                   <option>Full Time</option>
//                   <option>Internship</option>
//                   <option>Contract</option>
//                   <option>Part Time</option>
//                 </select>
//               </div>

//               {/* Salary Package */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Salary Package
//                 </label>
//                 <input
//                   type="text"
//                   name="salaryPackage"
//                   value={formData.salaryPackage}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full"
//                 />
//               </div>

//               {/* Location */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Location
//                 </label>
//                 <input
//                   type="text"
//                   name="location"
//                   value={formData.location}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full"
//                 />
//               </div>

//               {/* Offer Date */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Offer Date *
//                 </label>
//                 <input
//                   type="date"
//                   name="offerDate"
//                   value={formData.offerDate}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full"
//                 />
//               </div>

//               {/* Joining Date */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Joining Date
//                 </label>
//                 <input
//                   type="date"
//                   name="joiningDate"
//                   value={formData.joiningDate}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full"
//                 />
//               </div>

//               {/* Status */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Status
//                 </label>
//                 <select
//                   name="status"
//                   value={formData.status}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full cursor-pointer"
//                 >
//                   <option>Pending</option>
//                   <option>Accepted</option>
//                   <option>Rejected</option>
//                   <option>Joined</option>
//                 </select>
//               </div>

//               {/* Bond Period */}
//               <div>
//                 <label className="block text-sm font-medium text-black mb-1">
//                   Bond Period
//                 </label>
//                 <input
//                   type="text"
//                   name="bondPeriod"
//                   value={formData.bondPeriod}
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg p-2 w-full"
//                 />
//               </div>
//             </div>

//             {/* Offer Letter */}
//             <div className="mt-4">
//               <label className="block text-sm font-medium text-black mb-1">
//                 Offer Letter Link
//               </label>
//               <input
//                 type="url"
//                 name="offerLetter"
//                 value={formData.offerLetter}
//                 onChange={handleChange}
//                 className="border border-gray-300 rounded-lg p-2 w-full"
//               />
//             </div>

//             {/* Benefits */}
//             <div className="mt-4">
//               <label className="block text-sm font-medium text-black mb-1">
//                 Benefits
//               </label>
//               <textarea
//                 name="benefits"
//                 value={formData.benefits}
//                 onChange={handleChange}
//                 className="border border-gray-300 rounded-lg p-2 w-full"
//               ></textarea>
//             </div>

//             {/* Notes */}
//             <div className="mt-4">
//               <label className="block text-sm font-medium text-black mb-1">
//                 Notes
//               </label>
//               <textarea
//                 name="notes"
//                 value={formData.notes}
//                 onChange={handleChange}
//                 className="border border-gray-300 rounded-lg p-2 w-full"
//               ></textarea>
//             </div>

//             {/* Buttons */}
//             <div className="flex justify-end mt-6 gap-3">
//               <button
//                 onClick={closeModal}
//                 className="border border-gray-300 text-sm px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer"
//               >
//                 Cancel
//               </button>

//               {isEdit ? (
//                 <button
//                   onClick={handleUpdateOffer}
//                   className="bg-orange-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-orange-700 cursor-pointer"
//                 >
//                   Update Offer
//                 </button>
//               ) : (
//                 <button
//                   onClick={handleAddOffer}
//                   className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 "
//                 >
//                   Add Offer
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default OfferManagement;



import React, { useState, useEffect } from "react";
import {
  FileText,
  CheckCircle2,
  CircleCheckBig,
  Plus,
  Search,
  X,
  Pencil,
  Trash2,
} from "lucide-react";
import { Eye } from "lucide-react";

import { PiClockCountdownBold } from "react-icons/pi";
import API from "../../../api";

const OfferManagement = () => {
  const [search, setSearch] = useState("");
  const [viewOffer, setViewOffer] = useState(null);

  //  DEMO DATA REMOVED
  const [offers, setOffers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const emptyForm = {
    studentName: "",
    companyName: "",
    position: "",
    offerType: "Full Time",
    salaryPackage: "",
    location: "",
    offerDate: "",
    joiningDate: "",
    status: "Pending",
    bondPeriod: "",
    offerLetter: "",
    benefits: "",
    notes: "",
  };
  const [formData, setFormData] = useState(emptyForm);
  /* ================= FETCH OFFERS ================= */
// const [offers, setOffers] = useState([]);
const fetchOffers = async () => {
  try {
    const res = await API.get("/hr/placement-offers");

    if (res.data?.success) {
      const mappedData = res.data.data.map((o) => ({
        id: o.id,
        studentName: o.student_name,
        companyName: o.company_name,
        position: o.position,
        offerType: o.offer_type,
        salaryPackage: o.salary_package,
        location: o.location,
        offerDate: o.offer_date,
        joiningDate: o.joining_data,
        status: o.status,
        bondPeriod: o.bond_period,
        offerLetter: o.offer_letter,
        benefits: o.benefits,
        notes: o.notes,
      }));

      setOffers(mappedData);
    }
  } catch (error) {
    console.error("FETCH OFFERS ERROR:", error);
  }
};
useEffect(() => {
  fetchOffers();
}, []);
  /* ================= STATS ================= */
  const stats = [
    {
      label: "Total Offers",
      count: offers.length,
      icon: <FileText className="text-orange-500 w-8 h-8" />,
    },
    {
      label: "Accepted",
      count: offers.filter((o) => o.status === "Accepted").length,
      icon: <CheckCircle2 className="text-green-500 w-8 h-8" />,
    },
    {
      label: "Joined",
      count: offers.filter((o) => o.status === "Joined").length,
      icon: <CircleCheckBig className="text-purple-500 w-8 h-8" />,
    },
    {
      label: "Pending",
      count: offers.filter((o) => o.status === "Pending").length,
      icon: <PiClockCountdownBold className="text-yellow-500 w-8 h-8" />,
    },
  ];
  /* ================= SEARCH ================= */
  const filteredOffers = offers.filter(
  (o) =>
    o.studentName?.toLowerCase().includes(search.toLowerCase()) ||
    o.companyName?.toLowerCase().includes(search.toLowerCase()) ||
    o.position?.toLowerCase().includes(search.toLowerCase())
);

  /* ================= FORM ================= */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ================= ADD OFFER ================= */
const handleAddOffer = async () => {
  try {
    // ✅ Validation
    if (!formData.salaryPackage || Number(formData.salaryPackage) <= 0) {
      alert("Please enter valid salary package");
      return;
    }

    // ✅ Correct payload
    const payload = {
      student_name: formData.studentName,
      company_name: formData.companyName,
      position: formData.position,
      offer_type: formData.offerType,
      salary_package: Number(formData.salaryPackage), // 👈 convert string to number
      location: formData.location,
      offer_date: formData.offerDate ? new Date(formData.offerDate) : null, // 👈 convert to Date
      joining_data: formData.joiningDate ? new Date(formData.joiningDate) : null, // 👈 convert to Date
      status: formData.status,
      bond_period: formData.bondPeriod,
      offer_letter: formData.offerLetter,
      benefits: formData.benefits,
      notes: formData.notes,
    };

    console.log("SENDING PAYLOAD 👉", payload);

    const res = await API.post("/hr/placement-offers", payload);

    if (res.data?.success) {
      // 👇 Add new offer to state in correct format
      setOffers((prev) => [
        ...prev,
        {
          id: res.data.data.id,
          studentName: res.data.data.student_name,
          companyName: res.data.data.company_name,
          position: res.data.data.position,
          offerType: res.data.data.offer_type,
          salaryPackage: res.data.data.salary_package,
          location: res.data.data.location,
          offerDate: res.data.data.offer_date,
          joiningDate: res.data.data.joining_data,
          status: res.data.data.status,
          bondPeriod: res.data.data.bond_period,
          offerLetter: res.data.data.offer_letter,
          benefits: res.data.data.benefits,
          notes: res.data.data.notes,
        },
      ]);

      closeModal();
    }
  } catch (err) {
    console.error("ADD OFFER ERROR:", err.response?.data || err.message);
  }
};

  /* ================= EDIT OFFER ================= */
  const handleEdit = (index) => {
    setIsEdit(true);
    setEditIndex(index);
    setFormData(offers[index]);
    setShowModal(true);
  };

  /* ================= UPDATE OFFER ================= */
  const handleUpdateOffer = async () => {
  try {
    const offerId = offers[editIndex].id;

    const payload = {
      student_name: formData.studentName,
      company_name: formData.companyName,
      position: formData.position,
      offer_type: formData.offerType,
      salary_package: Number(formData.salaryPackage),
      location: formData.location,
      offer_date: formData.offerDate,
      joining_data: formData.joiningDate,
      status: formData.status,
      bond_period: formData.bondPeriod,
      offer_letter: formData.offerLetter,
      benefits: formData.benefits,
      notes: formData.notes,
    };

    await API.put(`/hr/placement-offers/${offerId}`, payload);

    fetchOffers();
    closeModal();
  } catch (err) {
    console.error("UPDATE OFFER ERROR:", err);
  }
};

  /* ================= DELETE OFFER ================= */
  const handleDeleteOffer = async (id) => {
  if (!window.confirm("Delete this offer?")) return;

  try {
    await API.delete(`/hr/placement-offers/${id}`);
    fetchOffers();
  } catch (err) {
    console.error("DELETE OFFER ERROR:", err);
  }
};

  /* ================= CLOSE MODAL ================= */
  const closeModal = () => {
    setShowModal(false);
    setIsEdit(false);
    setEditIndex(null);
    setFormData(emptyForm);
  };

  /* ================= JSX ================= */
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Offer Management</h1>
          <p className="text-gray-500">Track job offers and joining details</p>
        </div>
        <button
          onClick={() => {
            setIsEdit(false);
            setShowModal(true);
          }}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg shadow cursor-pointer"
        >
          <Plus size={18} /> Add Offer
        </button>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex justify-between items-center"
          >
            <div>
              <p className="text-gray-600 text-sm">{item.label}</p>
              <p className="text-2xl font-bold text-gray-900">{item.count}</p>
            </div>
            {item.icon}
          </div>
        ))}
      </div>
      {/* Search */}
      <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-300 mb-8">
        <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-4 py-3">
          <Search className="text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by student name, company, or position..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-sm focus:outline-none text-gray-700"
          />
        </div>
      </div>
      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
        <table className="min-w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-700 font-semibold">
            <tr>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Position</th>
              <th className="px-4 py-3">Package</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Offer Date</th>
              <th className="px-4 py-3">Joining Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOffers.map((offer, index) => (
              <tr key={offer.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-black">{offer.studentName}</td>
                <td className="px-4 py-3">{offer.companyName}</td>
                <td className="px-4 py-3">{offer.position}</td>
                <td className="px-4 py-3 text-green-600 font-semibold">{offer.salaryPackage}</td>
                <td className="px-4 py-3">{offer.offerType}</td>
                <td className="px-4 py-3">{offer.offerDate}</td>
                <td className="px-4 py-3">{offer.joiningDate || "-"}</td>
                <td className="px-4 py-3">{offer.status}</td>
                <td className="px-4 py-3 flex gap-3">
                  <Pencil
                    size={18}
                    className="cursor-pointer"
                    onClick={() => handleEdit(index)}
                  />
                  <Eye
                  size={18}
                  className="cursor-pointer text-gray-600"
                  onClick={() => setViewOffer(offer)}
                />
                  <Trash2
                    size={18}
                    className="cursor-pointer text-red-500"
                    onClick={() => handleDeleteOffer(offer.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {viewOffer && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-lg">
              <h2 className="text-xl font-bold mb-4">Offer Details</h2>
              <div className="space-y-2 text-sm">
                <p><b>Student:</b> {viewOffer?.studentName || "-"}</p>
                <p><b>Company:</b> {viewOffer?.companyName || "-"}</p>
                <p><b>Position:</b> {viewOffer?.position || "-"}</p>
                <p><b>Offer Type:</b> {viewOffer?.offerType || "-"}</p>
                <p><b>Salary Package:</b> {viewOffer?.salaryPackage || "-"}</p>
                <p><b>Status:</b> {viewOffer?.status || "-"}</p>
                <p><b>Offer Date:</b> {viewOffer?.offerDate || "-"}</p>
                <p><b>Joining Date:</b> {viewOffer?.joiningDate || "-"}</p>
                <p><b>Location:</b> {viewOffer?.location || "-"}</p>
                <p><b>Bond Period:</b> {viewOffer?.bondPeriod || "-"}</p>
                <p><b>Offer Letter:</b> {viewOffer?.offerLetter || "-"}</p>
                <p><b>Benefits:</b> {viewOffer?.benefits || "-"}</p>
                <p><b>Notes:</b> {viewOffer?.notes || "-"}</p>
              </div>

              <div className="text-right mt-5">
                <button
                  onClick={() => setViewOffer(null)}
                  className="px-4 py-2 bg-gray-200 rounded"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
       {/* Modal (Add + Edit) */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-6 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-4 pb-3">
              <h2 className="text-xl font-semibold text-gray-800">
                {isEdit ? "Edit Offer" : "Add New Offer"}
              </h2>
              <button onClick={closeModal}>
                <X className="text-gray-500 hover:text-gray-700 cursor-pointer" />
              </button>
            </div>
            {/* Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Student Name */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Student Name *
                </label>
                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full"
                />
              </div>
              {/* Company Name */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Company Name *
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full"
                />
              </div>
              {/* Position */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Position *
                </label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full"
                />
              </div>
              {/* Offer Type */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Offer Type
                </label>
                <select
                  name="offerType"
                  value={formData.offerType}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full cursor-pointer"
                >
                  <option>Full Time</option>
                  <option>Internship</option>
                  <option>Contract</option>
                  <option>Part Time</option>
                </select>
              </div>
              {/* Salary Package */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Salary Package
                </label>
                <input
                  type="number"
                  name="salaryPackage"
                  value={formData.salaryPackage}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full"
                />
              </div>
              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full"
                />
              </div>
              {/* Offer Date */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Offer Date *
                </label>
                <input
                  type="date"
                  name="offerDate"
                  value={formData.offerDate}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full"
                />
              </div>
              {/* Joining Date */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Joining Date
                </label>
                <input
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full"
                />
              </div>
              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full cursor-pointer"
                >
                  <option>Pending</option>
                  <option>Accepted</option>
                  <option>Rejected</option>
                  <option>Joined</option>
                </select>
              </div>
              {/* Bond Period */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Bond Period
                </label>
                <input
                  type="text"
                  name="bondPeriod"
                  value={formData.bondPeriod}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg p-2 w-full"
                />
              </div>
            </div>
            {/* Offer Letter */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-black mb-1">
                Offer Letter Link
              </label>
              <input
                type="url"
                name="offerLetter"
                value={formData.offerLetter}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-2 w-full"
              />
            </div>
            {/* Benefits */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-black mb-1">
                Benefits
              </label>
              <textarea
                name="benefits"
                value={formData.benefits}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-2 w-full"
              ></textarea>
            </div>
            {/* Notes */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-black mb-1">
                Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-2 w-full"
              ></textarea>
            </div>
            {/* Buttons */}
            <div className="flex justify-end mt-6 gap-3">
              <button
                onClick={closeModal}
                className="border border-gray-300 text-sm px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                Cancel
              </button>
              {isEdit ? (
                <button
                  onClick={handleUpdateOffer}
                  className="bg-orange-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-orange-700 cursor-pointer"
                >
                  Update Offer
                </button>
              ) : (
                <button
                  onClick={handleAddOffer}
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 "
                >
                  Add Offer
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfferManagement;

