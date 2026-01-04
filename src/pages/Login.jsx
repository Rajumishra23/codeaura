import React, { useState, useEffect } from "react";

// Default export React component — TailwindCSS required in the project
// Usage: import LoginRegister from './LoginRegister';

export default function LoginRegister() {
  const [tab, setTab] = useState("login");

  // login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // register state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // UI
  const [showPassword, setShowPassword] = useState(false);

  // mimic user storage (for demo). In real app use backend / auth provider.
  useEffect(() => {
    // seed demo user if not present
    const users = JSON.parse(localStorage.getItem("lr_users") || "[]");
    if (!users.find((u) => u.email === "demo@user.com")) {
      users.push({ name: "Demo User", email: "demo@user.com", password: "Demo1234" });
      localStorage.setItem("lr_users", JSON.stringify(users));
    }
  }, []);

  function validateEmail(e) {
    return /^\S+@\S+\.\S+$/.test(e);
  }

  function handleRegister(e) {
    e.preventDefault();
    setRegisterError("");
    setSuccessMsg("");

    if (!name.trim()) return setRegisterError("Name is required");
    if (!validateEmail(email)) return setRegisterError("Enter a valid email");
    if (password.length < 6) return setRegisterError("Password must be at least 6 characters");
    if (password !== confirm) return setRegisterError("Passwords do not match");

    const users = JSON.parse(localStorage.getItem("lr_users") || "[]");
    if (users.find((u) => u.email === email)) return setRegisterError("User with this email already exists");

    users.push({ name: name.trim(), email, password });
    localStorage.setItem("lr_users", JSON.stringify(users));

    setSuccessMsg("Registration successful! You can now login.");
    setName("");
    setEmail("");
    setPassword("");
    setConfirm("");
    setTab("login");
  }

  function handleLogin(e) {
    e.preventDefault();
    setLoginError("");
    setSuccessMsg("");

    if (!validateEmail(loginEmail)) return setLoginError("Enter a valid email");
    if (!loginPassword) return setLoginError("Enter password");

    const users = JSON.parse(localStorage.getItem("lr_users") || "[]");
    const user = users.find((u) => u.email === loginEmail && u.password === loginPassword);
    if (!user) return setLoginError("Invalid email or password");

    setSuccessMsg(`Welcome back, ${user.name}!`);
    setLoginEmail("");
    setLoginPassword("");
    // here you would set auth state / token / redirect
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 via-[#071127] to-[#071a2a] p-6">
      <div className="w-full max-w-4xl bg-[rgba(255,255,255,0.02)] rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

       {/* Hero / left */}
<div className="hidden md:flex flex-col gap-6 p-10 bg-gradient-to-b from-transparent via-[#4059a303] to-transparent">
<div className="flex items-center gap-3">
<div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-300 to-sky-400 grid place-items-center font-bold text-slate-900">CA</div>
<div>
<h3 className="text-xl font-semibold">🚀 Welcome to CodeAura</h3>
<p className="text-sm text-slate-400 mt-1">CodeAura provides premium website templates — modern, fast, and AI-powered.</p>
</div>
</div>


<ul className="mt-4 space-y-3 text-slate-300">
<li className="flex gap-3 items-start">
<div className="w-2 h-2 rounded-sm bg-emerald-300 mt-2" />
<div>
<div className="font-medium">Luxury-Grade Templates</div>
<div className="text-sm text-slate-400">Professional designs for businesses and creators.</div>
</div>
</li>
<li className="flex gap-3 items-start">
<div className="w-2 h-2 rounded-sm bg-sky-400 mt-2" />
<div>
<div className="font-medium">AI-Powered Features</div>
<div className="text-sm text-slate-400">Supercharge your workflow with intelligent tools.</div>
</div>
</li>
<li className="flex gap-3 items-start">
<div className="w-2 h-2 rounded-sm bg-pink-400 mt-2" />
<div>
<div className="font-medium">Ready-to-Deploy Templates</div>
<div className="text-sm text-slate-400">Launch websites quickly without coding stress.</div>
</div>
</li>
</ul>

          <div className="mt-auto text-sm text-slate-500">Demo credentials: demo@user.com / Demo1234</div>
        </div>

        {/* Right card */}
        <div className="p-8">
          <div className="flex gap-3 bg-[rgba(255,255,255,0.02)] p-1 rounded-full w-full max-w-md">
            <button
              className={`flex-1 py-2 rounded-full font-semibold transition ${tab === "login" ? "bg-gradient-to-r from-emerald-300 to-sky-400 text-slate-900" : "text-slate-300"}`}
              onClick={() => setTab("login")}
            >
              Login
            </button>
            <button
              className={`flex-1 py-2 rounded-full font-semibold transition ${tab === "register" ? "bg-gradient-to-r from-emerald-300 to-sky-400 text-slate-900" : "text-slate-300"}`}
              onClick={() => setTab("register")}
            >
              Register
            </button>
          </div>

          <div className="mt-6 max-w-md">
            {successMsg && <div className="mb-4 p-3 rounded-md bg-emerald-900/40 text-emerald-200">{successMsg}</div>}

            {tab === "login" ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400">Email</label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg bg-[rgba(255,255,255,0.02)] border border-transparent focus:border-sky-400 outline-none px-4 py-2 text-slate-100"
                    placeholder="you@domain.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400">Password</label>
                  <div className="relative mt-1">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full rounded-lg bg-[rgba(255,255,255,0.02)] border border-transparent focus:border-sky-400 outline-none px-4 py-2 text-slate-100"
                      placeholder="Your password"
                      required
                    />
                    <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {loginError && <div className="text-sm text-pink-300">{loginError}</div>}

                <div className="flex items-center justify-between">
                  <label className="text-sm text-slate-300">
                    <input type="checkbox" className="mr-2" /> Remember me
                  </label>
                  <a href="#" className="text-sm text-slate-400 hover:underline">Forgot?</a>
                </div>

                <button type="submit" className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-emerald-300 to-sky-400 text-slate-900">Sign in</button>

                <div className="text-center text-sm text-slate-400">or continue with</div>

                <div className="flex gap-3">
                  <button type="button" className="flex-1 py-2 rounded-lg border border-slate-700 text-slate-300">Google</button>
                  <button type="button" className="flex-1 py-2 rounded-lg border border-slate-700 text-slate-300">GitHub</button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400">Full name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-lg bg-[rgba(255,255,255,0.02)] border border-transparent focus:border-sky-400 outline-none px-4 py-2 text-slate-100"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg bg-[rgba(255,255,255,0.02)] border border-transparent focus:border-sky-400 outline-none px-4 py-2 text-slate-100"
                    placeholder="you@domain.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1 w-full rounded-lg bg-[rgba(255,255,255,0.02)] border border-transparent focus:border-sky-400 outline-none px-4 py-2 text-slate-100"
                    placeholder="Create a password"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400">Confirm password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className="mt-1 w-full rounded-lg bg-[rgba(255,255,255,0.02)] border border-transparent focus:border-sky-400 outline-none px-4 py-2 text-slate-100"
                    placeholder="Repeat password"
                    required
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input id="show" type="checkbox" checked={showPassword} onChange={() => setShowPassword((s) => !s)} />
                  <label htmlFor="show" className="text-sm text-slate-400">Show passwords</label>
                </div>

                {registerError && <div className="text-sm text-pink-300">{registerError}</div>}

                <button type="submit" className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-emerald-300 to-sky-400 text-slate-900">Create account</button>

                <div className="text-center text-sm text-slate-400">By creating an account you agree to our <a href="#" className="underline">terms</a>.</div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
