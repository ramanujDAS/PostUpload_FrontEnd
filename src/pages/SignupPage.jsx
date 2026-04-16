import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function SignupPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = () => {
    setError("");
    setSuccess("");

    // Validation
    if (!fullName || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (fullName.length < 3) {
      setError("Full name must be at least 3 characters");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess("Account created successfully! Redirecting...");
      setTimeout(() => navigate("/home"), 1500);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-8">
        <h1 className="text-3xl font-semibold">Sign Up</h1>

        {error && (
          <div className="mt-4 rounded-xl bg-red-500/20 border border-red-500/50 p-3 text-red-200 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-4 rounded-xl bg-green-500/20 border border-green-500/50 p-3 text-green-200 text-sm">
            {success}
          </div>
        )}

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="mt-6 w-full rounded-xl bg-white/5 p-3"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-4 w-full rounded-xl bg-white/5 p-3"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-4 w-full rounded-xl bg-white/5 p-3"
        />

        <button
          onClick={handleSignup}
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-white p-3 text-black font-medium hover:bg-white/90 transition disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="mt-4 text-sm">
          Already have account? <Link to="/login" className="text-blue-400 hover:text-blue-300">Login</Link>
        </p>
      </div>
    </div>
  );
}