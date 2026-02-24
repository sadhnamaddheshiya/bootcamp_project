import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import ChangePassword from "../Admin/ChangePassword";

const DropdownCard = ({ setIsDDOpen }) => {
  const { logout, dashBoard } = useContext(AuthContext);
  const [showChangePass, setShowChangePass] = useState(false);

  return (
    <div className="absolute mt-2 right-0 z-[200] w-48 sm:w-56 md:w-60 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
      <ul className="flex flex-col">
        <li
          key={0}
          className="p-3 text-gray-700 hover:text-black cursor-pointer text-sm sm:text-base"
          onClick={dashBoard}
        >
          Dashboard
        </li>
        <li
          key={2}
          className="p-3 text-gray-700 hover:text-black cursor-pointer text-sm sm:text-base"
          onClick={() => setShowChangePass(true)}
        >
          Change Password
        </li>
        <li
          key={1}
          className="p-3 text-gray-700 hover:text-black cursor-pointer text-sm sm:text-base"
          onClick={logout}
        >
          Sign Out
        </li>
      </ul>

      {/* ChangePassword modal */}
      {showChangePass && (
        <ChangePassword onClose={() => setShowChangePass(false)} />
      )}
    </div>
  );
};

export default DropdownCard;
