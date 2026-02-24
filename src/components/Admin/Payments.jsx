import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckSquare } from "react-icons/fi";
import { FaRegClock } from "react-icons/fa6";
import { FiPlus } from "react-icons/fi";
import { GoSearch } from "react-icons/go";
import { IoClose } from "react-icons/io5";
import { FaIndianRupeeSign } from "react-icons/fa6";
import API from "../../api";
import { toast } from "react-toastify";
// --- HELPER FUNCTIONS ---
const maskTransactionId = (id) => {
    if (!id || id.length <= 4) return id;
    return `********${id.slice(-4)}`;
};
// --- SVG ICONS ---
const OverdueIcon = () => <svg className="h-8 w-8 text-orange-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 7.5V13.5" /> <circle cx="12" cy="16.5" r="0.75" fill="currentColor" stroke="none" /><path d="M8.5 3H15.5L20.5 8V15.5L15.5 20.5H8.5L3.5 15.5V8L8.5 3Z" /></svg>;
const FilterIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0012 14.586V21a1 1 0 01-1 1H9a1 1 0 01-1-1v-6.414a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>);
const ChevronDownIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>);

// --- REUSABLE COMPONENTS ---
const Header = ({ onAddPaymentClick }) => (
    <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
            <h1 className="text-3xl font-bold text-gray-800">Payment Management</h1>
            <p className="text-gray-600 mt-1">Track student payments, fees, and financial transactions</p>
        </div>
        <button className="hover:shadow-lg shadow transition transform hover:scale-105 bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg flex items-center " onClick={onAddPaymentClick}>
            <FiPlus className="h-5 w-5 mr-1.5"/>
            Add Payment
        </button>
    </div>
);

const cardVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.97 }
};

const iconVariants = {
    rest: { rotate: 0 },
    hover: { rotate: 15 }
};

const StatCard = ({ title, amount, status, icon, iconBgColor, statusColor }) => (
    <motion.div
        className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative hover:shadow-lg"
        variants={cardVariants}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
        <motion.div
            className={`absolute top-4 right-3 p-3 rounded-full ${iconBgColor}`}
            variants={iconVariants}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
            {icon}
        </motion.div>
        <div>
            <p className="text-gray-500 text-sm font-medium pr-20">{title}</p>
            <p className="text-3xl font-bold text-gray-800 mt-10">{amount}</p>
            <p className={`text-sm font-medium mt-2 ${statusColor}`}>{status}</p>
        </div>
    </motion.div>
);

