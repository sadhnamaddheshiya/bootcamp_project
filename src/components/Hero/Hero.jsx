import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import API from "../../api";
import { AuthContext } from "../../context/AuthContext";
import { RefreshCw } from "lucide-react";

function Hero() {
  const steps = {1: {name: "Registration", url: "/registration"}, 2: {name: "Online Test", url: "/Calender"}, 3: {name: "Online Test", url: "/Calender"}, 4: {name: "Interview", url: "/interview"}, 5: {name: "Payment", url: "/payment"}, 6: {name: "Offer Letter", url: "/offer_letter"}};
  const { login, sessUserData } = useContext(AuthContext);
  //console.log('sessionStorage Hero',sessionStorage);
  const sessData = (sessionStorage.length > 0) ? JSON.parse(sessionStorage.userData) : {};

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    countryCode: "+91",
    contact_number: "",
    terms: false,
    captchaInput: "",
  });

  const [captcha, setCaptcha] = useState("");
  const [pos, setPos] = useState({ x: -9999, y: -9999 });
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [emailExist, setEmailExist] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  

  const navigate = useNavigate();

  ////  AOS init
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-in-out",
      once: true,
    });
    generateCaptcha();
  }, []);

  // Captcha Generator
  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let str = "";
    for (let i = 0; i < 6; i++) {
      str += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(str);
    setFormData((prev) => ({ ...prev, captchaInput: "" }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleEmailChange = async (e) => {
    handleChange(e);
    const userDetail = await API.post("/auth/user-detail", {
      email: e.target.value,
    });
    if (userDetail.data.status) {
      setEmailExist(true);
    } else {
      setEmailExist(false);
    }
  };

  // Form Submit (Send OTP)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Captcha Validation
    if (formData.captchaInput.toUpperCase() !== captcha) {
      alert("Captcha is incorrect. Please try again.");
      generateCaptcha();
      return;
    }

    try {
      if (!emailExist) {
        const res = await API.post("/auth/request-otp", formData);

        
        if (res.data.status) {
          login(res.data); // save token and data in sessionStorage

          /*
          //Send Mail
          //console.log('otp data',res.data)
          const payload = {
            access_key: "1b6665cc-c88e-4eaa-996a-0ce68ee87fd0",
            name: formData.fullname,
            email: formData.email,
            subject: "OTP For Registration On Build Bootcamp.",
            message: `Dear ${formData.fullname},\n\nOTP for registration on Build Bootcamp is: ${res.data.data.otp}.\n\nBest regards,\nBuildup Bootcamp Team`,
            from_name: "Build Bootcamp Team"
          };
          //console.log('payload',payload);
          try {
            const response = await fetch("https://api.web3forms.com/submit", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify(payload),
            });

            const result = await response.json();
            //console.log(result);
            if(result.success) {
              alert("OTP Sent Successfully.");
            }
          } catch (error) {
            console.error("Error:", error);
          }*/

          //alert("OTP Sent Successfully.");
          setIsOtpSent(true);
        } else {
          alert(res.data.message);
        }
      } else {
        alert(
          "Email already registered. Please type another email or proceed with your application number."
        );
      }
    } catch (err) {
      console.log("err", err);
    }
  };

  // OTP Input Handler
  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    if (!value) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (index < otp.length - 1 && value) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  // OTP Verify
  const handleVerifyOtp = async () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length === 6) {
      try {
        const res = await API.post("/auth/verify-otp", {
          email: sessionStorage.email,
          otp: enteredOtp,
        });

        alert(res.data.message);
        if (res.data.status) {
          navigate("/registration");
        }
      } catch (err) {
        console.log("err", err);
      }
    } else {
      alert("Please enter complete OTP");
    }
  };

  return (
    <section
      className="relative px-4 md:px-0 bg-gradient-to-r from-[#2B0051] via-[#2e0159] to-[#8767ee] text-white flex items-center pb-22 font-poppins overflow-hidden"
      onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
      onMouseLeave={() => setPos({ x: -9999, y: -9999 })}
    >
      {/* BG Lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.50) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.50) 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
          WebkitMaskImage: `radial-gradient(circle 350px at ${pos.x}px ${pos.y}px, white 0%, transparent 70%)`,
          maskImage: `radial-gradient(circle 250px at ${pos.x}px ${pos.y}px, white 0%, transparent 70%)`,
          transition: "mask-image 0.3s ease, -webkit-mask-image 0.3s ease",
        }}
      />

      <div className="w-full max-w-7xl  mx-auto flex flex-col md:flex-row md:justify-between items-center gap-12 md:gap-16 lg:gap-24 px-4 sm:px-6 lg:px-8">
        {/* Left Section */}
        <div
          className="flex-1 mt-15 text-center md:text-left z-10"
          data-aos="fade-right"
        >
          <p
            className="text-xs pt-10 md:pt-0 font-bold md:text-xl sm:text-sm text-orange-500 uppercase"
            data-aos="fade-up"
          >
            Real Projects. Real Skills. Real Impact.
          </p>
          <h1
            className="mt-6 text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            data-aos="zoom-in"
          >
            Skip the Theory — Build for the
            <span className="text-orange-500 block">Real World</span>
          </h1>
          <p
            className="mt-6 text-gray-300 max-w-md mx-auto md:mx-0 text-sm sm:text-base"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            We don’t teach from scratch — instead, we give you the opportunity
            to work on real client-level IT projects, just like a professional
            developer.
          </p>
          <Link
  to="/who-we-are"
  className="inline-block mt-8 px-6 sm:px-10 py-3 rounded-lg font-semibold transition text-white text-sm sm:text-base bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800"
  data-aos="fade-up"
  data-aos-delay="300"
>
  Know More
</Link>
          <p className="mt-5" data-aos="fade-up" data-aos-delay="400">
            🔥 Only a few seats available
          </p>
        </div>

        {/* Right Form */}
        {(!sessData.application_number) ? (
        <div id="registrationForm"
          className="w-full max-w-lg bg-white text-black rounded-2xl shadow-xl p-4 md:p-10 lg:p-8 mt-5 md:mt-30"
          data-aos="fade-left"
        >
          <h2
            className="text-2xl font-bold text-center mb-6"
            data-aos="fade-down"
          >
            Register to Continue
          </h2>

          {!isOtpSent ? (
            <>
              {/* ---------- Registration Form ---------- */}
              <form
                className="space-y-5"
                onSubmit={handleSubmit}
                data-aos="fade-up"
              >
                <input
                  type="text"
                  name="fullname"
                  placeholder="Enter Your Full Name"
                  value={formData.fullname}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                  required
                  autoComplete="off"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email"
                  value={formData.email}
                  onChange={handleEmailChange}
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                  required
                  autoComplete="off"
                />

                {/* Phone Input */}
                <div className="flex items-center border rounded-lg overflow-hidden">
                  <div className="bg-gray-100 px-3 py-3 flex-shrink-0">
                    <img
                      src="https://flagcdn.com/w20/in.png"
                      alt="India Flag"
                      className="w-6 h-4 object-cover"
                    />
                  </div>
                  <div className="relative flex-1">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 font-medium">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="contact_number"
                      placeholder="Contact Number"
                      value={formData.contact_number}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        if (val.length <= 10) {
                          handleChange({
                            target: { name: "contact_number", value: val },
                          });
                        }
                      }}
                      className="w-full pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      required
                      autoComplete="new-password"
                    />
                  </div>
                </div>
                {/* Captcha Section */}
                <div className="space-y-3">
                  {/* Input Full Width */}
                  <input
                    type="text"
                    name="captchaInput"
                    placeholder="Enter Unique Code"
                    value={formData.captchaInput}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  {/* Captcha + Refresh side by side */}
                  <div className="flex gap-3">
                    <span className="w-1/2 text-center bg-gray-200 px-4 py-3 rounded-lg font-mono text-lg tracking-widest select-none">
                      {captcha}
                    </span>
                    <button
                      type="button"
                      onClick={generateCaptcha}
                      className="w-1/2 cursor-pointer flex items-center justify-center gap-2 
                  bg-gray-200 px-3 py-3 rounded-lg 
                  hover:bg-gray-400 
                    active:scale-95 active:bg-gray-500
                    transition transform duration-150 ease-in-out
                    text-lg font-medium" 
                    >
                      <RefreshCw className="w-4 h-4" />
                      Refresh
                    </button>
                  </div>
                </div>
                {/* Terms */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                    required
                    className="h-4 w-4 border-gray-300 rounded "
                  />
                  <label htmlFor="terms">
                    I agree to the{" "}
                    <a href="#" className="text-orange-500 underline">
                      Terms & Conditions
                    </a>
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full cursor-pointer bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 text-white py-3 rounded-lg font-medium text-base sm:text-lg"
                >
                  Send OTP
                </button>
              </form>
            </>
          ) : (
            // ---------- OTP Section ----------
            <div className="space-y-5" data-aos="fade-up">
              <p className="text-center text-gray-700 font-medium">
                Enter the 6-digit OTP sent to your email
              </p>
              <div className="flex justify-between gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-input-${index}`}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(e, index)}
                    className="w-12 h-12 text-center text-lg border rounded-md"
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleVerifyOtp}
                className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600"
              >
                Verify OTP
              </button>
            </div>
          )}
        </div>
        ) : (
          <div id="registrationForm"
          className="w-full max-w-lg bg-white text-black rounded-2xl shadow-xl p-4 md:p-10 lg:p-8 mt-5 md:mt-30"
          data-aos="fade-left"
        >
          <h2
            className="text-2xl font-bold text-left mb-6"
            data-aos="fade-down"
          >
            Welcome {sessData.fullname},
          </h2>
            {(sessData.step < 6) ? (
              <>
            <p className="text-2xl text-left mb-6">
            You have successfully completed the <Link to={steps[sessData.step].url} className="text-green-500">{steps[sessData.step].name}</Link> step for your career journey. 
            </p>
            <p className="text-2xl text-left mb-6">
            <Link to={steps[sessData.step+1].url} className="text-blue-500">Click Here</Link> to proceed for your Career Builder Journey and become a Successfull Software Technocrat. 
            </p>
            </>
            ) : (
              <>
              <p className="text-2xl text-left mb-6">
              You have successfully completed all the steps for your Career Builder Journey. Now you have started your career to become a Successfull Software Technocrat. 
              <Link to={steps[1].url} className="text-blue-500">Click Here</Link> to see your journey details. 
              </p>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Hero;