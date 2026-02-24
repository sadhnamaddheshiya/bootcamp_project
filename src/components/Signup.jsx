import React, { useState, useContext } from "react";
import { X, Mail, Lock, Eye, EyeOff } from "lucide-react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Signup({ onClose }) {
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    terms: false,
  });

  const navigate = useNavigate();

  const [userData, setUserData] = useState({});
  const [showTerms, setShowTerms] = useState(false);

  // ✅ Show/Hide password
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const signinData = await API.post("/auth/login", formData);
    setUserData(signinData.data);

  //   if (signinData.data.status) {
  //     login(signinData.data);
  //     const loginUserData = signinData.data.data;

  //     const steps = {
  //       0: "/",
  //       1: "/registration",
  //       2: "/Calender",
  //       3: "/online-test",
  //       4: "/interview",
  //       5: "/payment",
  //       6: "/offer-letter",
  //     };

  //     let redirectStep = loginUserData.step;
  //     if (redirectStep < 6) redirectStep += 1;
  //     window.location = steps[redirectStep];
  //   }
  // };

if (signinData.data.status) {
  login(signinData.data);

  const loginUserData = signinData.data.data;
  const roleId = Number(loginUserData.role_id);
  const step = Number(loginUserData.step || 0);

  // 🔥 Only Student (role 2) onboarding flow
  // if (roleId === 2) {

  //   const steps = {
  //     0: "/",
  //     1: "/registration",
  //     2: "/Calender",
  //     3: "/online-test",
  //     4: "/interview",
  //     5: "/payment",
  //     6: "/offer-letter",
  //   };

  //   let redirectStep = step;
  //   if (redirectStep < 6) redirectStep += 1;

  //   window.location = steps[redirectStep];
  //   return;
  // }
  
 if (onClose) onClose();

if (roleId === 2) {

  if (step < 6) {
    // onboarding continue kare
    const steps = {
      1: "/registration",
      2: "/Calender",
      3: "/online-test",
      4: "/interview",
      5: "/payment",
      6: "/offer-letter",
    };

    navigate(steps[step + 1]);
  } else {
    // 🔥 Step 6 complete → student dashboard
    navigate("/admin/student/dashboard");
  }

  return;
}


  // 🔥 All other roles go to dashboard
  const dashboardRoutes = {
    1: "/admin/dashboard",
    3: "/admin/mentor/mentor-dashboard",
    4: "/admin/employer/employer-dashboard",
    5: "/admin/hr",
    6: "/admin/counsellor/counsellor-dashboard",
    7: "/admin/coordinator/dashboard",
    8: "/admin/pm",
    9: "/admin/seminar",
    10: "/admin/internshipstudent/dashboard",
  };

  window.location = dashboardRoutes[roleId] || "/";
}
  }

  // Function for “I Agree” button in modal
  const handleAgree = () => {
    setFormData((prev) => ({ ...prev, terms: true })); // checkbox tick
    setShowTerms(false); // close modal
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm z-50">
      <div className="w-full max-w-md bg-white p-2 md:p-8 rounded-2xl shadow-2xl relative animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black transition"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Sign In
        </h2>

        <p className="text-center text-sm text-gray-500 mt-1">
          Fill your details below to get started
        </p>

        {!userData.status ? (
          <p className="text-center text-sm text-red-500 mt-1">
            {userData.message}
          </p>
        ) : (
          <></>
        )}

        {/* Form */}
        <form className="space-y-5 mt-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
            <Mail className="w-5 h-5 text-gray-500 mr-2" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full outline-none text-gray-700"
              required
            />
          </div>

          {/* ✅ Password with eye icon */}
          <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
            <Lock className="w-5 h-5 text-gray-500 mr-2" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full outline-none text-gray-700"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="ml-2 text-gray-500 hover:text-gray-800"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              id="termss"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              required
              className="mt-0 h-4 w-4 border-gray-300 rounded accent-orange-500"
            />
            <label htmlFor="termss" className="leading-tight">
              I agree to the{" "}
              <button
                type="button"
                onClick={() => setShowTerms(true)}
                className="text-orange-500 underline cursor-pointer"
              >
                Terms & Conditions
              </button>
            </label>
          </div>

          <Link
            to="/forgot-password"
            onClick={onClose}
            className="text-blue-600 hover:underline p-1"
          >
            Forgot Password?
          </Link>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 text-white py-3 mt-3 rounded-xl font-semibold shadow-md transition-all duration-300"
          >
            Login
          </button>

          <p className="flex items-center justify-center gap-3 text-black">
            New User{" "}
            <a className="text-orange-500" href={"/registration"}>
              Signup
            </a>
          </p>
        </form>
      </div>

      {/* Terms & Conditions Modal */}
      {showTerms && (
        <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-[1170px] rounded-2xl max-w-4xl p-8 md:mt-20 sm:p-12 relative overflow-y-auto max-h-[80vh]">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center justify-center ">
              Terms & Conditions
            </h2>

            <div className="space-y-6 text-justify">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  1. Program Objective
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  BuildUp Bootcamp is designed as a pre-employment corporate
                  training program providing hands-on exposure to real-world
                  projects, teamwork, mentorship, and a simulated corporate
                  environment.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  2. No Job Guarantee or Placement Commitment
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  The Program prepares participants for employment but does not
                  guarantee placement or job offers.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  3. Non-Refundable and Non-Transferable Enrollment
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Once fees are paid and enrollment is confirmed, it is strictly
                  non-refundable and non-transferable.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  4. Jurisdiction
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  All disputes shall fall under the jurisdiction of Lucknow,
                  Uttar Pradesh (India).
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  5. Eligibility Criteria
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Open to B.Tech (CS), BCA, and MCA students or graduates with
                  their own laptops.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  6. Attendance Requirement
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Minimum 75% attendance required for certification and
                  recommendation.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  7. Program Models
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Online, Offline, and Hybrid models are available. Once
                  selected, switching is not allowed.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  8. Program Duration & Structure
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  12-week program including onboarding, project work, mentorship,
                  and certification.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  9. Code of Conduct
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Participants must maintain professionalism and respect toward
                  mentors and peers.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  10. Confidentiality & IP
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Sharing or reproducing internal materials or client info is
                  strictly prohibited.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  11. Certification & LOR
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Provided upon meeting attendance, performance, and conduct
                  criteria.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  12. Payment Terms
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Full payment required before start unless approved installments
                  are arranged.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  13. Media & Publicity Consent
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Enrolling grants permission to use photos, videos, or
                  testimonials for marketing.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  14. Data Privacy
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Participant data is handled per applicable laws.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  15. Governing Law
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Governed by Indian law under Lucknow jurisdiction. Paying the
                  program fee confirms acceptance of these Terms.
                </p>
              </div>

              <div className="text-sm text-gray-700">
                <p>BuildUp Bootcamp | Lucknow, Uttar Pradesh, India</p>
              </div>
            </div>

            <div className="text-right mt-6">
              <button
                onClick={handleAgree}
                className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition"
              >
                I Agree
              </button>
            </div>

            <button
              onClick={() => setShowTerms(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl font-bold"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Signup;
