import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
import API from "../../api";
import { AuthContext } from "../../context/AuthContext";

function Registration() {
  let sessData = {};
  if(sessionStorage.length > 0) {
    sessData = JSON.parse(sessionStorage.userData);
  }
  //console.log("sessData Register", sessionStorage);

const [courses, setCourses] = useState([]);
const [courseCategories, setCourseCategories] = useState([]);
const [courseCategory, setCourseCategory] = useState("");

useEffect(() => {
  const selectedCourseId = localStorage.getItem("selectedCourseId");

  if (selectedCourseId && courses.length > 0) {
    const selectedCourse = courses.find(
      (c) => c.id === Number(selectedCourseId)
    );

    if (selectedCourse) {
      setFormData((prev) => ({
        ...prev,
        course_id: selectedCourse.id,
        // mode: selectedCourse.mode,
      }));
    }

    // clear only after applying
    localStorage.removeItem("selectedCourseId");
    localStorage.removeItem("selectedMode");
  }
}, [courses]);




useEffect(() => {
  const fetchCourses = async () => {
    try {
      const res = await API.post("/content/courses"); // your backend API
            if (res.data.status) {
        const formatted = res.data.data
          .filter((course) => course.course_status === "Published") // ✅ only published
          .map((course) => ({
            ...course,
          }));

        setCourses(formatted);
            }
    } catch (err) {
      console.log("Error fetching courses", err);
    }
  };

  fetchCourses();
}, []);


  const [readonly, setReadonly] = useState(true);
  useEffect(() => {
    if (sessData.step >= 1) {
      setReadonly(true);
    }
  }, [sessData.step]);

  const date = new Date(sessData.dob);
  // Get day, month, and year
  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0"); // Month is 0-indexed
  const year = date.getUTCFullYear();
  // Format the date
  const dobN = `${day}-${month}-${year}`;

  //console.log('sessData',dobN)
  const [formData, setFormData] = useState({
    course_id: sessData.course_id ? sessData.course_id : "",
    fullname: sessData.fullname ? sessData.fullname : "",
    dob: sessData.dob ? dobN : "",
    gender: sessData.gender ? sessData.gender : "",
    contact_number: sessData.contact_number ? sessData.contact_number : "",
    email: sessData.email ? sessData.email : "",
    address: sessData.address ? sessData.address : "",
    github_id: sessData.github_id ? sessData.github_id : "",
    qualification: sessData.qualification ? sessData.qualification : "",
    university: sessData.university ? sessData.university : "",
    graduation_year: sessData.graduation_year ? sessData.graduation_year : "",
    specialization: sessData.specialization ? sessData.specialization : "",
    program_lang: sessData.program_lang ? sessData.program_lang : "",
    prior_project_intern: sessData.prior_project_intern
      ? sessData.prior_project_intern
      : "",
    project_brief: sessData.project_brief ? sessData.project_brief : "",
    interest_in: sessData.interest_in ? sessData.interest_in.split(",") : [],
    start_time: sessData.start_time ? sessData.start_time : "",
    mode: sessData.mode ? sessData.mode : "On-Site (Lucknow)",
    why_join: sessData.why_join ? sessData.why_join : "",
    declaration: sessData.declaration ? sessData.declaration : "",
  });

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [ setError] = useState("");

  const handleCheckboxChange = (field, value) => {
    setFormData((prev) => {
      const updated = prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value];
      return { ...prev, [field]: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.declaration) {
      alert("⚠️ Please accept the declaration before submitting.");
      return;
    }

    console.log('formData', formData);
    //return;
    try {
      formData.interest_in = formData.interest_in.toString();

      const payload = {
        ...formData,
        course_id: parseInt(formData.course_id),
        course_category: courseCategory,
        dob: formData.dob ? new Date(formData.dob).toISOString() : null,
        start_time: formData.start_time
          ? new Date(formData.start_time).toISOString()
          : null,
        declaration: formData.declaration ? 1 : 0, // if backend expects number
      };

      const res = await API.post("/auth/register", payload);
      //console.log('res', res);

if (res.data.status === false && res.data.message === "Contact number already exists") {
  setContactMessage({
    text: "Contact number already exists.",
    type: "error",
  });
  return;
}

      if (res.data.status) {
        toast.success(res.data.message);
        login(res.data);
          localStorage.removeItem("selectedMode");
          localStorage.removeItem("selectedCourseId");
        // save token and data in sessionStorage
        navigate("/Calender");
      }
    } catch (err) {
      console.log("err", err);

      setError(err.response?.data?.message || "Login failed");
    }

    //console.log("📌 Form Submitted Data:", formData);
  };




  // Email verify code New Dummy Data
  //  const [formData, setFormData] = useState({ email: "" });
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  
  const [emailMessage, setEmailMessage] = useState({ text: "", type: "" });
  const [otpSendMessage, setOtpSendMessage] = useState({ text: "", type: "" });
  const [otpVerifyMessage, setOtpVerifyMessage] = useState({ text: "", type: "" });
const handleCourseChange = (courseId) => {
  const id = Number(courseId);

  setFormData((prev) => ({
    ...prev,
    course_id: id,
  }));

  const selectedCourse = courses.find((c) => c.id === id);

  if (selectedCourse) {
    const cats = Array.isArray(selectedCourse.category)
      ? selectedCourse.category
      : selectedCourse.category.split(",").map((c) => c.trim());

    setCourseCategories(cats);
    setCourseCategory(""); // reset old selection
  } else {
    setCourseCategories([]);
    setCourseCategory("");
  }
};

    useEffect(() => {
    if (window.location.reload) {
      setFormData(prev => ({ 
        ...prev, 
        email: "" 
      }));
    }
  }, []);

  // Dummy email verify
  const handleVerifyEmail = async () => {

    if(!validateEmail(formData.email)) {
      setEmailMessage({
        text: "Enter valid email id.",
        type: "error",
      });
      return;
    }

    const userDetail = await API.post("/auth/user-detail", { email: formData.email });
    //console.log('userDetail', userDetail.data.status)
    if(userDetail.data.status) {
      setEmailMessage({
        text: "Email id already exist.",
        type: "error",
      });
      return;
    } else {
      setShowOtp(true);
      const res = await API.post("/auth/request-otp", {email: formData.email});        
        if (res.data.status) {
          setIsTimerRunning(true);
          setTimer(60);

          setEmailMessage({ text: "", type: "" });
          setOtpSendMessage({
            text: res.data.message,
            type: "success",
          });

          setOtpSendMessage({
            text: res.data.message,
            type: "success",
          });
        } else {
          setOtpSendMessage({
            text: res.data.message,
            type: "error",
          });
        }      
    }
  };

    // OTP Verify
    const handleVerifyOtp = async () => {
      if (otp.length !== 6) {
        setOtpVerifyMessage({
          text: "Please enter 6 digit OTP",
          type: "error",
        });
        return;
      }

      try {
        const res = await API.post("/auth/verify-otp", {
          email: formData.email,
          otp,
        });

        if (res.data.status) {
          setEmailVerified(true);
          setReadonly(false);

          toast.success(res.data.message);

          // clear previous messages
          setOtpVerifyMessage({ text: "", type: "" });
          setOtpSendMessage({ text: "", type: "" });
        } else {
          // Backend returned error explicitly
          setOtpVerifyMessage({
            text: res.data.message || "OTP verification failed",
            type: "error",
          });
          toast.error(res.data.message);
        }
      } catch (err) {
        // Backend error inside catch
        const msg = err.response?.data?.message || "Invalid OTP";

        setOtpVerifyMessage({
          text: msg,
          type: "error",
        });

        toast.error(msg);
      }
    };

      function validateEmail(email) {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
      }
      // OTP Timer Logic
    useEffect(() => {
      let interval = null;

      if (isTimerRunning && timer > 0) {
        interval = setInterval(() => {
          setTimer((prev) => prev - 1);
        }, 1000);
      } else if (timer === 0) {
        setIsTimerRunning(false);
      }

      return () => clearInterval(interval);
    }, [isTimerRunning, timer]);

    const [contactMessage, setContactMessage] = useState({ text: "", type: "" });
    const handleCheckContact = async (contact) => {
      if (!contact) {
        setContactMessage({ text: "", type: "" });
        return;
      }

      try {
        const res = await API.post("/auth/user-detail", {
          contact_number: contact,
        });

        if (res.data.status === false) {
          setContactMessage({
            text: "Contact number already exists.",
            type: "error",
          });
        } else {
          setContactMessage({
            text: "",
            type: "",
          });
        }
      } catch (error) {
        console.log(error);
      }
    };



  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white text-black w-full max-w-5xl mx-auto p-6 sm:p-10 rounded-2xl shadow-2xl space-y-10"
    >
      <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-black mb-4">
        Register for Bootcamp
      </h2>
      <p className="flex text-xl justify-center text-gray-700">
        Join our intensive program and kickstart your tech career today.
      </p>

      {/* Email Verification */}
      <section>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
          Email Verification
        </h3>

        {/* Email + Verify  New Code Strated*/}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <input
              type="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full sm:w-full md:w-[80%] lg:w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
              readOnly={emailVerified || sessData.step >= 1}
            />

             
            <button
              type="button"
              onClick={handleVerifyEmail}
              disabled={emailVerified || isTimerRunning}
              className={`text-white px-4 sm:px-6 py-2 rounded-lg transition-all
              w-full sm:w-auto justify-center ${
                emailVerified || isTimerRunning || (sessData !== undefined && sessData.step >= 1)
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600"
              }`}
            >
              {(emailVerified || (sessData !== undefined && sessData.step >= 1)) ? "Verified" : isTimerRunning ? `${timer} secs` : `Send OTP`}
            </button>
            
              
              
          

          {/* OTP Section — inline layout */}
          {showOtp && !emailVerified && (
            <>
              {/* OTP Input */}
              <input
                type="text"
                value={otp}
                maxLength={6}
                onChange={(e)=>setOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                className="w-full sm:w-full md:w-[80%] lg:w-[90%] flex-1 text-center border-b-2 border-gray-300 focus:border-orange-500 outline-none py-3 placeholder-gray-400 text-lg tracking-widest transition-colors duration-300"
              />
              <button
                type="button"
                onClick={handleVerifyOtp}
                className={`text-white px-4 sm:px-6 py-2 rounded-lg transition-all
                w-full sm:w-auto justify-center bg-orange-500 hover:bg-orange-600}`}
              >
                Verify
              </button>
            </>
          )}
          </div>
          {/* {/* Email + Verify  New Code End code*/} 
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <span className={emailMessage.type === "success" ? "text-green-600" : "text-red-600"}>{emailMessage.text}</span>
            <span className={otpSendMessage.type === "success" ? "text-green-600" : "text-red-600"}>{isTimerRunning && otpSendMessage.text}</span>
            <span className={otpVerifyMessage.type === "success" ? "text-green-600" : "text-red-600"}>{otpVerifyMessage.text}</span>
          </div>
      </section>


      <section>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
          Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                 {/* <select
            required
            value={formData.course_id}
            onChange={(e) => {
                handleCourseChange(e.target.value);

                const selectedCourse = courses.find(
                  c => c.id === Number(e.target.value)
                );

                setFormData(prev => ({
                  ...prev,
                  course_id: Number(e.target.value),
                  mode: selectedCourse ? selectedCourse.mode : "On-Site (Lucknow)",
                }));
              }}

            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2"
            disabled={readonly}
          >*/}

        <select
        required
        value={formData.course_id}
        onChange={(e) => {
          handleCourseChange(e.target.value);

          setFormData(prev => ({
            ...prev,
            course_id: Number(e.target.value),
          }));
        }}
         className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2"
        disabled={readonly}
      >

            <option value="" >
              -- Select Course --
            </option>

            {courses.map((course) => (
              <option key={course.id} value={Number(course.id)}>
                {course.title} ({course.mode})
              </option>
            ))}
          </select>
          <select
            required
            value={courseCategory}
            onChange={(e) => setCourseCategory(e.target.value)}
            disabled={!emailVerified || !formData.course_id}
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2"
          >
            <option value="">-- Select Category --</option>

            {courseCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>


          <input
            type="text"
            placeholder="Full Name"
            required
            value={formData.fullname}
            onChange={(e) =>
              setFormData({ ...formData, fullname: e.target.value })
            }
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            readOnly={readonly}
          />

          <select
            required
            value={formData.gender}
            onChange={(e) =>
              setFormData({ ...formData, gender: e.target.value })
            }
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            disabled={readonly}
          >
            <option value="">-- Select Gender --</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            type={sessData.dob ? "text" : "date"}
            required
            value={formData.dob}
            onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            readOnly={readonly}
          />
          <p>
          <input
            type="tel"
            placeholder="Contact Number"
            required
            value={formData.contact_number}
            onChange={(e) => setFormData({ ...formData, contact_number: e.target.value })}
            onBlur={() => handleCheckContact(formData.contact_number)}
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2"
          />
          {contactMessage.text && (
            <span className={contactMessage.type === "error" ? "text-red-600" : "text-green-600"}>
              {contactMessage.text}
            </span>
          )}
          </p>

          {/* Old code */}

          {/* <input
            type="email"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            readOnly={readonly}
          /> */}

          <textarea
            placeholder="Address"
            required
            value={formData.address}
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            readOnly={readonly}
          />

        </div>
      </section>


      {/* Education Details */}
      <section>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
          Education Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <select
            required
            value={formData.qualification}
            onChange={(e) =>
              setFormData({ ...formData, qualification: e.target.value })
            }
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            disabled={readonly}
          >
            <option value="">Current Qualification</option>
            <option value="B.Tech">B.Tech</option>
            <option value="BCA">BCA</option>
            <option value="MCA">MCA</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            placeholder="College / University"
            required
            value={formData.university}
            onChange={(e) =>
              setFormData({ ...formData, university: e.target.value })
            }
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            readOnly={readonly}
          />

          <input
            type="text"
            placeholder="Year of Graduation"
            required
            value={formData.graduation_year}
            onChange={(e) =>
              setFormData({ ...formData, graduation_year: e.target.value })
            }
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            readOnly={readonly}
          />

          <input
            type="text"
            placeholder="Specialization / Branch"
            required
            value={formData.specialization}
            onChange={(e) =>
              setFormData({ ...formData, specialization: e.target.value })
            }
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            readOnly={readonly}
          />
        </div>
      </section>

      {/* Technical Skills */}
      <section>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
          Technical Skills
        </h3>
        <textarea
          placeholder="Programming Languages Known"
          required
          value={formData.program_lang}
          onChange={(e) =>
            setFormData({ ...formData, program_lang: e.target.value })
          }
          className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
          disabled={readonly}
        />

        {/* Interested In */}
        <p className="text-gray-800 font-medium mb-3">Interested In</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-x-8 text-gray-900">
          {[
            "Front-end Development",
            "Back-end Development",
            "Fullstack Development",
            "App Development",
          ].map((item) => (
            <label key={item} className="flex items-center gap-2">
              <input
                type="checkbox"
                className="w-4 h-4 accent-orange-600 cursor-pointer"
                checked={formData.interest_in.includes(item)}
                onChange={() => {
                  // ❗only one selection allowed
                  if (formData.interest_in.includes(item)) {
                    handleCheckboxChange("interest_in", ""); // unselect
                  } else {
                    handleCheckboxChange("interest_in", item); // select one only
                  }
                }}
                disabled={readonly}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <h1 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            Prior Project/Internship Experience:
          </h1>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="prior_project_intern"
              value="Yes"
              required
              checked={formData.prior_project_intern === "Yes"}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  prior_project_intern: e.target.value,
                })
              }
              disabled={readonly}
            />
            Yes
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="prior_project_intern"
              value="No"
              required
              checked={formData.prior_project_intern === "No"}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  prior_project_intern: e.target.value,
                })
              }
              readOnly={readonly}
            />
            No
          </label>
        </div>
        {formData.prior_project_intern === "Yes" && (
          <textarea
            placeholder="If Yes, Briefly Describe"
            required
            value={formData.project_brief}
            onChange={(e) =>
              setFormData({ ...formData, project_brief: e.target.value })
            }
            className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
            readOnly={readonly}
          />
        )}
      </section>

      {/* Program Details */}
      <section>
        <p className="mt-6 font-semibold">Mode: On-Site (Lucknow)</p>
        <h1 className="text-md sm:text-lg font-semibold mb-2 mt-5">
          Why Do You Want to Join BuildUp Bootcamp
        </h1>
        <textarea
          placeholder="Why Do You Want to Join BuildUp Bootcamp?"
          required
          value={formData.why_join}
          onChange={(e) =>
            setFormData({ ...formData, why_join: e.target.value })
          }
          className="w-full border-b-2 border-gray-300 focus:border-orange-500 outline-none py-2 placeholder-gray-400 transition-colors duration-300"
          disabled={readonly}
        />
      </section>

      {/* Declaration */}
      <section className="bg-gray-100 rounded-lg">
        <label className="flex items-start gap-2">
          <input
            type="checkbox"
            required
            checked={formData.declaration}
            onChange={(e) =>
              setFormData({
                ...formData,
                declaration: e.target.checked ? 1 : 0,
              })
            }
            disabled={readonly}
            className="h-6 w-4"
          />
          <span className="text-sm sm:text-base">
            I agree to the <span className="text-orange-500">Terms and Conditions </span>and <span className="text-orange-500">Privacy Policy*</span>
          </span>
        </label>
      </section>

      {/* Submit */}
      {readonly ? (
        <></>
      ) : (
        <button
          type="submit"
          className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition-all"
        >
          Submit
        </button>
      )}
    </form>
  );
}

export default Registration;
