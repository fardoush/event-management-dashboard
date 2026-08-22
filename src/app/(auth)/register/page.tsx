"use client";

import { Tickets } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const Registerpage = () => {
    const router = useRouter();
    const [fullName, setFullName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [phone, setPhone] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const newUser = {
        id: crypto.randomUUID(),
        fullName,
        email,
        phone,
        password,
    }

    const handleRegister = (e: FormEvent) => {
        e.preventDefault();
        if (!fullName || !email || !password) {
            alert("Please fill in all required fields!");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }
        // Mock Registration
        localStorage.setItem("currentUser", JSON.stringify(newUser))
        localStorage.setItem("isLoggedIn", "true");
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
                <h3 className="text-2xl font-semibold ">Create an Account</h3>
                <span className="text-sm text-gray-400">
                    Join EventHub to manage & book your favorite events.
                </span>
            </div>

            <form action="" onSubmit={handleRegister}>
                <div className="space-y-3">
                    <div className="">
                        <label
                            htmlFor=""
                            className="text-xs text-text-secondary uppercase tracking-widest"
                        >
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="fullname"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="FullName"
                            className="w-full bg-gray-100 py-2 px-3 rounded-lg focus:outline-none focus:border focus:border-cyan-600/60"
                        />
                    </div>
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
                            placeholder="Email"
                            className="w-full bg-gray-100 py-2 px-3 rounded-lg focus:outline-none focus:border focus:border-cyan-600/60"
                        />
                    </div>
                    <div className="">
                        <label
                            htmlFor=""
                            className="text-xs text-text-secondary uppercase tracking-widest"
                        >
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Email"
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
                            placeholder="Password"
                            className="w-full bg-gray-100 py-2 px-3 rounded-lg focus:outline-none focus:border focus:border-cyan-600/60"
                        />
                    </div>
                    <button
                        type="submit"
                        className="mt-2 w-full rounded-lg bg-cyan-500 px-4 py-2.5 font-semibold text-white shadow-md shadow-cyan-500/20 transition-all duration-300 hover:bg-cyan-600 hover:shadow-lg hover:shadow-cyan-500/30 active:scale-[0.98]"
                    >
                        Sign Up
                    </button>
                    <span className="text-xs text-text-secondary text-center">
                        Already have an account?

                        <Link
                            href="/login"
                            className="pl-1 text-primary font-bold capitalize"
                        >
                            Sign In
                        </Link>
                        .
                    </span>
                </div>
            </form>
        </div>
    );
};

export default Registerpage;