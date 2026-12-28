import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import axios from "axios";
import { serverUrl } from "../config/api";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function LoginModel({ open, onClose }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleAuth = async () => {
    try {
      setError("");
      setLoading(true);
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const { data } = await axios.post(
        `${serverUrl}/api/auth/google`,
        {
          name: user.displayName || "User",
          email: user.email || "",
          avatar: user.photoURL || "",
        },
        { withCredentials: true },
      );
      dispatch(setUserData(data));
      onClose();
    } catch (err) {
      console.log(err);
      setError(
        err?.response?.data?.message ||
          (!err?.response && err?.message === "Network Error"
            ? `Cannot reach server at ${serverUrl}. Start the backend server (nodemon index.js) and try again.`
            : err?.message) ||
          "Google login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 backdrop-blur-xl px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 60 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 40 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative w-full max-w-md p-px rounded-3xl bg-linear-to-br from-purple-500/40 via-blue-500/30 to-transparent"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-3xl bg-[#0b0b0b] border border-white/10 shadow-[0_30px_120px_rgba(0,0,0,0.8)] overflow-hidden ">
              <motion.div
                animate={{ opacity: [0.25, 0.4, 0.25] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute -top-32 -left-32 w-80 h-80 bg-purple-500/30 blur-[140px]"
              />
              <motion.div
                animate={{ opacity: [0.25, 0.4, 0.25] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-500/30 blur-[140px]"
              />
              <button
                className="absolute top-5 right-5 z-20 text-zinc-400 hover:text-white transition text-lg "
                onClick={onClose}
              >
                X
              </button>

              <div className="relative px-8 pt-14 pb-10 text-center">
                <h1 className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
                  AI-powered website builder{" "}
                </h1>
                <h2 className="text-3xl font-semibold leading-tight mb-3 space-x-2">
                  <span>Welcome to</span>
                  <span className="bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    GenWeb.ai{" "}
                  </span>
                </h2>

                <motion.button
                  whileHover={!loading ? { scale: 1.04 } : {}}
                  whileTap={!loading ? { scale: 0.96 } : {}}
                  disabled={loading}
                  onClick={handleGoogleAuth}
                  className="group relative w-full h-13 rounded-xl bg-white text-black font-semibold shadow-xl overflow-hidden disabled:opacity-60"
                >
                  <div className="relative flex items-center justify-center gap-3">
                    <img
                      src="https://www.svgrepo.com/show/303108/google-icon-logo.svg"
                      alt="google"
                      className="h-5 w-5"
                    />
                    {loading ? "Signing in..." : "Continue with Google"}
                  </div>
                </motion.button>
                {error && (
                  <p className="mt-4 text-xs text-red-400">{error}</p>
                )}
                <div className="flex items-center gap-4 my-10">
                  <div className="h-px flex-1 bg-white/10" />
                  <span className="text-xs text-zinc-500 tracking-wide">
                    Secure Login
                  </span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  By continuing, you agree to our{" "}
                  <span className="underline cursor-pointer hover:text-zinc-300">
                    Terms of Services
                  </span>{" "}
                  and{" "}
                  <span className="underline cursor-pointer hover:text-zinc-300">
                    Privacy Policy
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoginModel;
