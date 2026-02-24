// import React, { createContext, useState, useEffect } from "react";
// import API from "../api";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [userData, setUserData] = useState(null);
//   const [token, setToken] = useState(null);

//   // Load user if token exists
//   useEffect(() => {
//     const sessToken = sessionStorage.getItem("token");
//     const sessUserData = sessionStorage.getItem("userData");
//     if (sessToken) {
//       setToken(sessToken); // ideally decode JWT for user info
//       setUserData(sessUserData);
//     }
//   }, []);

//   const login = async (loginData) => {
//     sessionStorage.setItem("token", loginData.token);
//     const userData = loginData.data;
//     //console.log('UserData authcontext', userData);
//     sessionStorage.setItem("userData", JSON.stringify(userData));
//     setUserData(JSON.stringify(userData));
//     setToken(loginData.token)
//     sessUserData({email: userData.email});
//   };

//   const logout = () => {
//     sessionStorage.removeItem("token");
//     sessionStorage.removeItem("userData");
//     setToken(null);
//     setUserData(null);
//     window.location = '/';
//   };

//   const logoutAdmin = () => {
//     sessionStorage.removeItem("token");
//     sessionStorage.removeItem("userData");
//     setToken(null);
//     setUserData(null);
//     window.location = '/admin';
//   };

//   const sessUserData = async (obj) => {
//     //console.log('obj authcontext', obj);
//     const userDetail = await API.post("/auth/user-detail", obj);
//     const userData1 = userDetail.data.data;
//     //console.log('sessUserData authcontext', userData1);
//     if(userData1) {
//       sessionStorage.removeItem("userData");
//       setUserData(null);
//       sessionStorage.setItem("userData", JSON.stringify(userData1));
//       setUserData(userData1);
//     }
//   };

//   const dashBoard = async () => {
//     const steps = {0: "/", 1: "/registration", 2: "/Calender", 3: "/online-test", 4: "/interview", 5: "/payment", 6: "/offer-letter"};
//       //console.log('loginUserData', loginUserData.step+1); return
//     const sessData = (sessionStorage.length > 0) ? JSON.parse(sessionStorage.userData) : {};
//     let redirectStep = sessData.step;
//     if(redirectStep < 6) {
//       redirectStep += 1;
//     }
//     window.location = steps[redirectStep];
//   };

//   return (
//     <AuthContext.Provider 
//   value={{ 
//     token, 
//     userData,  // 🔥 ADD THIS
//     login, 
//     logout, 
//     sessUserData, 
//     dashBoard, 
//     logoutAdmin 
//   }}
// >

//       {children}
//     </AuthContext.Provider>
//   );
// };


import React, { createContext, useState, useEffect } from "react";
import API from "../api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [userData, setUserData] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // 🔥 important

  // 🔥 Load user from sessionStorage on app start
  useEffect(() => {
    const sessToken = sessionStorage.getItem("token");
    const sessUser = sessionStorage.getItem("userData");

    if (sessToken && sessUser) {
      setToken(sessToken);
      setUserData(JSON.parse(sessUser)); // always object
    }

    setLoading(false); // done loading
  }, []);

  // 🔥 Login
  const login = async (loginData) => {
    const userInfo = loginData.data;

    sessionStorage.setItem("token", loginData.token);
    sessionStorage.setItem("userData", JSON.stringify(userInfo));

    setToken(loginData.token);
    setUserData(userInfo);

    // optional fresh user data fetch
    if (userInfo?.email) {
      await refreshUser({ email: userInfo.email });
    }
  };

  // 🔥 Refresh user details
  const refreshUser = async (obj) => {
    try {
      const res = await API.post("/auth/user-detail", obj);
      const updatedUser = res.data.data;

      if (updatedUser) {
        sessionStorage.setItem("userData", JSON.stringify(updatedUser));
        setUserData(updatedUser);
      }
    } catch (error) {
      console.error("User refresh failed:", error);
    }
  };

  // 🔥 Logout (Frontend User)
  const logout = () => {
    sessionStorage.clear();
    setToken(null);
    setUserData(null);
    window.location.href = "/";
  };

  // 🔥 Logout (Admin)
  const logoutAdmin = () => {
    sessionStorage.clear();
    setToken(null);
    setUserData(null);
    window.location.href = "/admin";
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        userData,
        loading,
        login,
        logout,
        logoutAdmin,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
