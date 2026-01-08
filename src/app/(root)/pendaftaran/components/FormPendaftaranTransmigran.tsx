"use client";

import { cekEmail } from "@/app/(root)/pendaftaran/actions/cek-email";
import { RegisterAccountTransmigranValidation } from "@/schemas/pendaftaran-akun-transmigran/validationSchema";
import { CountUser } from "@/types/users";
import useStateWithStorage from "@/utils/UseStateWithStorage";
import { useState } from "react";
import { FaRegEye } from "react-icons/fa6";
import { toast } from "react-toastify";
import { z } from "zod";

interface FormPendaftaranTransmigranProps {
  nextStep: () => void;
}

const FormPendaftaranTransmigran: React.FC<FormPendaftaranTransmigranProps> = ({
  nextStep,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [noTelepon, setNoTelepon] = useStateWithStorage<string>(
    "regist_no_telepon",
    ""
  );
  const [email, setEmail] = useStateWithStorage<string>("regist_email", "");
  const [password, setPassword] = useStateWithStorage<string>(
    "regist_password",
    ""
  );
  const [confirmPassword, setConfirmPassword] = useStateWithStorage<string>(
    "regist_confirm_password",
    ""
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const formValues = {
      no_telepon: formData.get("no_telepon"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirm_password: formData.get("confirm_password"),
    };

    try {
      RegisterAccountTransmigranValidation.parse(formValues);

      const checkEmail = await cekEmail(formValues.email as string);

      if (checkEmail.status == 200) {
        const data = checkEmail.data as CountUser;
        if (data.count > 0) {
          toast.error("Mohon maaf email sudah terdaftar");
          return;
        }
      } else {
        toast.error(checkEmail.status);
        return;
      }

      setNoTelepon(formValues.no_telepon as string);
      setEmail(formValues.email as string);
      setPassword(formValues.password as string);
      setConfirmPassword(formValues.confirm_password as string);

      nextStep();
    } catch (err) {
      if (err instanceof z.ZodError) {
        err.errors.map((e) => toast.error(e.message));
      }
    }
  };

  return (
    <div className="mx-auto p-8 bg-white mt-8">
      <h2 className="text-[30px] font-semibold mb-6">
        Pendaftaran Akun SIBARDUKTRANS
      </h2>

      <form className="grid gap-4 md:w-3/4 sm:w-full" onSubmit={handleSubmit}>
        {/* Phone Number */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">
            No Telepon<span className="text-red-500">*</span>
          </label>
          <label className="input input-bordered flex items-center gap-2">
            +62
            <input
              type="tel"
              className="grow border-l-[2px] pl-2"
              name="no_telepon"
              value={noTelepon}
              onChange={(e) => setNoTelepon(e.target.value)}
            />
          </label>
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">
            Email<span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="email@address.com"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="flex flex-col relative">
          <label className="text-sm font-medium mb-1">
            Password<span className="text-red-500">*</span>
          </label>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="*********************"
            className="input input-bordered w-full"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-gray-500"
          >
            <FaRegEye />
          </button>
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col relative">
          <label className="text-sm font-medium mb-1">
            Konfirmasi Password<span className="text-red-500">*</span>
          </label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="*********************"
            className="input input-bordered w-full"
            name="confirm_password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-9 text-gray-500"
          >
            <FaRegEye />
          </button>
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-4 mt-6">
          <button type="button" className="btn btn-outline">
            Batalkan
          </button>
          <button type="submit" className="btn bg-blue-900 text-white">
            Selanjutnya →
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormPendaftaranTransmigran;
