import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Interview() {
  if(sessionStorage.length === 0) {
    window.location = '/';
  }
  const sessData = JSON.parse(sessionStorage.userData);
  ////console.log('sessData Interview',sessionStorage)
  const [readonly, setReadonly] = useState(false);
    useEffect(() => {
      if(sessData.step >= 4) {
        setReadonly(true);
      }
    }, [sessData.step])

  const navigate = useNavigate();
  const [selectedSlot, setSelectedSlot] = useState(null);

  // helper function -> date ko "YYYY-MM-DD" format me banane ke liye
  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  // aaj ki date se agle 4 din ke slots banao
  const today = new Date();
  const slots = Array.from({ length: 2 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return [
      { id: `${i}-1`, date: formatDate(d), time: "10:00 AM" },
      { id: `${i}-2`, date: formatDate(d), time: "2:00 PM" },
      { id: `${i}-3`, date: formatDate(d), time: "4:00 PM" },
    ];
  }).flat();

  const handleConfirm = () => {
    if (selectedSlot) {
      // future me yaha API call karke slot save kar sakte ho
      navigate("/payment");
    } else {
      alert("Please select a slot before proceeding!");
    }
  };

  return (
   <div className="flex justify-center items-center px-4 sm:px-6 lg:px-8 ">
  <div className="bg-white  text-black w-full max-w-2xl rounded-2xl shadow-2xl text-center p-6 sm:p-8 md:p-10 space-y-4 sm:space-y-6">
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-500">
      Congratulations
    </h2>

    {(readonly) ? (
      <>
        <h1 className="text-lg sm:text-xl md:text-xl font-bold text-amber-700">
          You have successfully completed the interview process.
        </h1>
      </>
    ) : (
      <>Thank you for completing the test. Our executive will contact you soon for a face-to-face interview..</>
    )}
      {/*
      <p className="text-gray-600">Choose a suitable date and time for your interview</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {slots.map((slot) => (
          <div
            key={slot.id}
            onClick={() => setSelectedSlot(slot.id)}
            className={`cursor-pointer border rounded-xl p-4 text-center shadow-sm transition-all 
              ${
                selectedSlot === slot.id
                  ? "border-orange-600 bg-amber-50"
                  : "border-gray-300 bg-white hover:bg-gray-50"
              }`}
          >
            <p className="font-semibold">{slot.date}</p>
            <p className="text-gray-700">{slot.time}</p>
          </div>
        ))}
      </div>

      <button
        onClick={handleConfirm}
        className="w-full bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold mt-4 hover:bg-amber-700 transition"
      >
        Confirm & Proceed to Payment
      </button>
      */}
    </div>
    </div>
  );
}

export default Interview;
