// import React, { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../../api";
// import { Link } from "react-router-dom";
// import { AuthContext } from "../../context/AuthContext";

// // ✅ lucide icons
// import { Eye, EyeOff } from "lucide-react";

// const Login = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   // ✅ show/hide password
//   const [showPassword, setShowPassword] = useState(false);

//   const [userData, setUserData] = useState({});
//   const { login } = useContext(AuthContext);

//   const location = {
//     1: "/admin/dashboard",
//     2: "/admin/student/dashboard",
//     3: "/admin/mentor/mentor-dashboard",
//     4: "/admin/employer/employer-dashboard",
//     5: "/admin/hr",
//     6: "/admin/counsellor/counsellor-dashboard",
//     7: "/admin/coordinator/dashboard",
//     8: "/admin/pm",
//     10: "/admin/internshipstudent/dashboard",
//   };

//  const handleLogin = async (e) => {
//   e.preventDefault();

//   const signinData = await API.post("/auth/login", { email, password });

//   if (signinData.data.status) {
//     login(signinData.data);

//     const roleId = signinData.data.data.role_id;

//     navigate(location[roleId]);  // ✅ NO REFRESH
//   }
// };

//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-100">
//       <form
//         onSubmit={handleLogin}
//         className="bg-white p-8 rounded shadow-md w-full max-w-md"
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>

//         {error && <p className="text-red-500 mb-4">{error}</p>}

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="w-full p-3 mb-4 border rounded"
//           required
//         />

//         {/* ✅ Password Field with Eye Icon */}
//         <div className="relative mb-4">
//           <input
//             type={showPassword ? "text" : "password"}
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full p-3 pr-12 border rounded"
//             required
//           />

//           <button
//             type="button"
//             onClick={() => setShowPassword(!showPassword)}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
//           >
//             {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//           </button>
//         </div>

//         <div className="mb-4">
//           <Link to="/forgot-password" className="text-blue-600 hover:underline">
//             Forgot Password?
//           </Link>
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-orange-600 text-white py-3 rounded hover:bg-orange-700 transition"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;


import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../api";
import { AuthContext } from "../../context/AuthContext";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      if (!response.data.status) {
        setError(response.data.message || "Login failed");
        return;
      }

      // 🔥 Save user in context
      login(response.data);

      const roleId = Number(response.data.data.role_id);
      const step = Number(response.data.data.step ?? 0);

      // 🔥 Student
      if (roleId === 2) {
        navigate(
          step >= 6
            ? "/admin/student/dashboard"
            : "/payment",
          { replace: true }
        );
        return;
      }

      // 🔥 Internship Student
      if (roleId === 10) {
        navigate(
          step >= 6
            ? "/admin/internshipstudent/dashboard"
            : "/internship/payment",
          { replace: true }
        );
        return;
      }

      // 🔥 Other Roles
      const routes = {
        1: "/admin/dashboard",
        3: "/admin/mentor/mentor-dashboard",
        4: "/admin/employer/employer-dashboard",
        5: "/admin/hr",
        6: "/admin/counsellor/counsellor-dashboard",
        7: "/admin/coordinator/dashboard",
        8: "/admin/pm",
      };

      if (routes[roleId]) {
        navigate(routes[roleId], { replace: true });
      }

    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 border rounded"
          required
        />

        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 pr-12 border rounded"
            required
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <div className="mb-4">
          <Link to="/forgot-password" className="text-blue-600 hover:underline">
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-3 rounded hover:bg-orange-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