// MODIFIED: Added onConfirmStatus prop to support the new feature
const PaymentRecordCard = ({ payment, paymentData, onClick, onConfirmStatus, handlePaymentAgainstInvoice }) => {
    const statusStyles = { Completed: "bg-green-100 text-green-800", Pending: "bg-yellow-100 text-yellow-800", Failed: "bg-red-100 text-red-800" };
    const categoryStyles = { tuition: "bg-blue-100 text-blue-800", materials: "bg-purple-100 text-purple-800" };
    //console.log('payment',payment)
    //console.log('paymentpaymentPendingData',payment.paymentPendingData)
    return (
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="grid grid-cols-2 md:grid-cols-12 gap-3 items-center">
                <div className="md:col-span-2">
                    <p className="font-semibold text-gray-800">{payment.student}</p>
                    <p className="text-xs text-gray-500">{`Invoice ${payment.invoice}`} &bull; {payment.course}</p>
                    {/*<p className="text-xs text-gray-500 mt-1 font-mono">{`ID: ${maskTransactionId(payment.transactionId)}`}</p>*/}
                    <span className={`text-xs mt-2 inline-block font-semibold px-2 py-0.5 rounded-full ${categoryStyles[payment.category]}`}>
                        {payment.category}
                    </span>
                </div>

                <div className="md:col-span-2 text-left">
                  <p className="text-xl font-bold text-gray-900">{(payment.paymentPendingData?.payment_amount || 0) - (payment.paymentPendingData?.pending_amount || 0)}</p>
                </div>

                <div className="md:col-span-2 text-left">
                    <p className="text-xl font-bold text-red-600">{payment.paymentPendingData.pending_amount}</p>
                </div>

                
                <div className="md:col-span-2 text-left">
                    <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold px-2 py-1 leading-none rounded-full ${statusStyles[payment.paymentPendingData.pending_amount === 0 ? 'Completed' : 'Pending']}`}>
                            {payment.paymentPendingData.pending_amount === 0 ? 'Completed' : 'Pending'}
                        </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{payment.method}</p>
                </div>
                <div className="md:col-span-2 text-left text-xs text-gray-500">
                    {payment.paidDate && <p>{payment.paidDate}</p>}
                </div>
                {/* View Details and New Confirmation Icon */}
                <div className="md:col-span-2 text-left md:text-right flex items-center justify-end space-x-3">
                    {/* NEW CONFIRMATION ICON - ONLY SHOW IF PENDING */}
                    {payment.status === 'Pending' && (
                         <button 
                            onClick={(e) => { 
                                e.stopPropagation(); // Prevent opening the detail modal when clicking the checkmark
                                onConfirmStatus(payment); // Call the new handler
                            }} 
                            className="text-green-600 hover:text-green-700 p-1.5 rounded-full hover:bg-green-100 transition-colors"
                            title="Mark as Completed"
                        >
                            <FiCheckSquare className="h-5 w-5" />
                        </button>
                    )}
                    {/* END NEW CONFIRMATION ICON */}
                    
                    {/*<button onClick={onClick} className="font-semibold text-indigo-600 text-sm">
                        View Details
                    </button>*/}
                    <button onClick={handlePaymentAgainstInvoice} className="font-semibold text-indigo-600 text-sm cursor-pointer">{payment.paymentPendingData.pending_amount > 0 ? 'View&Pay' : 'View'}</button>
                </div>
            </div>
        </div>
    );
};

// --- NEW COMPONENT: Status Confirmation Modal ---
const ConfirmStatusUpdateModal = ({ payment, onClose, onConfirm }) => {
    return (
        <motion.div
            className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.div
                className="bg-white rounded-2xl shadow-xl w-full max-w-sm"
                initial={{ y: -50, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 50, opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
                <div className="flex flex-col items-center p-6 sm:p-8">
                    <FiCheckSquare className="h-10 w-10 text-orange-500 mb-4" />
                    <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">
                        Confirm Payment Completion
                    </h2>
                    <p className="text-gray-600 text-center mb-6">
                        Are you sure you want to mark the payment for **{payment.student}** (Invoice: {payment.invoice}) as **Completed**?
                    </p>
                    
                    <div className="flex gap-4 w-full">
                        <button 
                            onClick={onClose} 
                            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-lg transition duration-200"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={onConfirm} 
                            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
                        >
                            Confirm Completion
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};
// --- END NEW COMPONENT ---

const AddPaymentForm = ({ onClose, paymentData }) => {
  const statusStyles = {
    Completed: "bg-green-100 text-green-800",
    Pending: "bg-yellow-100 text-yellow-800",
    Failed: "bg-red-100 text-red-800",
  };
  const categoryStyles = {
    tuition: "bg-blue-100 text-blue-800",
    materials: "bg-purple-100 text-purple-800",
  };
  const isEditing = Boolean(paymentData);

  const [formData, setFormData] = useState({
    user_id: "",
    course_id: "",
    amount: 0,
    paid_amount: 0,
    amount_after_discount: 0,
    net_amount: 0,
    discount_type: "perc",
    discount: "",
    payment_method: "",
    invoice_no: "",
    category: "",
    notes: "",
  });

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [courseFee, setCourseFee] = useState(0);
  const [remainingAmount, setRemainingAmount] = useState(0);
 const [existingPaymentMsg, setExistingPaymentMsg] = useState("");
  const [isExistingPayment, setIsExistingPayment] = useState(false);
  
  useEffect(() => {
    async function fetchStudents() {
      try {
        const studentData = await API.post("/auth/users", { role_id: 2 });
        setStudents(studentData.data.data);
      } catch {
        toast.error("Failed to fetch students.");
      }
    }
    async function fetchCourses() {
      try {
        const coursesData = await API.post("/content/courses", {});
        setCourses(coursesData.data.data);
      } catch {
        toast.error("Failed to fetch courses.");
      }
    }

    fetchStudents();
    fetchCourses();
    if (isEditing) {
      setFormData({
        id: paymentData.id,
        user_id: paymentData.user_id,
        course_id: paymentData.course_id,
        amount: paymentData.rawAmount,
        paid_amount: paymentData.paid_amount,
        amount_after_discount: paymentData.amount_after_discount,
        net_amount: paymentData.net_amount,
        discount_type: paymentData.discount_type,
        discount: paymentData.discount,
        payment_method: paymentData.method,
        invoice_no: paymentData.invoice,
        category: paymentData.category,
        notes: paymentData.notes || "",
      });
      const selectedCourse = courses.find(
        (c) => c.id === parseInt(paymentData.course_id)
      );
      if (selectedCourse) {
        const fee = parseFloat(selectedCourse.fee || selectedCourse.price || 0);
        setCourseFee(fee);
        setRemainingAmount(fee - parseFloat(paymentData.amount_after_discount));
      }
    }
  }, [isEditing]);

  // 🔹 Fetch existing payment when both user and course are selected

  const handleCourseSelect = async (e) => {
  const selectedCourseId = e.target.value;
  const selectedCourse = courses.find(
    (c) => c.id === parseInt(selectedCourseId)
  );

  if (selectedCourse) {
    const fee = parseFloat(selectedCourse.fee || selectedCourse.price || 0);
    setCourseFee(fee);
    setRemainingAmount(fee);
    setIsExistingPayment(false);

    // ✅ Update local form first
    const updatedForm = {
      ...formData,
      course_id: selectedCourseId,
      amount_after_discount: fee,
      net_amount: parseFloat(fee)+(parseFloat(fee)*0.18),
      amount: 0,
      paid_amount: 0,
      discount: 0,
      discount_type: "perc",
    };

    setFormData(updatedForm);

    // ✅ Fetch existing payment with latest user_id
    if (updatedForm.user_id) {
      fetchExistingPayment(updatedForm.user_id, selectedCourseId);
    }
  } else {
    setCourseFee(0);
    setRemainingAmount(0);
    setFormData((prev) => ({
      ...prev,
      course_id: "",
      amount: 0,
      paid_amount: 0,
      amount_after_discount: 0,
      net_amount: 0
    }));
  }
};

const fetchExistingPayment = async (userId, courseId) => {
  if (!userId || !courseId) return;

  try {
    const res = await API.post("/payment/getPayments", {
      user_id: parseInt(userId),
      course_id: parseInt(courseId),
    });

    //console.log("Existing payment response:", res.data);

    if (res.data.data && res.data.data.length > 0) {
      const prev = res.data.data[res.data.data.length - 1];

      setFormData((prevForm) => ({
        ...prevForm,
        discount: prev.discount,
        discount_type: prev.discount_type,
        amount_after_discount: prev.amount_after_discount,
        net_amount: parseFloat(prev.amount_after_discount)+(parseFloat(prev.amount_after_discount)*0.18),
        paid_amount: "",
      }));

      setCourseFee(prev.amount);
      const remaining =
        parseFloat(prev.amount_after_discount) -
        parseFloat(prev.paid_amount || 0);
      setRemainingAmount(remaining);
      setIsExistingPayment(true);
      setExistingPaymentMsg(` Remaining  Amount ₹${remaining.toFixed(2)}`);
      //toast.success(`Previous payment found. Remaining ₹${remaining.toFixed(2)}`);
      

    } else {
      setIsExistingPayment(false);
      setExistingPaymentMsg("");

    }
  } catch (error) {
    console.error("Failed to fetch previous payment", error);
  }
};


const handleInvoice = async (user_id, course_id) => {
  try {
      const response = await API.post("/payment/invoice-generate", {
          user_id: user_id, course_id: course_id
      });
      //console.log(response.data)
      if (response.data.status) {
          toast.success("Invoice sent successfully!");
          console.log("Invoice URL:", response.data.invoiceUrl);
      } else {
          toast.error("Invoice generation failed!");
      }
  } catch (err) {
      console.error(err);
      toast.error("Error generating invoice");
  }
};

  
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "user_id") {
     setFormData((prev) => ({ ...prev, user_id: value }));
     if (formData.course_id) {
    fetchExistingPayment(value, formData.course_id);
  }

  if (name === "course_id") {
  setFormData((prev) => ({ ...prev, course_id: value }));
  if (formData.user_id) {
    fetchExistingPayment(formData.user_id, value);
  }
}

}
    // prevent editing discount fields if existing record found
    if (
      isExistingPayment &&
      ["discount", "discount_type", "amount_after_discount"].includes(name)
    ) {
      return;
    }

    if (name === "discount" || name === "discount_type") {
      const discountType =
        name === "discount_type" ? value : formData.discount_type;
      const discountValue =
        name === "discount" ? parseFloat(value || 0) : parseFloat(formData.discount || 0);

      let discountedAmount = courseFee;

      if (discountType === "perc") {
        discountedAmount = courseFee - courseFee * (discountValue / 100);
      } else if (discountType === "amount") {
        discountedAmount = Math.max(courseFee - discountValue, 0);
      }

      setFormData((prev) => ({
        ...prev,
        [name]: value,
        amount_after_discount: discountedAmount.toFixed(2),
        net_amount: (parseFloat(discountedAmount)+(parseFloat(discountedAmount)*0.18)).toFixed(2),
      }));
      setRemainingAmount(discountedAmount);
    }

    // 💰 Paid amount is manual
    else if (name === "paid_amount") {
      const manualPaid = parseFloat(value || 0);
      const remaining =
        courseFee > 0
          ? Math.max(
              parseFloat(formData.amount_after_discount || courseFee) -
                manualPaid,
              0
            )
          : 0;

      setRemainingAmount(remaining);
      setFormData((prev) => ({
        ...prev,
        paid_amount: manualPaid,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 🧾 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const selectedCourse = courses.find(
      (c) => c.id === parseInt(formData.course_id)
    );
    const courseOriginalFee = selectedCourse
      ? parseFloat(selectedCourse.fee || selectedCourse.price || 0)
      : 0;
//console.log('formData',formData)
    let dataToSend = { ...formData };
    dataToSend.user_id = parseInt(dataToSend.user_id);
    dataToSend.course_id = parseInt(dataToSend.course_id);
    dataToSend.amount = courseOriginalFee;
    dataToSend.discount = parseFloat(dataToSend.discount);
    dataToSend.discount_type = dataToSend.discount_type;
    dataToSend.transaction_id = generateRandomCode(15);
    dataToSend.remaining_amount = remainingAmount;
    dataToSend.paid_amount = parseFloat(dataToSend.paid_amount);
    dataToSend.net_amount = parseFloat(dataToSend.net_amount),
    dataToSend.amount_after_discount = parseFloat(dataToSend.amount_after_discount);
    dataToSend.payment_status = 'Completed';
    dataToSend.currency = 'INR';
    dataToSend.payment_date = new Date().toISOString();

    if (
      dataToSend.discount_type === "perc" &&
      (dataToSend.discount < 0 || dataToSend.discount > 100)
    ) {
      toast.error("Discount must be between 0 and 100.");
      return;
    }

    try {
      let response;
      if (isEditing) {
        dataToSend.id = paymentData.id;
        response = await API.post("/payment/update", dataToSend);
      } else {
        response = await API.post("/payment/entry", dataToSend);
      }

      await handleInvoice(dataToSend.user_id, dataToSend.course_id);

      toast.success(response.data.message);
      setTimeout(() => {
        window.location = "/admin/payments";
      }, 1000);
    } catch (error) {
      console.error("Payment submission error:", error);
      toast.error(
        error.response?.data?.message ||
          `Failed to ${isEditing ? "update" : "add"} payment record.`
      );
    }
  };

  function generateRandomCode(length = 13) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      result += chars[randomIndex];
    }
    return result;
  }

  return (
    <motion.div
      className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        initial={{ y: -50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 50, opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="flex justify-between items-center p-5 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-xl font-bold text-gray-800">
            {isEditing ? "Payment Details" : "Add Payment Record"}
          </h2>
          <button onClick={onClose} aria-label="Close">
            <IoClose className="h-6 w-6 text-gray-600 hover:text-gray-900 cursor-pointer" />
          </button>
        </div>

        {!isEditing ? (
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 flex-grow overflow-y-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
              {/* Student */}
              <div>
                <label
                  htmlFor="user_id"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Student <span className="text-red-500">*</span>
                </label>
                <select
                  id="user_id"
                  name="user_id"
                  value={formData.user_id}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm"
                  required
                >
                  <option value="">Select Student</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.fullname} ({s.email})
                    </option>
                  ))}
                </select>
              </div>

              {/* Course */}
              <div>
                <label
                  htmlFor="course_id"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Associated Course
                </label>
                <select
                  id="course_id"
                  name="course_id"
                  value={formData.course_id}
                  onChange={handleCourseSelect}
                  className="block w-full px-3 pr-8 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm"
                >
                  <option value="">Select a Course</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Discount Type */}
              <div>
                <label
                  htmlFor="discount_type"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Discount Type
                </label>
                <select
                  name="discount_type"
                  id="discount_type"
                  value={formData.discount_type}
                  onChange={handleInputChange}
                  className={`block w-full px-3 pr-8 py-2.5 border border-gray-300 rounded-lg shadow-sm ${
                    isExistingPayment ? "bg-gray-100" : "bg-gray-50"
                  }`}
                  disabled={isExistingPayment}
                >
                  <option value="perc">Percentage</option>
                  <option value="amount">Amount</option>
                </select>
              </div>

              {/* Discount */}
              <div>
                <label
                  htmlFor="discount"
                  className="block text-sm font-medium text-gray-700"
                >
                  Discount <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="discount"
                  id="discount"
                  value={formData.discount}
                  onChange={handleInputChange}
                  min="0"
                  placeholder="e.g. 10"
                  className={`mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm ${
                    isExistingPayment ? "bg-gray-100" : "bg-gray-50"
                  }`}
                  readOnly={isExistingPayment}
                />
              </div>

              {/* Amount After Discount */}
              <div>
                <label
                  htmlFor="amount_after_discount"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Amount After Discount <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="amount_after_discount"
                  name="amount_after_discount"
                  value={formData.amount_after_discount}
                  onChange={handleInputChange}
                  placeholder="e.g. 2500"
                  className={`block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm ${
                    isExistingPayment ? "bg-gray-100" : "bg-gray-50"
                  }`}
                  readOnly={isExistingPayment}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="amount_after_discount"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Amount After Discount+GST
                </label>
                <input
                  type="number"
                  id="net_amount"
                  name="net_amount"
                  value={parseFloat(formData.amount_after_discount)+(parseFloat(formData.amount_after_discount)*0.18)}
                  onChange={handleInputChange}
                  placeholder="e.g. 2500"
                  className={`block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm ${
                    isExistingPayment ? "bg-gray-100" : "bg-gray-50"
                  }`}
                  readOnly
                  required
                />
              </div>
           
              {/* Paid Amount */}
              <div>
                <label
                  htmlFor="paid_amount"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Paid Amount <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="paid_amount"
                  name="paid_amount"
                  value={formData.paid_amount}
                  onChange={handleInputChange}
                  placeholder="e.g. 2500"
                  className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="category"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm"
                  required
                >
                  <option value="">Select a Category</option>
                  <option value="tuition">Tuition</option>
                  <option value="materials">Materials</option>
                </select>
              </div>

              {/* Payment Method */}
              <div>
                <label
                  htmlFor="payment_method"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Payment Method <span className="text-red-500">*</span>
                </label>
                <select
                  id="payment_method"
                  name="payment_method"
                  value={formData.payment_method}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm"
                  required
                >
                  <option value="">Select a Method</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Employer Sponsored">Employer Sponsored</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>

              {/* Invoice */}
              <div>
                <label
                  htmlFor="invoice_no"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Invoice Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="invoice_no"
                  name="invoice_no"
                  value={formData.invoice_no}
                  onChange={handleInputChange}
                  placeholder="e.g. INV-2024-001"
                  className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm"
                  required
                />
              </div>

              {/* Notes */}
              <div className="md:col-span-2">
                <label
                  htmlFor="notes"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="3"
                  className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm resize-none"
                  placeholder="Additional comments..."
                ></textarea>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3 border-t pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
              >
                {isEditing ? "Update Payment" : "Add Payment"}
              </button>
            </div>
          </form>
        ) : (
              <div className="p-6 overflow-y-auto">
                            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                <div className="bg-gray-50 p-4 rounded-lg"><p className="text-sm font-medium text-gray-500">Transaction ID</p><p className="mt-1 text-base font-semibold text-gray-900 break-all">{maskTransactionId(paymentData.transactionId)}</p></div>
                                <div className="bg-gray-50 p-4 rounded-lg"><p className="text-sm font-medium text-gray-500">Invoice Number</p><p className="mt-1 text-base font-semibold text-gray-900">{paymentData.invoice}</p></div>
                                <div className="bg-gray-50 p-4 rounded-lg"><p className="text-sm font-medium text-gray-500">Student Name</p><p className="mt-1 text-base font-semibold text-gray-900">{paymentData.student}</p></div>
                                <div className="bg-gray-50 p-4 rounded-lg"><p className="text-sm font-medium text-gray-500">Course</p><p className="mt-1 text-base font-semibold text-gray-900">{paymentData.course}</p></div>
                                <div className="bg-gray-50 p-4 rounded-lg"><p className="text-sm font-medium text-gray-500">Amount</p><p className="mt-1 text-base font-semibold text-gray-900">{paymentData.amount}</p></div>
                                <div className="bg-gray-50 p-4 rounded-lg"><p className="text-sm font-medium text-gray-500">Method</p><p className="mt-1 text-base font-semibold text-gray-900">{paymentData.method}</p></div>
                                   <div className="bg-gray-50 p-4 rounded-lg"><p className="text-sm font-medium text-gray-500">Status</p><span className={`mt-1 inline-block font-semibold px-2 py-1 rounded-full text-xs ${statusStyles[paymentData.status]}`}>{paymentData.status}</span></div> 
                                   <div className="bg-gray-50 p-4 rounded-lg"><p className="text-sm font-medium text-gray-500">Category</p><span className={`mt-1 inline-block font-semibold px-2 py-1 rounded-full text-xs ${categoryStyles[paymentData.category]}`}>{paymentData.category}</span></div> 
                                {paymentData.paidDate && <div className="bg-gray-50 p-4 rounded-lg"><p className="text-sm font-medium text-gray-500">Paid Date</p><p className="mt-1 text-base font-semibold text-gray-900">{paymentData.paidDate}</p></div>}
                            </div>
                        </div>
        
        )}
      </motion.div>
    </motion.div>
  );
};

//Payment against invoice - start
const PaymentAgainstInvoice = ({ onClose, paymentData }) => {
  const [userForPayment, setUserForPayment] = useState({});
  const [formData, setFormData] = useState({
    paid_amount: "",
    payment_method: ""
  });
  //console.log('paymentData',paymentData)

  useEffect(() => {
    const userDetails = async () => {
      try {
        const userDetails = await API.post("/auth/user-detail", {id: paymentData.user_id});
        setUserForPayment(userDetails.data.data); 
      } catch (error) {
        console.error("Failed to fetch user details:", error);
      }
    };
    userDetails();
  }, [paymentData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  const handleInvoice = async (user_id, course_id) => {
  try {
      const response = await API.post("/payment/invoice-generate", {
          user_id: user_id, course_id: course_id
      });
      //console.log(response.data)
      if (response.data.status) {
          toast.success("Invoice sent successfully!");
          console.log("Invoice URL:", response.data.invoiceUrl);
      } else {
          toast.error("Invoice generation failed!");
      }
  } catch (err) {
      console.error(err);
      toast.error("Error generating invoice");
  }
};


  const savePayment = async (e) => {
    e.preventDefault();

    try {
      //console.log('paymentData',paymentData)
      //console.log('formData',formData)

      let payload = {};
      payload.user_id = paymentData.user_id;
      payload.course_id = paymentData.course_id;
      payload.parent_id = paymentData.id;
      payload.paid_amount = parseFloat(formData.paid_amount);
      payload.currency = 'INR';
      payload.payment_method = formData.payment_method;
      payload.payment_date = new Date().toISOString();
      payload.invoice_no = paymentData.invoice;
      payload.payment_status = 'Completed';
      payload.amount = 0;
      payload.discount_type = 'perc';
      payload.discount = 0;
      payload.category = '';
      payload.notes = '';
      payload.coupon_id = null;
      payload.amount_after_discount = 0;
      payload.transaction_id = '';
      payload.net_amount = 0;

      //console.log('payload',payload)
      const response = await API.post("/payment/entry", payload);  
      await handleInvoice(payload.user_id, payload.course_id);
      toast.success(response.data.message);
      setTimeout(() => {
        window.location = "/admin/payments";
      }, 1000);
    } catch (error) {
      console.error("Payment submission error:", error);
      toast.error("Payment Error");
    }
  };

  let paymentHistory = [];
  if(userForPayment.payments) {
    paymentHistory = userForPayment.payments.filter(p => p.payment_status === 'Completed');
  }
  //console.log('userForPayment',paymentHistory);
  return (
    <motion.div
      className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        initial={{ y: -50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 50, opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <button onClick={onClose} aria-label="Close">
            <IoClose className="h-6 w-6 text-gray-600 hover:text-gray-900 cursor-pointer items-right" />
          </button>
        <div className="flex justify-between items-center p-5 border-b border-gray-200 flex-shrink-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-6">
            <div className='text-sm font-medium text-gray-700 mb-1.5'><label className="font-bold block">Payment against Invoice No:</label>{userForPayment.payments && userForPayment.payments[0].invoice_no}</div>
            <div className='text-sm font-medium text-gray-700 mb-1.5'><label className="font-bold block">Total Amount:</label>Rs. {userForPayment.payments && userForPayment.payments[0].net_amount}</div>
            <div className='text-sm font-medium text-red-600 mb-1.5'><label className="font-bold block">Pending Amount:</label>Rs. {userForPayment.payment_pending && userForPayment.payment_pending[0].pending_amount}</div>
            <div className='text-sm font-medium text-gray-700 mb-1.5'><label className="font-bold block">Student Name:</label>{userForPayment.fullname}</div>
            <div className='text-sm font-medium text-gray-700 mb-1.5'><label className="font-bold block">Course:</label>{userForPayment.courses && userForPayment.courses.title}</div>

            <div className='text-sm font-medium text-gray-700 mb-1.5'><label className="font-bold block">Payment History:</label>
              <table className='w-50 border-1 border-gray-500 items-center'>
                <thead>
                  <tr>
                    <td className='font-bold'>Date</td>
                    <td className='font-bold'>Amount</td>
                  </tr>
                </thead>
                <tbody>
                    {paymentHistory.map(ph => 
                    <tr key={ph.id}>
                      <td>
                      {new Date(ph.payment_date).toLocaleDateString('en-US', {year: 'numeric', month: 'short', day: '2-digit'})}</td>
                      <td>Rs. {ph.paid_amount}</td>
                    </tr>
                    )}
                </tbody>
              </table>
            </div>
          </div>

          
        </div>

        
          {userForPayment.payment_pending && userForPayment.payment_pending[0].pending_amount > 0 && 
          <form
            className="p-6 sm:p-8 flex-grow overflow-y-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
              {/* Paid Amount */}
              <div>
                <label
                  htmlFor="paid_amount"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Pay Pending Amount <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="paid_amount"
                  name="paid_amount"
                  value={formData.paid_amount}
                  onChange={handleInputChange}
                  placeholder="e.g. 2500"
                  className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm"
                  required
                />
              </div>

              {/* Payment Method */}
              <div>
                <label
                  htmlFor="payment_method"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Payment Method <span className="text-red-500">*</span>
                </label>
                <select
                  id="payment_method"
                  name="payment_method"
                  value={formData.payment_method}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg shadow-sm"
                  required
                >
                  <option value="">Select a Method</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Employer Sponsored">Employer Sponsored</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3 border-t pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                Cancel
              </button>
              <button
                type="submit" onClick={savePayment}
                className="px-5 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
              >
                Add Payment
              </button>
            </div>
          </form>
          }
      </motion.div>
    </motion.div>
  );
};
//Payment against invoice - end



const PaymentDashboard = () => {
    const [paymentAgainstInvoiceModal, setPaymentAgainstInvoiceModal] = useState(false);
    const [showAddPaymentModal, setShowAddPaymentModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [editingPayment, setEditingPayment] = useState(null);
    const [filterBy, setFilterBy] = useState("transactionId");
    const [showFilterDropdown, setShowFilterDropdown] = useState(false);
    const filterDisplayNames = { student: "Student", invoice: "Invoice Number", transactionId: "Transaction ID" };
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [thisMonthCollection, setThisMonthCollection] = useState(0);
    const [thisWeekCollection, setThisWeekCollection] = useState(0);
    const [thisDayCollection, setThisDayCollection] = useState(0);
    const [thisMonthRevenue, setThisMonthRevenue] = useState(0);
    const [allPayments, setAllPayments] = useState([]);
    
    // 👇 NEW STATES FOR STATUS CONFIRMATION
    const [showConfirmStatusModal, setShowConfirmStatusModal] = useState(false);
    const [paymentToConfirm, setPaymentToConfirm] = useState(null); 
    // 👆 END NEW STATES
    
    useEffect(()=> {
        async function fetchPayments() {
            try {
                const paymentsData = await API.post("/payment/getPayments", {});
                //console.log('paymentsData',paymentsData);
                const current_date = new Date();
                const current_month = current_date.getMonth();
                const current_day = current_date.getDay();
                let totalAmount = 0, thisMonthAmount = 0, thisWeekAmount = 0, thisDayAmount = 0;
                
                let payData = [];
                for (let i = 0; i < paymentsData.data.data.length; i++) {
                    const element = paymentsData.data.data[i];
                    const element1 = paymentsData.data.paymentPendingData[i];
                    const pdate = new Date(element.created_at);
                    const options = {
                        year: 'numeric',
                        month: 'short',
                        day: '2-digit'
                    };
                    const paidDate = pdate.toLocaleDateString('en-US', options);
                    // Ensure amount is formatted for display here or in the component if it needs currency formatting
                    const formattedAmount = '₹ ' + (element.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
                    payData.push({ 
                        id: element.id, 
                        user_id: element.user_id, // Added user_id for form
                        course_id: element.course_id, // Added course_id for form
                        student: element.users.fullname, 
                        invoice: element.invoice_no, 
                        amount_after_discount:element.amount_after_discount,
                        paid_amount:element.paid_amount,
                        course: element.courses.title, 
                        amount: formattedAmount, // Store formatted amount for display
                        rawAmount: element.amount, // Store raw amount for calculation/modal default
                        status: element.payment_status, 
                        method: element.payment_method, 
                        dueDate: "", 
                        paidDate: paidDate, 
                        category: element.category, 
                        transactionId: element.transaction_id,
                        // Add discount fields from backend if available, important for editing
                        discount: element.discount, 
                        discount_type: element.discount_type,
                        paymentPendingData: element1
                    });
                    const created_date = new Date(element.created_at);
                    if (created_date.getMonth() === current_month) {
                        thisMonthAmount += Number(element.amount || 0);
                        if (created_date.getDay() === current_day) {
                            thisDayAmount += Number(element.amount || 0);
                        }
                    }
                    if(isDateInCurrentISOWeek(created_date)) {
                        thisWeekAmount += Number(element.amount || 0);
                    }
                    
                    totalAmount += Number(element.amount || 0);
                }
                setAllPayments(payData);
                
                setTotalRevenue(totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 }));
                setThisMonthCollection(thisMonthAmount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 }));
                setThisWeekCollection(thisWeekAmount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 }));
                setThisDayCollection(thisDayAmount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 }));
                const pct = totalAmount > 0 ? ((thisMonthAmount / totalAmount) * 100).toFixed(2) : 0;
                setThisMonthRevenue(pct);
            } catch (err) {
                console.error("fetchPayments err:", err);
                toast.error("Failed to fetch payment records.");
            }
        };
        fetchPayments();
    }, [])
    function getISOWeekNumber(d) {
        // Copy date so don't modify original
        d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
        // Set to nearest Thursday: current date + 4 - current day number
        // Make Sunday's day number 7
        d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
        // Get first day of year
        var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        // Calculate full weeks to nearest Thursday
        var weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
        return weekNo;
    }
    function isDateInCurrentISOWeek(date) {
        const today = new Date();
        const currentWeekNumber = getISOWeekNumber(today);
        const targetWeekNumber = getISOWeekNumber(date);
        return currentWeekNumber === targetWeekNumber && 
            today.getFullYear() === date.getFullYear(); // Ensure same year
    }
    //console.log('allPayments', allPayments);
    const completed_payment = allPayments.filter(p => p.status === 'Completed').length;
    const stats = [
        { title: "Total Revenue", amount: "₹ "+totalRevenue, status: "+"+thisMonthRevenue+"% this month", icon: <FaIndianRupeeSign className="h-6 w-6 text-green-100"/>, iconBgColor: "bg-green-600", statusColor: "text-green-600" },
        { title: "This Month Collection", amount: "₹ "+thisMonthCollection, status: "", icon: <FaRegClock className="text-blue-100 h-7 w-7"/>, iconBgColor: "bg-blue-600", statusColor: "text-blue-600" },
        { title: "This Week Collection", amount: "₹ "+thisWeekCollection, status: "", icon: <OverdueIcon />, iconBgColor: "bg-orange-600", statusColor: "text-orange-600" },
        { title: "This Day Collection", amount: "₹ "+thisDayCollection, status: "", icon: <FiCheckSquare className="text-purple-100 h-7 w-7" />, iconBgColor: "bg-purple-600", statusColor: "text-purple-600" },
    ];

    const Payments = useMemo(() => {
        if (!searchTerm) return allPayments;
        return allPayments.filter(p => (p[filterBy]?.toLowerCase() || '').includes(searchTerm.toLowerCase()));
    }, [searchTerm, filterBy, allPayments]);
    
    //console.log('Payments',Payments);
    // HANDLERS
    const handleAddPayment = () => { setEditingPayment(null); setShowAddPaymentModal(true); };
    const handleEditPayment = (payment) => { setEditingPayment(payment); setShowAddPaymentModal(true); };
    const handleCloseModal = () => { setShowAddPaymentModal(false); setEditingPayment(null); };
    const handlePaymentAgainstInvoice = (payment) => { setEditingPayment(payment); setPaymentAgainstInvoiceModal(true); };
    const handleClosePaymentAgainstInvoiceModal = () => { setEditingPayment(null); setPaymentAgainstInvoiceModal(false);};

    // 👇 NEW HANDLERS FOR STATUS CONFIRMATION
    const handleOpenConfirmStatus = (payment) => {
        setPaymentToConfirm(payment);
        setShowConfirmStatusModal(true);
    };

    const handleCloseConfirmStatus = () => {
        setShowConfirmStatusModal(false);
        setPaymentToConfirm(null);
    };
    
    const handleConfirmStatusUpdate = async () => {
        if (!paymentToConfirm) return;

        try {
            const updateData = { 
                id: paymentToConfirm.id, 
                payment_status: "Completed" // Hardcoding the status update
            };
            
            const response = await API.post("/payment/update", updateData);

            if (response.data.status) {
                toast.success(`Payment for ${paymentToConfirm.student} marked as Completed!`);
                
                // Update the local state to reflect the change immediately
                setAllPayments(prevPayments => prevPayments.map(p => 
                    p.id === paymentToConfirm.id ? { ...p, status: "Completed" } : p
                ));
            } else {
                toast.error(response.data.message || "Failed to update status.");
            }
        } catch (error) {
            console.error("Status update error:", error);
            toast.error("An error occurred during status update.");
        } finally {
            handleCloseConfirmStatus(); // Close modal regardless of success/fail
        }
    };
    // 👆 END NEW HANDLERS

    return (
        <div className="bg-slate-50 min-h-screen p-4 sm:p-6 lg:p-8">
            <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.6, -0.05, 0.01, 0.99] }} >
                <Header onAddPaymentClick={handleAddPayment} />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => <StatCard key={index} {...stat} />)}
                </div>
                <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                        <h2 className="text-xl font-bold text-gray-800">Payment Records</h2>
                        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
                            <div className="relative flex-grow">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><GoSearch className="h-5 w-5 text-gray-400"  /></div>
                                <input
                                    type="text"
                                    placeholder={`Search by ${filterDisplayNames[filterBy]}...`}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-20 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"  />
                            </div>
                            <div className="relative">
                                <button onClick={() => setShowFilterDropdown(!showFilterDropdown)} className="bg-white border border-gray-300 rounded-lg px-4 py-2.5 shadow-sm text-gray-700 hover:bg-gray-100 transition-colors flex items-center w-50 justify-between">
                                    <FilterIcon />
                                    <span className="mr-2 text-sm font-medium">{filterDisplayNames[filterBy]}</span>
                                    <ChevronDownIcon />
                                </button>
                                <AnimatePresence>
                                    {showFilterDropdown && (
                                        <motion.div
                                            className="absolute top-12 left-0 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-10 w-48"
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            transition={{ duration: 0.2 }} >
                                            <p className="text-xs font-semibold text-gray-500 mb-1 px-2">Filter By</p>
                                            <div className="space-y-1">
                                                <button onClick={() => { setFilterBy("student"); setShowFilterDropdown(false); }} className="w-full text-left text-sm text-gray-700 hover:bg-gray-100 rounded px-2 py-1.5">Student</button>
                                                <button onClick={() => { setFilterBy("invoice"); setShowFilterDropdown(false); }} className="w-full text-left text-sm text-gray-700 hover:bg-gray-100 rounded px-2 py-1.5">Invoice Number</button>
                                                <button onClick={() => { setFilterBy("transactionId"); setShowFilterDropdown(false); }} className="w-full text-left text-sm text-gray-700 hover:bg-gray-100 rounded px-2 py-1.5">Transaction ID</button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">


                        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
                          <div className="grid grid-cols-2 md:grid-cols-12 gap-3 items-center">
                              <div className="md:col-span-2">
                                  <p className="font-semibold text-gray-800">Student Details</p>
                              </div>

                              <div className="md:col-span-2 text-left">
                                  <p className="font-semibold text-gray-800">Paid Amount</p>
                              </div>
                              <div className="md:col-span-2 text-left">
                                  <p className="font-semibold text-gray-800">Pending Amount</p>
                              </div>

                              <div className="md:col-span-2 text-left">
                                  <p className="font-semibold text-gray-800">Payment Method</p>
                              </div>
                              <div className="md:col-span-2 text-left">
                                  <p className="font-semibold text-gray-800">Payment Date</p>
                              </div>
                              
                              <div className="md:col-span-2 text-left md:text-right flex items-center justify-end space-x-3 font-semibold text-gray-800">Action
                              </div>
                          </div>
                        </div>




                        <AnimatePresence>
                            {Payments.length > 0 ? (
                                Payments.map((payment) => (
                                    <motion.div
                                        key={payment.id}
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }} >
                                        {/* MODIFIED: Passing the new handler to the card */}
                                        <PaymentRecordCard 
                                            payment={payment} 
                                            onClick={() => handleEditPayment(payment)} 
                                            onConfirmStatus={handleOpenConfirmStatus} // NEW PROP
                                            handlePaymentAgainstInvoice={()=>handlePaymentAgainstInvoice(payment)}
                                        />
                                    </motion.div>
                                ))
                            ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-center py-10 bg-white rounded-xl border border-gray-200 shadow-sm"  >
                                        <p className="text-gray-500">No matching records found.</p>
                                    </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.div>
             <AnimatePresence>
                 {/* Existing Add/Edit Modal */}
                {showAddPaymentModal && <AddPaymentForm onClose={handleCloseModal} paymentData={editingPayment} />}
                
                {/* 👇 NEW CONFIRMATION MODAL */}
                {showConfirmStatusModal && paymentToConfirm && (
                    <ConfirmStatusUpdateModal 
                        payment={paymentToConfirm} 
                        onClose={handleCloseConfirmStatus} 
                        onConfirm={handleConfirmStatusUpdate} 
                    />
                )}
                {/* 👆 END NEW CONFIRMATION MODAL */}

                {paymentAgainstInvoiceModal && <PaymentAgainstInvoice onClose={handleClosePaymentAgainstInvoiceModal} paymentData={editingPayment} />}
            </AnimatePresence>
        </div>
    );
};
export default PaymentDashboard;