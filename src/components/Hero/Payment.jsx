import { useNavigate } from "react-router-dom";
import React, { useState, useEffect, useMemo, useCallback, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Gpay from '../../assets/images/Gpay.png';
import Pay from '../../assets/images/Pay.png'
import paytm from '../../assets/images/paytm.png'
import phonepay from '../../assets/images/phonepay.png'
import API from '../../api';
import { AuthContext } from "../../context/AuthContext";

import { toast } from "react-toastify";


const CouponIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 00-2-2H5z" />
    </svg>
);
const CheckShieldIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944L12 23l9-2.056A12.02 12.02 0 0021.618 5.984z" />
    </svg>
);

const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const CalendarIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const OfflinePaymentIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const XCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const Calendar = ({ selectedDate, onDateSelect }) => {
    const [date, setDate] = useState(selectedDate || new Date());

    const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

    const renderDays = () => {
        const month = date.getMonth();
        const year = date.getFullYear();
        const days = [];
        const totalDays = daysInMonth(year, month);
        const firstDay = firstDayOfMonth(year, month);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="text-center p-2"></div>);
        }

        for (let i = 1; i <= totalDays; i++) {
            const dayDate = new Date(year, month, i);
            const isSelected = selectedDate && dayDate.toDateString() === selectedDate.toDateString();
            const isToday = dayDate.toDateString() === today.toDateString();
            const isPast = dayDate < today;
            const isHighlighted = isSelected || (!selectedDate && isToday);
            
            days.push(
                <div
                    key={i}
                    onClick={() => {
                        if (!isPast) onDateSelect(dayDate);
                    }}
                    className={`text-center p-2 rounded-full transition-colors duration-200 
                        ${isPast ? 'text-gray-400 cursor-not-allowed' : 'cursor-pointer'}
                        ${isHighlighted ? 'bg-orange-500 text-white' : 'hover:bg-gray-100'}
                    `}
                >
                    {i}
                </div>
            );
        }
        return days;
    };

    const handlePrevMonth = () => setDate(new Date(date.getFullYear(), date.getMonth() - 1, 1));
    const handleNextMonth = () => setDate(new Date(date.getFullYear(), date.getMonth() + 1, 1));

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border border-gray-200 rounded-lg p-4 mt-4 overflow-hidden"
        >
            <div className="flex justify-between items-center mb-4">
                <button onClick={handlePrevMonth} className="p-1 rounded-full hover:bg-gray-100">&lt;</button>
                <div className="font-semibold">{date.toLocaleString('default', { month: 'long', year: 'numeric' })}</div>
                <button onClick={handleNextMonth} className="p-1 rounded-full hover:bg-gray-100">&gt;</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-sm text-gray-500 mb-2">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                    <div key={day} className="text-center font-medium">{day}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-sm">
                {renderDays()}
            </div>
        </motion.div>
    );
};

