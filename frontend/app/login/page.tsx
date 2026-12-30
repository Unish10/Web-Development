"use client";

// CookMate Login Page
// Uses React Hook Form and LoginDto for validation.
// Change the UI here and validation rules in lib/dto/login.dto.ts.

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";

const resolver = classValidatorResolver(LoginDto);

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({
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
      <main className="flex flex-1 flex-col items-center px-4 py-12">
        <div className="mb-3 h-16 w-16 rounded-2xl bg-white shadow-sm" />

        <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#C65D2B]">
          COOKMATE KITCHEN
        </p>

        <h2 className="text-center text-3xl font-bold">
          Welcome Back, Chef
        </h2>

        <p className="mt-2 max-w-sm text-center text-sm leading-6 text-gray-500">
          Log in to continue cooking, meal planning, and
          <br className="hidden sm:block" />
          savoring new recipes.
        </p>

        {/* Login Card */}
        <div className="mt-8 w-full max-w-md rounded-[28px] bg-white p-7 shadow-[0_15px_40px_rgba(80,50,30,0.08)]">
          {/* Login / Sign Up Tabs */}
          <div className="mb-6 grid grid-cols-2 rounded-xl bg-[#F5F6F9] p-2 text-center">
            <span className="rounded-lg bg-white py-3 text-sm font-semibold text-[#C65D2B] shadow-sm">
              Login
            </span>

            <Link
              href="/register"
              className="py-3 text-sm text-gray-500 hover:text-[#C65D2B]"
            >
              Sign Up
            </Link>
          </div>

          <form onSubmit={handleSubmit(onValid)} className="space-y-5" noValidate>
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
              <div className="mb-2 flex justify-between">
                <label htmlFor="password" className="text-xs font-semibold">
                  Password
                </label>

                <Link
                  href="/forget-password"
                  className="text-xs text-[#C65D2B] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="flex items-center rounded-xl bg-[#F5F6FA]">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  placeholder="Enter your password"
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

            {/* Login Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#ED8735] to-[#D45F28] py-4 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:opacity-90"
            >
              Enter the Kitchen
            </button>
          </form>

          {/* Social Login UI Only */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-100" />
            <span className="text-xs text-gray-400">
              Or Connect Pantry With
            </span>
            <div className="h-px flex-1 bg-gray-100" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="rounded-xl bg-[#F5F6FA] py-3 text-xs font-medium">
              Apple
            </button>

            <button type="button" className="rounded-xl bg-[#F5F6FA] py-3 text-xs font-medium">
              Google
            </button>
          </div>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-[#C65D2B]">
            Sign Up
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