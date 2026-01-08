"use client";

import { login } from "@/app/(root)/login/action/login";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), {
  ssr: false,
});

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";
  const [captchaKey, setCaptchaKey] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCaptchaKey((prevKey) => prevKey + 1);

    const savedEmail = localStorage.getItem("rememberedEmail");
    const savedPassword = localStorage.getItem("rememberedPassword");

    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
    if (savedPassword) {
      setPassword(savedPassword);
    }
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    if (!captchaToken) {
      alert("Please complete the CAPTCHA");
      setLoading(false);
      return;
    }

    const result = await login(email, password, captchaToken);

    if (result.status === 200) {
      toast.success(result.message);

      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
        localStorage.setItem("rememberedPassword", password); // Not secure
      } else {
        localStorage.removeItem("rememberedEmail");
        localStorage.removeItem("rememberedPassword");
      }

      window.location.href = "/admin";
    } else {
      toast.error(result.message);
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">
          Email<span className="text-red-600">*</span>
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="input input-bordered w-full"
          required
        />
      </div>
      <div className="mb-4 relative">
        <label className="block text-gray-700 mb-2">
          Password<span className="text-red-600">*</span>
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="input input-bordered w-full pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-gray-700 mr-3"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <label className="flex items-center">
          <input
            type="checkbox"
            className="checkbox mr-2"
            checked={rememberMe}
            onChange={() => setRememberMe(!rememberMe)}
          />
          <span>Ingat saya</span>
        </label>
        <a href="#" className="text-blue-600 hover:underline">
          Lupa password?
        </a>
      </div>
      {siteKey ? (
        <ReCAPTCHA
          sitekey={siteKey}
          onChange={(token) => setCaptchaToken(token)}
          key={captchaKey}
          className="my-5 w-full"
        />
      ) : (
        <div className="skeleton w-full h-20 my-5 rounded-md"></div>
      )}

      <button type="submit" className="btn btn-primary w-full">
        {loading ? (
          <span className="loading loading-spinner loading-xs"></span>
        ) : (
          "Masuk"
        )}
      </button>
    </form>
  );
}
