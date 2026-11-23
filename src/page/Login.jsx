import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CircleAlert, Eye, EyeOff, Loader2 } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import { useStore } from "../context/store-context";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REMEMBER_KEY = "mobilex-remember-email";

const readRememberedEmail = () => {
  try {
    return localStorage.getItem(REMEMBER_KEY) ?? "";
  } catch {
    return "";
  }
};

const Login = () => {
  const { login, toast } = useStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(() => {
    const remembered = readRememberedEmail();
    return { email: remembered, password: "", rememberMe: !!remembered };
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!EMAIL_RE.test(formData.email)) next.email = "Please enter a valid email address.";
    if (formData.password.length < 6) next.password = "Password must be at least 6 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    setTimeout(() => {
      try {
        if (formData.rememberMe) localStorage.setItem(REMEMBER_KEY, formData.email);
        else localStorage.removeItem(REMEMBER_KEY);
      } catch {
        /* storage unavailable */
      }
      const name = formData.email.split("@")[0].replace(/[._-]+/g, " ");
      login({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        email: formData.email,
      });
      setLoading(false);
      navigate("/");
    }, 900);
  };

  const inputClass = (field) =>
    `w-full bg-page border rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none transition-colors ${
      errors[field] ? "border-red-400 focus:border-red-500" : "border-line focus:border-accent"
    }`;

  return (
    <AuthLayout
      eyebrow="Welcome Back"
      title="Sign in to MobileX"
      subtitle="Access your orders, saved items, and account details."
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="flex items-start gap-2.5 bg-accent/5 border border-accent/20 text-muted text-xs rounded-xl p-3">
          <CircleAlert className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
          Demo sign-in: any valid email and password works. No real backend is
          connected.
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="login-email" className="text-xs font-bold uppercase tracking-wider text-ink">
            Email Address
          </label>
          <input
            type="email"
            id="login-email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={inputClass("email")}
          />
          {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="login-password" className="text-xs font-bold uppercase tracking-wider text-ink">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="login-password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete="current-password"
              aria-invalid={!!errors.password}
              className={`${inputClass("password")} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between pt-1">
          <label htmlFor="rememberMe" className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              id="rememberMe"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="w-4 h-4 rounded accent-accent"
            />
            <span className="text-xs text-muted font-medium">Remember me</span>
          </label>
          <button
            type="button"
            onClick={() => toast("Password reset isn't available in this demo.", "info")}
            className="text-xs text-accent font-semibold hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-strong text-white text-xs font-semibold uppercase tracking-wider py-3.5 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-60 cursor-pointer"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <p className="text-xs text-center text-muted mt-2">
          Don't have an account?{" "}
          <Link to="/register" className="font-bold text-accent hover:underline">
            Create Account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
