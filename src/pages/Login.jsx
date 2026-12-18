import React, { useState } from "react";
import {
  getAuth,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { useDispatch } from "react-redux";
import { activeuser } from "../slices/activeuserSlice";

const Icon = ({ children, className = "h-4 w-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "90%",
  maxWidth: 400,
  bgcolor: "white",
  borderRadius: "16px",
  boxShadow: 24,
  p: 3,
  outline: "none",
};

const Login = () => {
  const auth = getAuth();
  const dispatch=useDispatch()
  const navigate = useNavigate();
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [resetemail, setResetEmail] = useState("");

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleLogin = () => {
    if (!email) {
      toast.error("enter your email");
    } else if (!emailRegex.test(email)) {
      toast.error("enter Valid email");
    }
    if (!password) {
      toast.error("enter your password");
    }
    if (email && emailRegex.test(email) && password) {
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          console.log(userCredential.user);
          dispatch(activeuser(userCredential.user))
          localStorage.setItem("userinfo",JSON.stringify(userCredential.user))


          if (userCredential.user.emailVerified) {
            toast.success("Login Successful");
            setTimeout(() => {
              navigate("/home/dashboard");
            }, 1000);
          } else {
            toast.error("Verify your Email");
          }
        })
        .catch((error) => {
          const errorCode = error.code;
          console.log(errorCode);
          if (errorCode.includes("auth/invalid-credential")) {
            toast.error("Invalid Credential");
          }
        });
    }
  };

  const handleSent = () => {
    if (!resetemail) {
      toast.error("enter your email");
    } else if (!emailRegex.test(resetemail)) {
      toast.error("enter Valid email");
    } else {
      sendPasswordResetEmail(auth, resetemail)
        .then(() => {
          toast.success("Check your email for Reset Password");
          setOpen(false);
        })
        .catch((error) => {
          const errorCode = error.code;
          console.log(errorCode);
        });
    }
  };






  
   

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[400px]">
        {/* Logo + heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-md shadow-indigo-200">
            <Icon className="h-6 w-6 text-white">
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </Icon>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Welcome back to PulseTask
          </h1>
          <p className="mt-2 max-w-[320px] text-xs leading-relaxed text-slate-500">
            Sign in with your account to manage projects, tasks, and real-time
            team comments.
          </p>
        </div>

        {/* Card */}
        <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-[11px] font-semibold text-slate-900"
              >
                Email address
              </label>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
                <Icon className="h-4 w-4 text-slate-400">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </Icon>
                <input
                  id="email"
                  type="email"
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.rivera@campus.edu"
                  className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-[11px] font-semibold text-slate-900"
                >
                  Password
                </label>
                <p
                  onClick={handleOpen}
                  className="cursor-pointer text-[10px] font-medium text-indigo-600 hover:underline"
                >
                  Forgot password?
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
                <Icon className="h-4 w-4 text-slate-400">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </Icon>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <Icon>
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <path d="m1 1 22 22" />
                    </Icon>
                  ) : (
                    <Icon>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </Icon>
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="button"
              onClick={handleLogin}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.99]"
            >
              Sign in to workspace
              <Icon className="h-3.5 w-3.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </Icon>
            </button>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
            New to PulseTask?{" "}
            <Link to="/" className="font-medium text-indigo-600 hover:underline">
              Create an account
            </Link>
          </div>
        </div>
      </div>

      <Toaster />

      {/* Forgot password modal */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          <h2
            id="modal-modal-title"
            className="text-lg font-bold text-slate-900"
          >
            Forgot password
          </h2>
          <p
            id="modal-modal-description"
            className="mt-1 text-xs text-slate-500"
          >
            Enter your email and we'll send you a link to reset your password.
          </p>

          <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
            <Icon className="h-4 w-4 text-slate-400">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </Icon>
            <input
              type="email"
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="alex.rivera@campus.edu"
              className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 outline-none"
            />
          </div>

          <div className="mt-4 flex gap-x-3">
            <button
              type="button"
              onClick={handleSent}
              className="flex-1 rounded-lg bg-indigo-600 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              Send
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 rounded-lg border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default Login;