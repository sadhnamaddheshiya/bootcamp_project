import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";
import { toast } from "react-toastify";

export default function SimplePayment() {

  const navigate = useNavigate();
  const AMOUNT = 1;

  useEffect(() => {
    const raw = sessionStorage.getItem("userData");

    if (!raw) {
      navigate("/login", { replace: true });
      return;
    }

    const user = JSON.parse(raw);

    // 🔥 If already paid → dashboard
    if (user.role_id === 10 && user.step >= 6) {
      navigate("/admin/internshipstudent/dashboard");
      return;
    }

    // Load Razorpay script
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

  }, []);

  const handlePayment = async () => {

    try {
      const raw = sessionStorage.getItem("userData");
      if (!raw) return;

      const user = JSON.parse(raw);

      const orderRes = await API.post("/internship/create-order", {
        user_id: user.id
      });

      const order = orderRes.data.order;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency,
        name: "BuildUp Bootcamp",
        description: "Internship Payment",
        order_id: order.id,

        handler: async function (response) {

          const verifyRes = await API.post("/internship/verify-payment", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });

          if (verifyRes.data.status) {

            toast.success("Payment Successful ✅");

            // 🔥 Update local session
            user.step = 6;
            sessionStorage.setItem("userData", JSON.stringify(user));

            navigate("/admin/internshipstudent/dashboard");

          } else {
            toast.error("Verification Failed ❌");
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      toast.error("Payment Failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4">Internship Payment</h2>
        <p className="text-gray-600 mb-6">Amount: ₹{AMOUNT}</p>

        <button
          onClick={handlePayment}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600"
        >
          Pay Now ₹{AMOUNT}
        </button>
      </div>
    </div>
  );
}
