import React, { useState } from "react";
import {
  getAuth,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";

import { getDatabase, push, ref, set } from "firebase/database";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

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

const Registration = () => {
  const auth = getAuth();
  const db = getDatabase();

  const navigate = useNavigate();

  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");

  const [usernameerror, setUserNameError] = useState("");
  const [emailerror, setEmailError] = useState("");
  const [passworderror, setPasswordError] = useState("");
  const [confirmpassworderror, setConfirmPasswordError] = useState("");

  const handleUsername = (e) => {
    setUserName(e.target.value);
    setUserNameError("");
  };
  const handleEmail = (e) => {
    setEmail(e.target.value);
    setEmailError("");
  };
  const handlePassword = (e) => {
    setPassword(e.target.value);
    setPasswordError("");
  };
  const handleConfirmPasword = (e) => {
    setConfirmPassword(e.target.value);
    setConfirmPasswordError("");
  };

  const handleSignup = () => {
    if (!username) {
      setUserNameError("Enter your Full name");
    }
    if (!email) {
      setEmailError("Enter your Email");
    } else if (!emailRegex.test(email)) {
      setEmailError("Enter valid Email");
    }
    if (!password) {
      setPasswordError("Enter your password");
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
    }
    if (!confirmpassword) {
      setConfirmPasswordError("Enter your confirm password");
    } else if (password != confirmpassword) {
      setConfirmPasswordError("Password doesn't match");
    }

    if (
      username &&
      email &&
      emailRegex.test(email) &&
      password &&
      password.length >= 6 &&
      confirmpassword &&
      password == confirmpassword
    ) {
      setConfirmPasswordError("");

      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          sendEmailVerification(auth.currentUser);

          console.log(userCredential.user);

          updateProfile(auth.currentUser, {
            displayName: username,
            photoURL:
              "https://thumbs.dreamstime.com/b/d-icon-avatar-cartoon-boy-glasses-smiling-wearing-yellow-sweater-concept-happiness-warmth-344043680.jpg",
          }).then(() => {
            toast.success("Registration Successful");

            set(push(ref(db, "allusers/" )), {
              name: userCredential.user.displayName,
              email: userCredential.user.email,
              profile:userCredential.user.photoURL,
              
              
            });

            setTimeout(() => {
              navigate("/login");
            }, 1000);
          });
        })
        .catch((error) => {
          const errorCode = error.code;

          if (errorCode.includes("auth/email-already-in-use")) {
            toast.error("Account Existed");
          }
        });
    }
  };

  const fieldWrap =
    "flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100";
  const inputCls =
    "w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 outline-none";
  const labelCls = "mb-1.5 block text-[11px] font-semibold text-slate-900";
  const errorCls =
    "mt-1.5 rounded-md bg-red-50 px-3 py-1.5 text-xs text-red-600";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[380px]">
        {/* Logo + heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-md shadow-indigo-200">
            <Icon className="h-6 w-6 text-white">
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </Icon>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Create your PulseTask account
          </h1>
          <p className="mt-2 max-w-[300px] text-xs leading-relaxed text-slate-500">
            Join your team, create project boards, and track tasks together in
            real time.
          </p>
        </div>

        {/* Card */}
        <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="space-y-4">
            {/* Full name */}
            <div>
              <label htmlFor="name" className={labelCls}>
                Full name
              </label>
              <div className={fieldWrap}>
                <Icon className="h-4 w-4 text-slate-400">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </Icon>
                <input
                  id="name"
                  type="text"
                  onChange={handleUsername}
                  placeholder="Alex Rivera"
                  className={inputCls}
                />
              </div>
              {usernameerror && <p className={errorCls}>{usernameerror}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelCls}>
                Email address
              </label>
              <div className={fieldWrap}>
                <Icon className="h-4 w-4 text-slate-400">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </Icon>
                <input
                  id="email"
                  type="email"
                  onChange={handleEmail}
                  placeholder="alex.rivera@campus.edu"
                  className={inputCls}
                />
              </div>
              {emailerror && <p className={errorCls}>{emailerror}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className={labelCls}>
                Password
              </label>
              <div className={fieldWrap}>
                <Icon className="h-4 w-4 text-slate-400">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </Icon>
                <input
                  id="password"
                  type="password"
                  onChange={handlePassword}
                  placeholder="At least 6 characters"
                  className={inputCls}
                />
              </div>
              {passworderror && <p className={errorCls}>{passworderror}</p>}
            </div>

            {/* Confirm password */}
            <div>
              <label htmlFor="confirmPassword" className={labelCls}>
                Confirm password
              </label>
              <div className={fieldWrap}>
                <Icon className="h-4 w-4 text-slate-400">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                  <path d="M12 7v5l4 2" />
                </Icon>
                <input
                  id="confirmPassword"
                  type="password"
                  onChange={handleConfirmPasword}
                  placeholder="Re-enter your password"
                  className={inputCls}
                />
              </div>
              {confirmpassworderror && (
                <p className={errorCls}>{confirmpassworderror}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="button"
              onClick={handleSignup}
              className="w-full rounded-lg bg-indigo-600 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.99]"
            >
              Create account
            </button>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-indigo-600 hover:underline"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>

      <Toaster />
    </div>
  );
};

export default Registration;