// --- Main Payment Component ---
export default function Payment() {
    const [step, setStep] = useState('details');
    const [allCoupons, setAllCoupons] = useState([]);
    const [isLoadingCoupons, setIsLoadingCoupons] = useState(true);
    const [showAllCoupons, setShowAllCoupons] = useState(false);
    const [appliedCoupons, setAppliedCoupons] = useState([]);
    const [couponCode, setCouponCode] = useState('')
    const [extraCouponCode, setExtraCouponCode] = useState('');
    const [isApplyingExtraCoupon, setIsApplyingExtraCoupon] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('online');
    const [offlineDate, setOfflineDate] = useState(null);
    const [readonly, setReadonly] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false); 
    
    if (sessionStorage.length === 0) {
        window.location = '/';
    }
    const sessData = JSON.parse(sessionStorage.userData);
    const navigate = useNavigate();
     //console.log('Payments sessData',sessData )

    useEffect(() => {
        if (sessData.step >= 5) {
            setReadonly(true);
        }

        if(sessData.payment_pending.length > 0) {
            setStep('payment');
        }
        //console.log('step',step)
    }, [sessData.step, sessData.payment_pending]);

    //console.log('paymentMethod',paymentMethod )
    //console.log('offlineDate',offlineDate )
    const SUB_TOTAL = (sessData.courses) ? Number(sessData.courses.fee) : 0;

    useEffect(() => {
        const fetchCoupons = async () => {
            setIsLoadingCoupons(true);
            try {
                const response = await API.post("/payment/getCoupons", { status: 1 });
                
                if (response.data.status) {
                    setAllCoupons(response.data.data);
                } else {
                    toast.error(response.data.message || "Failed to load coupons.");
                }
            } catch (error) {
                console.error("Failed to fetch coupons:", error);
                toast.error("An error occurred while fetching available coupons.");
            } finally {
                setIsLoadingCoupons(false);
            }
        };
        fetchCoupons();
    }, []);

    
    const priceSummary = useMemo(() => {
        let subtotalDiscount = 0;
        let totalDiscount = 0;
        let subtotalCouponName = null;
        let totalCouponName = null;

        if (appliedCoupons.length > 0) {
            const firstCoupon = appliedCoupons[0];
            subtotalCouponName = firstCoupon.coupon_code;
            if (firstCoupon.discount_type === 'perc') {
                subtotalDiscount += (SUB_TOTAL * firstCoupon.discount) / 100;
            } else {
                subtotalDiscount += Number(firstCoupon.discount);
            }
        }

        const discountedSubTotal = SUB_TOTAL - subtotalDiscount;
        if (appliedCoupons.length > 1) {
            const secondCoupon = appliedCoupons[1]; 
            totalCouponName = secondCoupon.coupon_code;
            for (let i = 1; i < appliedCoupons.length; i++) { 
                const subsequentCoupon = appliedCoupons[i];
                let currentDiscount = 0;
                if (subsequentCoupon.discount_type === 'perc') {
                    currentDiscount = (discountedSubTotal * subsequentCoupon.discount) / 100;
                } else {
                    currentDiscount = Number(subsequentCoupon.discount);
                }
                totalDiscount += currentDiscount;
            }
        }

        const totalBeforeGST = discountedSubTotal - totalDiscount;
        const GST = (totalBeforeGST * 18) / 100;
        const finalTotal = totalBeforeGST + GST;
        
        return {
            subTotal: SUB_TOTAL,
            gst: GST,
            subtotalDiscount,
            subtotalCouponName,
            totalDiscount,
            totalCouponName,
            netDiscount: subtotalDiscount + totalDiscount,
            totalBeforeGST,
            total: finalTotal,
        };
    }, [appliedCoupons, SUB_TOTAL]);

    const handleApplyCoupon = useCallback(async (code) => {
        const trimmedCode = code.toUpperCase().trim();

        if (!trimmedCode) {
            toast.warn("Please enter a coupon code.");
            return;
        }

        
        if (appliedCoupons.length >= 2) {
            toast.info("You can only apply a maximum of two coupons.");
            setExtraCouponCode('');
            return;
        }

        const existingCoupon = appliedCoupons.find(ac => ac.coupon_code.toUpperCase() === trimmedCode);
        if (existingCoupon) {
            toast.info(`Coupon ${trimmedCode} is already applied.`);
            return;
        }

        const foundCouponLocally = allCoupons.find(c => c.coupon_code.toUpperCase() === trimmedCode);

        if (foundCouponLocally) {
            setAppliedCoupons(prev => [...prev, foundCouponLocally]);
            toast.success(`Coupon ${foundCouponLocally.coupon_code} applied!`);
            setExtraCouponCode('');
            return;
        }

        setIsApplyingExtraCoupon(true);
        try {
            const response = await API.post("/payment/getCoupons", { coupon_code: trimmedCode, status: 3 }); 
            if (response.data.status && response.data.data) {
                console.log("ReffralCoupon code",response)
                const referralCoupons = response.data.data;
                const validatedCoupon = referralCoupons.find(c => c.coupon_code.toUpperCase() === trimmedCode);

                if (validatedCoupon) {
                    setAppliedCoupons(prev => [...prev, validatedCoupon]);
                    toast.success(`Referral Coupon ${validatedCoupon.coupon_code} applied successfully!`);
                    setAllCoupons(prev => [...prev, validatedCoupon]);
                } else {
                    toast.error(`Coupon ${trimmedCode} is not a valid published or referral code.`);
                }
            } else {
                toast.error(response.data.message || `Could not validate referral coupon ${trimmedCode}.`);
            }
        } catch (error) {
            console.error("Failed to validate referral coupon:", error);
            toast.error("An error occurred during coupon validation.");
        } finally {
            setIsApplyingExtraCoupon(false);
            setExtraCouponCode('');
        }
    }, [allCoupons, appliedCoupons]);
    
    // =================================================================
    // ✅ NEW FUNCTION: handleRemoveCoupon
    // =================================================================
    const handleRemoveCoupon = useCallback((couponId) => {
        setAppliedCoupons(prev => {
            const removedCoupon = prev.find(c => c.id === couponId);
            if (removedCoupon) {
                toast.info(`Coupon ${removedCoupon.coupon_code} removed.`);
            }
            return prev.filter(c => c.id !== couponId);
        });
    }, []);


    const handleApplyExtraCoupon = async (e) => {
        e.preventDefault();
        await handleApplyCoupon(extraCouponCode);
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        }).format(amount).replace('₹', '₹');
    };

    const renderDetailsStep = () => (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 ">
            {/* Left Side: Coupons */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-60">
                {!showAllCoupons && (
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-gray-800">View All Coupons</h2>
                        {/* Only show "View" button if not loading */}
                        <button 
                            onClick={() => setShowAllCoupons(true)} 
                            className="bg-gray-200 text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-orange-500 hover:text-white transition-colors text-sm"
                            disabled={isLoadingCoupons}
                        >
                            {isLoadingCoupons ? 'Loading...' : 'View'}
                        </button>
                    </div>
                )}
                <AnimatePresence>
                    {showAllCoupons && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-lg font-semibold text-gray-800">Available Coupons</h2>
                                <button onClick={() => setShowAllCoupons(false)} className="text-gray-500 hover:text-gray-800 text-sm font-medium">Hide</button>
                            </div>
                            <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                                {isLoadingCoupons ? <p>Loading coupons...</p> :
                                    // Filter to only show status 1 coupons in the "Available Coupons" list for consistency
                                    allCoupons.filter(c => c.status === 1).length === 0 ? <p className="text-gray-500 text-sm">No coupon available.</p> :
                                        allCoupons.filter(c => c.status === 1).map(coupon => {
                                            const isApplied = appliedCoupons.some(ac => ac.id === coupon.id);
                                            const isMaxApplied = appliedCoupons.length >= 2;
                                            return (
                                                <div key={coupon.id} className="border border-dashed border-gray-300 p-3 rounded-lg flex justify-between items-center">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <CouponIcon />
                                                            <p className="font-bold text-gray-800 tracking-wider">{coupon.coupon_code}</p>
                                                        </div>
                                                        <p className="text-sm text-green-600 mt-1">
                                                            Save {coupon.discount_type === 'amount' ? formatCurrency(coupon.discount) : `${coupon.discount}%`} on this order
                                                        </p>
                                                    </div>
                                                    <div className="flex space-x-2">
                                                        {/* ✅ NEW: Remove button for applied coupons */}
                                                        {isApplied && (
                                                           <button 
                                                             onClick={() => handleRemoveCoupon(coupon.id)}
                                                             className="text-red-500 font-medium text-sm hover:text-red-700 transition-colors"
                                                      >
                                                         <XCircleIcon />
                                                         </button>
                                                        )}

                                                       
                                                        {/* Apply button logic */}
                                                        <button 
                                                            onClick={() => handleApplyCoupon(coupon.coupon_code)}
                                                            disabled={isApplied || isMaxApplied || isApplyingExtraCoupon}
                                                            className="text-orange-500 font-bold text-sm disabled:text-gray-400 disabled:cursor-not-allowed hover:text-orange-600 transition-colors px-3 py-1 border border-orange-500 rounded-md disabled:border-gray-400"
                                                        >
                                                            {isApplied ? 'Applied' : 'Apply'}
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })
                                }
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Applied Coupons Section */}
                {appliedCoupons.length > 0 && (
                    <div className="mt-6 space-y-3">
                        <h3 className="text-md font-semibold text-gray-800">Applied Coupons</h3>
                        {appliedCoupons.map((coupon, index) => (
                           <motion.div 
                                key={coupon.id}
                                layout
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="border border-green-200 bg-green-50/50 p-3 rounded-lg flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <CouponIcon />
                                    <div>
                                        <p className="font-bold text-gray-800">{coupon.coupon_code}</p>
                                        <p className="text-xs text-gray-500">
                                            {index === 0 ? '(Applied to Subtotal)' : '(Applied to Total)'}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-green-600">
                                    <button 
                                        onClick={() => handleRemoveCoupon(coupon.id)}
                                        className="text-red-500 font-medium text-sm hover:text-red-700 transition-colors"
                                    >
                                        <XCircleIcon />
                                    </button>
                                    <span className="font-medium text-sm">Applied</span>
                                </div>
                           </motion.div>
                        ))}
                    </div>
                )}
                {/* Manual Coupon Input */}
                <form onSubmit={handleApplyExtraCoupon} className="mt-6">
                    <label htmlFor="extraCoupon" className="text-sm font-medium text-gray-700 ml-1">Enter Coupon Code</label>
                    <div className="relative mt-1">
                        <input
                            id="extraCoupon"
                            type="text"
                            value={extraCouponCode}
                            onChange={(e) => setExtraCouponCode(e.target.value)}
                            className="w-full pl-4 pr-24 py-3 border-orange-400 border rounded-lg focus:ring-2 focus:ring-orange-300 transition-shadow outline-none"
                            placeholder="e.g. FLAT20 "
                            disabled={isApplyingExtraCoupon || appliedCoupons.length >= 2} // Disabled if max reached
                        />
                        <button
                            type="submit"
                            disabled={!extraCouponCode || isApplyingExtraCoupon || appliedCoupons.length >= 2} // Disabled if max reached
                            className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 rounded-md text-sm font-semibold transition-colors disabled:bg-gray-300 disabled:text-gray-500 bg-orange-500 text-white enabled:bg-orange-600"
                        >
                            {isApplyingExtraCoupon ? 'Validating...' : 'Apply'}
                        </button>
                    </div>
                    {appliedCoupons.length >= 2 && <p className="text-sm text-red-500 mt-2">Maximum of two coupons applied.</p>}
                </form>
            </div>
            
            {/* Right Side: Price Summary (UPDATED DISPLAY) */}
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Price Summary</h2>
                    <div className="space-y-3 text-gray-600">
                        <div className="flex justify-between"><p>Subtotal</p><p className="font-medium text-gray-800">{formatCurrency(priceSummary.subTotal)}</p></div>

                        <AnimatePresence>
                        {priceSummary.subtotalDiscount > 0 && priceSummary.subtotalCouponName && (
                               <motion.div 
                                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                                    className="flex justify-between text-green-600 overflow-hidden">
                                    <p className="font-medium">Discount ({priceSummary.subtotalCouponName})</p>
                                    <p className="font-medium">- {formatCurrency(priceSummary.subtotalDiscount)}</p>
                               </motion.div>
                        )}
                        </AnimatePresence>

                        <AnimatePresence>
                        {priceSummary.totalDiscount > 0 && priceSummary.totalCouponName && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                                className="flex justify-between text-green-600 overflow-hidden">
                                <p className="font-medium">Discount ({priceSummary.totalCouponName})</p>
                                <p className="font-medium">- {formatCurrency(priceSummary.totalDiscount)}</p>
                            </motion.div>
                        )}
                        </AnimatePresence>

                        <hr className="my-3 border-dashed" />

                        {/* ✅ Show Total before GST */}
                        <div className="flex justify-between text-gray-700">
                            <p className="font-medium">Total (Before GST)</p>
                            <p className="font-medium">{formatCurrency(priceSummary.totalBeforeGST)}</p>
                        </div>

                        {/* ✅ Show GST below discounts */}
                        <div className="flex justify-between"><p>GST (18%)</p><p className="font-medium text-gray-800">{formatCurrency(priceSummary.gst)}</p></div>

                        <hr className="my-3 border-dashed" />

                        {/* ✅ Final Total after GST */}
                        <div className="flex justify-between items-center text-lg">
                            <p className="font-bold text-gray-900">Final Price (Incl. GST)</p>
                            <div className="flex items-baseline gap-2">
                                {/*(priceSummary.netDiscount > 0) && <p className="text-gray-400 line-through text-base">{formatCurrency(priceSummary.subTotal + priceSummary.gst)}</p>*/}
                                <p className="font-bold text-gray-900 text-xl">{formatCurrency(priceSummary.total)}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 bg-orange-50 border border-orange-200/80 p-3 rounded-lg flex items-start gap-3">
                        <CheckShieldIcon />
                        <div>
                            <h3 className="font-semibold text-orange-800 text-sm">Secure Checkout</h3>
                            <p className="text-xs text-orange-700/90">Your information is protected with industry-standard encryption.</p>
                        </div>
                    </div>
                </div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <button 
                        onClick={() => setStep('payment')}
                        className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all duration-300 transform hover:scale-[1.02]">
                        Proceed to Pay
                    </button>
                </motion.div>
            </div>
        </div>
    );
    
    // =================================================================
    // ✅ handleConfirmPayment (from second half)
    // =================================================================
    const razorpayCheckout = (order, payment) => {
        // Open Razorpay Checkout

        console.log('razorpayCheckout',order)

      const options = {
        key: 'rzp_live_Rbe4B9TI3CpZJo',//import.meta.env.RAZORPAY_KEY,
        amount: order.paid_amount,
        currency: order.currency,
        name: 'Buildup Bootcamp',
        description: 'Online Payment',
        order_id: order.id, // This is the order_id created in the backend
        callback_url: '/offer-letter', // Your success URL
        prefill: {
          name: sessData.fullname,
          email: sessData.email,
          contact: sessData.contact_number
        },
        theme: {
          color: '#F37254'
        },
        handler: async function (order) {

            console.log('order', order)
            console.log('orderid', order.id)

            const verify_response = await API.post("/payment/verify-payment", {
              razorpay_order_id: order.razorpay_order_id,
              razorpay_payment_id: order.razorpay_payment_id,
              razorpay_signature: order.razorpay_signature,
              user_id: payment.user_id,
            
            });
            console.log('verify_response', verify_response)

            if(verify_response.data.status === 'ok') {
                const update_payment = await API.post("/payment/update", {id: payment.id, order: order, payment_status: 'Completed'});
                
                const update_pending_payment = await API.post("/payment/update-pending-payment", {user_id: payment.user_id, course_id: payment.course_id, paid_amount: payment.paid_amount});
                
                console.log('update_payment', update_payment)
                console.log('update_pending_payment', update_pending_payment)
                await handleInvoice(payment.user_id, payment.course_id);
                sessUserData({email: sessData.email});
                //window.location = '/offer-letter';
                setTimeout(() => {window.location = '/offer-letter';}, 2000);
            } else {
                toast.error('Payment not done. There is some issue in payment.')
            }


            /*
          fetch('/verify-payment', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            })
          }).then(res => res.json())
            .then(data => {
              if (data.status === 'ok') {
                window.location.href = '/offer-letter';
              } else {
                alert('Payment verification failed');
              }
            }).catch(error => {
              console.error('Error:', error);
              alert('Error verifying payment');
            });*/
        }
      };

      const rzp = new Razorpay(options);
      rzp.open();
    }

    const { sessUserData } = useContext(AuthContext);
    //const [pendingAmount, setPendingAmount] = useState(priceSummary.total);
    let pendingAmount = priceSummary.total;

    
  //console.log('paymentFirst', paymentFirst[0].payment_method);
    const handleConfirmPayment = async () => {
        //if (isSubmitting) return; // Prevent double-clicks
        //setIsSubmitting(true);

        //console.log('sessDatapayments', sessData.payments);
        let paymentFirst = [], payment_method_first = '', parent_id = 0, invoice_no = '';
        if(sessData.payments.length > 0) {
            paymentFirst = sessData.payments.filter(p => p.parent_id === 0);
            payment_method_first = paymentFirst[0].payment_method;
            parent_id = paymentFirst[0].id;
            invoice_no = paymentFirst[0].invoice_no;
        }
        
        const paymentDate = paymentMethod === 'offline' ? offlineDate : new Date();
        
        // Removed unnecessary coupon variable initializations
        const couponIdsString = appliedCoupons.map(coupon => coupon.id).join(',');
        let notes = {};
        notes.course = sessData.courses.title;
        notes.user_name = sessData.fullname;
        notes.user_email = sessData.email;
        if (paymentMethod === 'offline') {
            notes.payment_type = 'Offline Payment';
            notes.description = `Offline Payment scheduled on ${paymentDate}`;
        } else {
            notes.payment_type = 'Online Payment';
            notes.description = `Online payment done by ${sessData.email} user on ${paymentDate}`;
        }

        let dataToSend = {};
        if(paymentFirst.length > 0) {
            dataToSend = {
                user_id: sessData.id,
                course_id: sessData.courses.id,
                parent_id: parent_id,
                paid_amount: pendingAmount,
                currency: 'INR',
                payment_method: paymentMethod,
                payment_date: paymentDate.toISOString(),
                invoice_no: invoice_no,
                payment_status: "Pending",
                amount: 0,
                discount_type: 'perc',
                discount: 0,
                category: '',
                notes: '',
                coupon_id: '',
                amount_after_discount: 0,
                transaction_id: '',
                net_amount: 0
            };
        } else {
            dataToSend = {
                // IMPORTANT: Assumes user ID is sessData.id and course ID is sessData.courses.id
                // Please verify this matches your sessionStorage structure
                user_id: sessData.id,
                course_id: sessData.courses.id,
                amount: priceSummary.subTotal, // The original amount before discounts
                currency: 'INR', // Based on your formatCurrency function
                category: sessData.courses.category, // Defaulting to 'tuition', you can change this
                payment_method: paymentMethod,
                payment_status: "Pending", 
                coupon_id: couponIdsString, // Sending the ID of the first coupon
                amount_after_discount: priceSummary.totalBeforeGST,
                net_amount: priceSummary.totalBeforeGST + priceSummary.gst,
                paid_amount: pendingAmount,// This is the final price after all discounts and GST
                payment_date: paymentDate.toISOString(), // Send in standard ISO format
                notes: JSON.stringify(notes) // Storing info about the second coupon here
            };
        }
        //console.log("dataToSend", dataToSend)

        let response;
        try {
            response = await API.post("/payment/entry", dataToSend);
            
            if (response.data.status) {
                //toast.success(response.data.message || 'Payment confirmed!');
                // Store payment info in session storage for the next page (e.g., offer letter)
                //sessionStorage.setItem('paymentDetails', JSON.stringify(response.data.data));
                const paymentData = response.data.data; // get payment ID returned from backend
                console.log("Payment Entry response", response.data.data)
                //console.log("priceSummary", priceSummary)
                
                if(paymentMethod === 'online') {
                    const order_response = await API.post("/payment/online-order", response.data.data);
                    console.log("order_response", order_response)
                    razorpayCheckout(order_response.data.data, response.data.data);
                    //await API.post("/payment/update", {id: response.data.data.id, order_id: order_response.id, payment_status: 'Completed'});
                    //await handleInvoice(paymentData.id);
                    //toast.success('Payment successfully done.');
                } else {
                    await handleInvoice(paymentData.user_id, paymentData.course_id);
                }
                await API.post("/auth/update-step", {id: sessData.id, step: 6});
                sessUserData({email: sessData.email});
                setStep('confirmation');
                navigate('/offer-letter');
                //setTimeout(() => navigate('/offer-letter'), 1000);
            } else {
                 // Explicit error from API
                toast.error(response.data.message || 'Payment failed. Please try again.');
            }
        } catch (err) {
            // Network error or server crash
            console.error("Payment submission error:", err);
            // Use response if it exists and has a message, otherwise use generic error
            toast.error('Payment failed due to a network error. Please try again.');
        }
    };


    // =================================================================
    // ✅ handleInvoice (from second half)
    // =================================================================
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

    useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        document.body.appendChild(script);
    }, []);
    
    // =================================================================
    // ✅ renderPaymentStep (from second half)
    // =================================================================

    //console.log('sess payment_pending', sessData.payment_pending.length)

    let payment_text = 'Total Amount';
    if(sessData.payment_pending.length > 0) {
        payment_text = 'Pending Amount';
        //setPendingAmount(sessData.payment_pending[0].pending_amount);
        pendingAmount = sessData.payment_pending[0].pending_amount;
    }

    //console.log('sessDatapayments',sessData.payments)
    let offline_payment_text = '';
    if(sessData.payments.length > 0 && sessData.payments[0].payment_method === 'offline') {
        offline_payment_text = 'You have scheduled a date ('+new Date(sessData.payments[0].payment_date).toLocaleDateString('en-GB')+') for offline payment. You can also pay below the pending amount online.'
    }
    //console.log('payments', sessData.payments[0].payment_method)

    const renderPaymentStep = () => (
        <div className="max-w-md mx-auto">
            {(pendingAmount === 0) ? 
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-4">
                <div className="flex justify-between items-center">
                    <p className="text-gray-600">No Pending Fee</p>
                </div>
            </div>
             : (
            <>
            <span className="flex justify-between items-center text-orange-600">{offline_payment_text}</span>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-4">
                <div className="flex justify-between items-center">
                    <p className="text-gray-600">{payment_text}</p>
                    <div className="flex items-baseline gap-2">
                        { /*(priceSummary.netDiscount > 0) && <p className="text-gray-400 line-through">{formatCurrency(priceSummary.subTotal + priceSummary.gst)}</p>*/ }
                        <p className="font-bold text-gray-900 text-2xl">{formatCurrency(pendingAmount)}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 space-y-3">
                <div 
                    onClick={() => setPaymentMethod('online')} 
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === 'online' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}
                >
                    <div className="flex justify-between items-center">
                        <p className="font-semibold">Online Payment</p>
                        <div className="flex items-center -space-x-2">
                            {/* Note: In a real app, adjust image sizing/styling to fit well */}
                            <img src={Gpay} alt="GPay" className="h-6 w-auto" />
                            <img src={Pay} alt="Pay" className="h-6 w-auto" />
                            <img src={paytm} alt="Paytm" className="h-6 w-auto" />
                            <img src={phonepay} alt="PhonePe" className="h-6 w-auto" />
                        </div>
                    </div>
                </div>
                {(sessData.payment_pending.length === 0 && 
                <>
                <div 
                    onClick={() => {
                        setPaymentMethod('offline');
                        // Use a local selectedDate state if you need to manage the default selected date
                        // For simplicity, we directly use offlineDate which Calendar uses as selectedDate
                        if (!offlineDate) setOfflineDate(new Date()); 
                    }}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === 'offline' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}
                >
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className={`h-6 w-6 ${paymentMethod === 'offline' ? 'text-orange-500' : 'text-gray-400'}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.032 60.032 0 0113.673 0M3.75 16.5h16.5m-16.5 2.25h16.5m-16.5 0v3.75m16.5-3.75v3.75m-16.5 0h16.5" />
                                </svg>
                            </div>
                            <p className="font-semibold">Offline Payment</p>
                        </div>
                        <CalendarIcon className={`h-6 w-6 ${paymentMethod === 'offline' ? 'text-orange-500' : 'text-gray-400'}`} />
                    </div>
                </div>

                <AnimatePresence>
                    {paymentMethod === 'offline' && <Calendar selectedDate={offlineDate} onDateSelect={setOfflineDate} />}
                </AnimatePresence>
                </>
                )}
            </div>
            
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
                <button 
                    onClick={handleConfirmPayment} // <-- MODIFIED THIS
                    disabled={(paymentMethod === 'offline' && !offlineDate) || isSubmitting} // <-- MODIFIED THIS
                    
                    className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all duration-300 disabled:bg-gray-300 disabled:shadow-none disabled:cursor-not-allowed"
                >
                    {isSubmitting ? 'Confirming...' : 'Confirm Payment'} {/* <-- MODIFIED THIS */}
                </button>
            </motion.div>
            </>
            )}
        </div>
    );
    // =================================================================
    // ✅ renderConfirmationStep (from second half)
    // =================================================================
    const renderConfirmationStep = () =>
        (
        
        <div className="max-w-md mx-auto text-center">
               <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring' }}
                    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4"
               >
                    <div className="flex justify-between items-center pb-4 border-b">
                        <p className="text-gray-600 font-medium">Total Amount</p>
                        <p className="font-bold text-gray-900 text-2xl">{formatCurrency(priceSummary.total)}</p>
                    </div>
                    
                    <div className="flex justify-between items-center pt-4">
                        <div className="flex items-center gap-3 text-orange-600">
                            {paymentMethod === 'offline' ? <OfflinePaymentIcon className="w-8 h-8"/> : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3.375h10.5a2.25 2.25 0 002.25-2.25v-10.5a2.25 2.25 0 00-2.25-2.25H4.5a2.25 2.25 0 00-2.25 2.25v10.5a2.25 2.25 0 002.25 2.25z" /></svg>}
                            <p className="font-semibold text-lg">{paymentMethod === 'offline' ? 'Offline Payment' : 'Online Payment'}</p>
                        </div>
                        {paymentMethod === 'offline' && offlineDate && (
                            <p className="font-bold text-lg text-gray-800">{offlineDate.toLocaleDateString('en-GB')}</p>
                        )}
                    </div>
                    {paymentMethod === 'offline' && offlineDate && (
                        <p className="text-sm text-gray-500 pt-4 !mt-6 text-left">Your payment is scheduled for **{offlineDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}**. An invoice has been sent to your email.</p>
                    )}
                    {paymentMethod === 'online' && (
                        <p className="text-sm text-gray-500 pt-4 !mt-6 text-left">You will be redirected to our secure payment gateway to complete the transaction.</p>
                      )}
               </motion.div>
        </div>
    );

    // --- Main Component Return (from first half, adjusted for consistency) ---
    return (

               <div className="bg-gray-50 min-h-screen antialiased p-4 sm:p-8">
            <main className="max-w-5xl mx-auto">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                    >

                        {step === 'details' && renderDetailsStep()}
                        {step === 'payment' && renderPaymentStep()}
                        {step === 'confirmation' && renderConfirmationStep()}
                    </motion.div>
                    
                </AnimatePresence>
            </main>
            
        </div>
    );
}
