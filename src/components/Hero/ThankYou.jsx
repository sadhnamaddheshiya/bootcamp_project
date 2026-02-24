import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ThankYou = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get the data from navigation state
  const { fullname, email } = location.state || {};

  // If user directly opens this page (without registration)
  if (!fullname) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center">
        <h1 className="text-3xl font-bold text-amber-600 mb-4">
          Oops! No Registration Data
        </h1>
        <p className="text-gray-700 mb-4">
          It looks like you haven’t registered yet.
        </p>
        <button
          onClick={() => navigate("/seminar-register")}
          className="bg-amber-600 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition-all"
        >
          Go to Registration
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4">
      <h1 className="text-4xl font-bold text-amber-600 mb-4">
        Thank You, {fullname.split(" ")[0]}! 🎉
      </h1>
      <p className="text-lg text-gray-700">
        Your registration has been successfully completed.
      </p>
      <p className="text-gray-600 mt-2">
        A confirmation email and seminar pass have been sent to:
      </p>
      <p className="text-gray-800 font-semibold">{email}</p>

      <button
        onClick={() => navigate("/")}
        className="mt-8 bg-amber-600 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition-all"
      >
        Back to Home
      </button>
    </div>
  );
};

export default ThankYou;