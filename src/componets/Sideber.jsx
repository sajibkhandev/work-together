import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import toast from "react-hot-toast";
import {
  FaRegCircleCheck,
  FaTableCellsLarge,
  FaRegFolderOpen,
  FaUserGroup,
  FaUserPlus,
  FaRegCircleUser,
  FaArrowRightFromBracket,
} from "react-icons/fa6";
import { useDispatch,  } from 'react-redux'
import { activeuser } from '../slices/activeuserSlice'

const Sidebar = () => {

  const location=useLocation()
  console.log(location.pathname.replace("/home",""));
  
  const auth = getAuth();
  
  const navigate = useNavigate();
  const dispatch=useDispatch()

  const [active, setActive] = useState("dashboard");

  const handleLogout = () => {
    signOut(auth).then(() => {
      toast.success("Logout Successful");
      navigate("/login");
      dispatch(activeuser(null))
       localStorage.removeItem("userinfo")
    });
  };

  const activeClass =
    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] bg-indigo-50 text-indigo-700 font-semibold";
  const normalClass =
    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-slate-600 hover:bg-slate-50";

  return (
    <div className="flex h-screen w-60 flex-col border-r border-slate-100 bg-white px-3 py-4">
      <div className="flex items-center gap-2.5 px-2 pb-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
          <FaRegCircleCheck className="text-white" />
        </div>
        <p className="text-[15px] font-bold text-slate-900">PulseTask</p>
      </div>

      <div className="flex flex-col gap-1">
        <Link
          to="/home/dashboard"
          onClick={() => setActive("dashboard")}
          className={active == "dashboard" ? activeClass : normalClass}
        >
          <FaTableCellsLarge />
          <p className="flex-1">Dashboard</p>
        </Link>

        <Link
          to="/home/myproject"
          onClick={() => setActive("projects")}
          className={active == "projects" ? activeClass : normalClass}
        >
          <FaRegFolderOpen />
          <p className="flex-1">My Projects</p>
        </Link>

        <Link
          to="/home/teammember"
          onClick={() => setActive("members")}
          className={active == "members" ? activeClass : normalClass}
        >
          <FaUserGroup />
          <p className="flex-1">Team Members</p>
        </Link>

        <Link
          to="/home/teamrequest"
          onClick={() => setActive("requests")}
          className={active == "requests" ? activeClass : normalClass}
        >
          <FaUserPlus />
          <p className="flex-1">Team Requests</p>
          <span className="rounded-full bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600">
            2
          </span>
        </Link>

        <Link
          to="/home/profile"
          onClick={() => setActive("profile")}
          className={active == "profile" ? activeClass : normalClass}
        >
          <FaRegCircleUser />
          <p className="flex-1">Profile</p>
        </Link>
      </div>

      <div className="mt-auto border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2.5 px-2">
          <img
            className="h-8 w-8 rounded-full object-cover"
            src={auth.currentUser?.photoURL}
            alt=""
          />
          <div>
            <p className="text-xs font-semibold text-slate-900">
              {auth.currentUser?.displayName}
            </p>
            <p className="text-[10px] text-slate-500">
              {auth.currentUser?.email}
            </p>
          </div>
        </div>

        <p
          onClick={handleLogout}
          className="mt-3 flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-semibold text-red-600 hover:bg-red-50"
        >
          <FaArrowRightFromBracket />
          Logout
        </p>
      </div>
    </div>
  );
};

export default Sidebar;