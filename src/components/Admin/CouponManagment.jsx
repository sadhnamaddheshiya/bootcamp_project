
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { RiCoupon2Line } from "react-icons/ri";
import { FiUserCheck } from "react-icons/fi";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import { FaRegCalendarTimes } from "react-icons/fa";
import { toast } from "react-toastify";
import API from "../../api";
import { motion, AnimatePresence } from "framer-motion";

// --- ICONS (Unchanged) ---
const PlusIcon = ({ className = "h-5 w-5" }) => ( <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>);
const XIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <line x1="18" y1="6" x2="6" y2="18" /> <line x1="6" y1="6" x2="18" y2="18" /> </svg>);
const PencilIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}> <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /> </svg>);
const TrashIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}> <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /> </svg>);
const FilterIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0012 14.586V21a1 1 0 01-1 1H9a1 1 0 01-1-1v-6.414a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>);
const SearchIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);
const ChevronDownIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>);
const CheckIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>);

// --- Utility ---
const formatDate = (dateString) => {
  if (!dateString) return '';
  const options = { month: 'short', day: 'numeric', year: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

// --- StatsCard ---
const StatsIcon = ({ children, bgColorClass }) => (
  <motion.div
    whileHover={{ rotate: 10 }}
    className={`p-1 rounded-full ${bgColorClass} text-white`}>
    {children}
  </motion.div>
);

const StatsCard = ({ title, count, icon, bgColorClass }) => {
    const colors = { orange: 'bg-orange-500 text-white', blue: 'bg-blue-500 text-white', purple: 'bg-purple-500 text-white', red: 'bg-red-500 text-white' };
    return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white shadow-sm rounded-xl p-4 sm:p-5 flex items-start justify-between border border-gray-100"
    >
      <div className="flex flex-col">
        <p className="text-gray-500 text-xs sm:text-sm mb-1">{title}</p>
        <p className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1">{count}</p>
      </div>
      <div className={`p-2 sm:p-3 rounded-full ${colors[bgColorClass]}`}>
         {React.cloneElement(icon, { className: "w-5 h-5 sm:w-6 sm:h-6" })}
      </div>
    </motion.div>
)};

// --- Coupon Modal ---
const CouponModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({ id: '', coupon_code: '', discount_type: 'perc', discount: '', max_usage: '', expiry_date: '', status: 1 });
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({ 
        id: initialData.id, 
        coupon_code: initialData.coupon_code || '', 
        discount_type: initialData.discount_type || 'perc',
        discount: initialData.discount, 
        max_usage: initialData.max_usage, 
        expiry_date: initialData.expiry_date ? initialData.expiry_date.split('T')[0] : '', 
        status: initialData.status 
      });
    } else {
      setFormData({ id: '', coupon_code: '', discount_type: 'perc', discount: '', max_usage: '', expiry_date: '', status: 1 });
    }
    setError('');
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError('');
    setFormData((prev) => ({ 
      ...prev, 
      [name]: name === 'discount' || name === 'max_usage' ? (value ? parseInt(value, 10) : '') : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.coupon_code || !formData.discount_type || !formData.discount || !formData.expiry_date) {
      setError('Please fill in all required fields.');
      return;
    }
    if (formData.discount_type === 'perc' && (formData.discount <= 0 || formData.discount > 100)) {
      setError('For Percentage discounts, the value must be between 1 and 100.');
      return;
    }
    const payload = { ...formData, status: parseInt(formData.status) };
    payload.expiry_date = payload.expiry_date ? new Date(payload.expiry_date).toISOString() : null;
    
    try {
      let response = payload.id ? await API.post("/payment/coupon-update", payload) : await API.post("/payment/coupon-entry", payload);
      if (response.data.status) {
        toast.success(response.data.message);
        onSave(response.data.data);
        onClose();
      } else {
        toast.error(response.data.message || "Operation failed.");
      }
    } catch (err) {
      toast.error("An error occurred while saving coupon.");
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-y-auto max-h-[90vh]"
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white px-6 py-4 border-b flex justify-between items-center z-10">
          <h2 className="text-xl font-bold text-gray-900">{initialData ? 'Edit Coupon' : 'Create Coupon'}</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><XIcon className="w-6 h-6 text-gray-400" /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">{error}</div>}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Coupon Code *</label>
              <input type="text" name="coupon_code" value={formData.coupon_code} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="WELCOME20" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Discount Type</label>
              <select name="discount_type" value={formData.discount_type} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg outline-none">
                <option value="perc">Percentage</option>
                <option value="amount">Amount</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Value *</label>
              <input type="number" name="discount" value={formData.discount} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Usage</label>
              <input type="number" name="max_usage" value={formData.max_usage} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date *</label>
              <input type="date" name="expiry_date" value={formData.expiry_date} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg outline-none" required />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg outline-none">
                <option value="1">Publish</option>
                <option value="0">Inactive</option>
                <option value="3">Referral</option>
              </select>
            </div>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={onClose} className="w-full sm:w-1/2 px-6 py-2.5 border rounded-lg text-gray-600 font-medium hover:bg-gray-50">Cancel</button>
            <button type="submit" className="w-full sm:w-1/2 px-6 py-2.5 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 shadow-lg shadow-orange-200">
              {initialData ? 'Save Changes' : 'Create Coupon'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

// --- Status Filter ---
const StatusFilter = ({ filter, setFilter }) => {
  const [isOpen, setIsOpen] = useState(false);
  const options = ['All Status', 'Published', 'Inactive', 'Referral', 'Expired', 'Redeemed'];
  return (
    <div className="relative w-full md:w-48">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-between w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
        <span className="flex items-center"><FilterIcon /> {filter}</span>
        <ChevronDownIcon className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute z-30 mt-2 w-full bg-white rounded-lg shadow-xl border overflow-hidden">
            {options.map(opt => (
              <div key={opt} className="px-4 py-2 text-sm cursor-pointer hover:bg-orange-50 hover:text-orange-600" onClick={() => { setFilter(opt); setIsOpen(false); }}>{opt}</div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main Component ---
export default function CouponManagement() {
  const [coupons, setCoupons] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const now = useMemo(() => new Date(), []);

  useEffect(() => {
    const fetchCoupons = async () => {
      const res = await API.post("/payment/getCoupons", {all: true});
      setCoupons(res.data.data || []);
    };
    fetchCoupons();
  }, []);

  const getDynamicStatus = useCallback((coupon) => {
    const isExpired = new Date(coupon.expiry_date) <= now;
    const isFullyRedeemed = coupon.max_usage && (coupon.redeemed >= coupon.max_usage);
    if (isExpired) return 'Expired';
    if (isFullyRedeemed) return 'Redeemed';
    switch (parseInt(coupon.status)) {
      case 0: return 'Inactive';
      case 1: return 'Published';
      case 2: return 'Deleted';
      case 3: return 'Referral';
      default: return 'Unknown';
    }
  }, [now]);

  const stats = useMemo(() => {
    let redeemed = 0, published = 0, expired = 0;
    coupons.forEach(c => {
      redeemed += (c.redeemed || 0);
      const ds = getDynamicStatus(c);
      if (ds === 'Published') published++;
      if (ds === 'Expired') expired++;
    });
    return { total: coupons.length, published, redeemed, expired };
  }, [coupons, getDynamicStatus]);

  const filteredCoupons = useMemo(() => {
    return coupons.filter(c => {
      const matchesSearch = c.coupon_code.toLowerCase().includes(searchTerm.toLowerCase());
      const ds = getDynamicStatus(c);
      return matchesSearch && (statusFilter === 'All Status' || ds === statusFilter);
    });
  }, [coupons, searchTerm, statusFilter, getDynamicStatus]);

  const handleDeleteCoupon = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    const res = await API.post("/payment/coupon-update", { id, status: 2 });
    if (res.data.status) {
      setCoupons(prev => prev.filter(c => c.id !== id));
      toast.success("Deleted");
    }
  };

  const StatusPill = ({ status }) => {
    const styles = {
      Published: 'bg-green-100 text-green-700',
      Expired: 'bg-red-100 text-red-700',
      Inactive: 'bg-gray-100 text-gray-700',
      Redeemed: 'bg-blue-100 text-blue-700',
      Referral: 'bg-yellow-100 text-yellow-700'
    };
    return <span className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold uppercase ${styles[status] || styles.Inactive}`}>{status}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header - Stack on mobile */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Coupon Management</h1>
            <p className="text-gray-500 text-sm">Create and manage student discount coupons.</p>
          </div>
          <button onClick={() => { setEditingCoupon(null); setIsModalOpen(true); }} className="w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg flex items-center justify-center gap-2 font-semibold transition shadow-lg shadow-orange-100">
            <PlusIcon /> Create Coupon
          </button>
        </div>

        {/* Stats - Responsive Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8">
          <StatsCard title="Total" count={stats.total} icon={<RiCoupon2Line />} bgColorClass="orange" />
          <StatsCard title="Active" count={stats.published} icon={<FiUserCheck />} bgColorClass="blue" />
          <StatsCard title="Redeemed" count={stats.redeemed} icon={<IoCheckmarkDoneSharp />} bgColorClass="purple" />
          <StatsCard title="Expired" count={stats.expired} icon={<FaRegCalendarTimes />} bgColorClass="red" />
        </div>

        {/* Search & Filters */}
        <div className="bg-white p-4 rounded-xl shadow-sm  mb-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="text" placeholder="Search code..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2  border border-gray-300  rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <StatusFilter filter={statusFilter} setFilter={setStatusFilter} />
        </div>

        {/* Table - Horizontal Scroll on Mobile */}
        <div className="bg-white rounded-xl shadow-sm  overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-full divide-y divide-gray-200 ">
              <thead className="bg-gray-50 ">
                <tr>
                  <th className="px-4 py-4 text-xs font-semibold text-gray-500 uppercase">Code</th>
                  <th className="px-4 py-4 text-xs font-semibold text-gray-500 uppercase">Discount</th>
                  <th className="px-4 py-4 text-xs font-semibold text-gray-500 uppercase">Usage</th>
                  <th className="px-4 py-4 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Expiry</th>
                  <th className="px-4 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredCoupons.map(coupon => (
                  <tr key={coupon.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">{coupon.coupon_code}</td>
                    <td className="px-4 py-4 text-sm">{coupon.discount}{coupon.discount_type === 'perc' ? '%' : ''}</td>
                    <td className="px-4 py-4 text-sm whitespace-nowrap">{coupon.redeemed || 0} / {coupon.max_usage || '∞'}</td>
                    <td className="px-4 py-4 text-sm hidden sm:table-cell">{formatDate(coupon.expiry_date)}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm  "><StatusPill status={getDynamicStatus(coupon)} /></td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingCoupon(coupon); setIsModalOpen(true); }} className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md"><PencilIcon className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteCoupon(coupon.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-md"><TrashIcon className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredCoupons.length === 0 && <div className="p-10 text-center text-gray-400">No coupons found.</div>}
          </div>
        </div>

        <AnimatePresence>
          {isModalOpen && (
            <CouponModal 
              isOpen={isModalOpen} 
              onClose={() => setIsModalOpen(false)} 
              onSave={(data) => {
                setCoupons(prev => {
                  const idx = prev.findIndex(c => c.id === data.id);
                  if (idx > -1) { let n = [...prev]; n[idx] = data; return n; }
                  return [data, ...prev];
                });
              }} 
              initialData={editingCoupon} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}