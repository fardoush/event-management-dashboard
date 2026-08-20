"use client";

import { loginUser } from "@/services/AuthService";
import { Tickets } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { FormEvent, useState } from "react";

const Loginpage = () => {
    const router = useRouter();
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleLogin = (e: FormEvent) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Please fill in all fields!");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }
        const user = loginUser(email, password);
        if (!user) {
            alert("Invalid email or password!");
            return;
        }
        // mock login 
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", JSON.stringify(user))
        router.push("/dashboard");
    }
    return (
        <div className=" max-w-md space-y-4 rounded-lg">
            {/* logo  */}
            <div className="flex h-16 items-center">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-600 text-white">
                        <Tickets size={20} />
                    </div>

                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-gray-900">
                            EventHub
                        </span>
                        <span className="text-xs text-gray-400 capitalize">Management & Booking</span>
                    </div>
                </div>
            </div>

            <div className="mb-5">
                <h3 className="text-2xl font-semibold ">Welcome back</h3>
                <span className="text-sm text-gray-400">
                    Sign in to continue to your dashboard.
                </span>
                <span className="text-sm text-gray-400">
                    Use admin@eventhub.com / 123456
                </span>
            </div>

            <form onSubmit={handleLogin}>
                <div className="space-y-3">
                    <div className="">
                        <label
                            htmlFor=""
                            className="text-xs text-text-secondary uppercase tracking-widest"
                        >
                            email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="user@eventhub.com"
                            className="w-full bg-gray-100 py-2 px-3 rounded-lg focus:outline-none focus:border focus:border-cyan-600/60"
                        />
                    </div>
                    <div className="">
                        <label
                            htmlFor=""
                            className="text-xs text-text-secondary uppercase tracking-widest"
                        >
                            password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="123456"
                            className="w-full bg-gray-100 py-2 px-3 rounded-lg focus:outline-none focus:border focus:border-cyan-600/60"
                        />
                    </div>
                    <button
                        type="submit"
                        className="mt-2 w-full rounded-lg bg-cyan-500 px-4 py-2.5 font-semibold text-white shadow-md shadow-cyan-500/20 transition-all duration-300 hover:bg-cyan-600 hover:shadow-lg hover:shadow-cyan-500/30 active:scale-[0.98]"
                    >
                        Sign In
                    </button>
                    <span className="text-xs text-text-secondary text-center">
                        Don't have an account?

                        <Link
                            href="/register"
                            className="pl-1 text-primary font-bold capitalize"
                        >
                            Create account
                        </Link>
                        .
                    </span>
                </div>
            </form>
        </div>
    );
};

export default Loginpage;