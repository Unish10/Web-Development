"use client";

// CookMate Register Page
// Uses React Hook Form and RegisterDto for validation.
// Change the UI here and validation rules in lib/dto/register.dto.ts.

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";

const resolver = classValidatorResolver(RegisterDto);

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver,
    mode: "onSubmit",
  });

  const onValid = (data: RegisterDto) => {
    if (data.password !== data.confirmPassword) {
      setError("confirmPassword", {
        type: "manual",
        message: "Passwords do not match",
      });
      return;
    }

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
      <main className="flex flex-1 flex-col items-center px-4 py-12">
        <div className="mb-3 h-16 w-16 rounded-2xl bg-white shadow-sm" />

        <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#C65D2B]">
          COOKMATE KITCHEN
        </p>

        <h2 className="text-center text-3xl font-bold">
          Join the Kitchen, Chef
        </h2>

        <p className="mt-2 max-w-sm text-center text-sm leading-6 text-gray-500">
          Create your account to explore recipes, plan meals,
          <br className="hidden sm:block" />
          and enjoy your cooking journey.
        </p>

        {/* Register Card */}
        <div className="mt-8 w-full max-w-md rounded-[28px] bg-white p-7 shadow-[0_15px_40px_rgba(80,50,30,0.08)]">
          {/* Login / Sign Up Tabs */}
          <div className="mb-6 grid grid-cols-2 rounded-xl bg-[#F5F6F9] p-2 text-center">
            <Link
              href="/login"
              className="py-3 text-sm text-gray-500 hover:text-[#C65D2B]"
            >
              Login
            </Link>

            <span className="rounded-lg bg-white py-3 text-sm font-semibold text-[#C65D2B] shadow-sm">
              Sign Up
            </span>
          </div>

          <form onSubmit={handleSubmit(onValid)} className="space-y-5" noValidate>
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="mb-2 block text-xs font-semibold">
                Full Name
              </label>

              <input
                id="name"
                type="text"
                {...register("name")}
                placeholder="Enter your full name"
                className="w-full rounded-xl bg-[#F5F6FA] px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-orange-300"
              />

              {errors.name && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-2 block text-xs font-semibold">
                Email Address
              </label>

              <input
                id="email"
                type="email"
                {...register("email")}
                placeholder="Enter your email"
                className="w-full rounded-xl bg-[#F5F6FA] px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-orange-300"
              />

              {errors.email && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="mb-2 block text-xs font-semibold">
                Password
              </label>

              <div className="flex items-center rounded-xl bg-[#F5F6FA]">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  placeholder="Create a password"
                  className="w-full bg-transparent px-4 py-4 text-sm outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 text-sm text-gray-400"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="mb-2 block text-xs font-semibold">
                Confirm Password
              </label>

              <input
                id="confirmPassword"
                type="password"
                {...register("confirmPassword")}
                placeholder="Confirm your password"
                className="w-full rounded-xl bg-[#F5F6FA] px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-orange-300"
              />

              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#ED8735] to-[#D45F28] py-4 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:opacity-90"
            >
              Create Account
            </button>
          </form>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#C65D2B]">
            Login
          </Link>
        </p>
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