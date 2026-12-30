"use client";

// CookMate Forget Password Page
// Uses React Hook Form and ForgetPasswordDto for validation.
// Change UI here and validation rules in lib/dto/forget-password.dto.ts.

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";

const resolver = classValidatorResolver(ForgetPasswordDto);

export default function ForgetPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordDto>({
    resolver,
    mode: "onSubmit",
  });

  const onValid = () => {
    alert("Ready to send to backend");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F4EF] text-[#172033]">
      {/* Navbar */}
      <header className="flex items-center justify-between border-b border-[#EEE7E0] bg-white/90 px-6 py-4 md:px-12">
        <Link href="/" className="flex flex-col">
          <h1 className="text-lg font-bold leading-tight">CookMate</h1>
          <p className="text-[10px] font-semibold tracking-widest text-[#C65D2B]">
            KITCHEN
          </p>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-[#344054] md:flex">
          <span>Explore Recipes</span>
          <span>Meal Plans</span>
          <span>Pantry Stash</span>
          <span>Community</span>
        </nav>

        <div className="h-9 w-9 rounded-full bg-[#F8EEE9]" />
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col items-center px-4 py-16">
        <div className="mb-3 h-16 w-16 rounded-2xl bg-white shadow-sm" />

        <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#C65D2B]">
          COOKMATE KITCHEN
        </p>

        <h2 className="text-center text-3xl font-bold">
          Forgot Your Password?
        </h2>

        <p className="mt-3 max-w-sm text-center text-sm leading-6 text-gray-500">
          No worries! Enter your email address below,
          and we will help you reset your password.
        </p>

        {/* Forget Password Card */}
        <div className="mt-8 w-full max-w-md rounded-[28px] bg-white p-7 shadow-[0_15px_40px_rgba(80,50,30,0.08)]">
          <form onSubmit={handleSubmit(onValid)} className="space-y-5" noValidate>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-semibold"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                {...register("email")}
                placeholder="Enter your registered email"
                className="w-full rounded-xl bg-[#F5F6FA] px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-orange-300"
              />

              {errors.email && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#ED8735] to-[#D45F28] py-4 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:opacity-90"
            >
              Reset Password
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="text-sm font-semibold text-[#C65D2B] hover:underline"
            >
              Back to Login
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex flex-col justify-between gap-3 px-6 py-5 text-center text-xs text-gray-400 md:flex-row md:px-12">
        <p>© 2026 CookMate Kitchen. All rights reserved.</p>

        <div className="flex justify-center gap-5">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Help Center</span>
        </div>
      </footer>
    </div>
  );
}