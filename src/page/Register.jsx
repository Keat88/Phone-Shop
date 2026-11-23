import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, CircleAlert, Eye, EyeOff, Loader2 } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreeTerms: false,
};

const Register = () => {
  const [formData, setFormData] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const successRef = useRef(null);

  useEffect(() => {
    if (isSuccess && successRef.current) successRef.current.focus();
  }, [isSuccess]);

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
    if (formData.fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!EMAIL_RE.test(formData.email)) next.email = "Please enter a valid email address.";
    if (formData.password.length < 8) next.password = "Password must be at least 8 characters.";
    if (formData.confirmPassword !== formData.password)
      next.confirmPassword = "Passwords do not match.";
    if (!formData.agreeTerms) next.agreeTerms = "Please accept the terms to continue.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSuccess(true);
    }, 900);
  };

  const inputClass = (field) =>
    `w-full bg-page border rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none transition-colors ${
      errors[field] ? "border-red-400 focus:border-red-500" : "border-line focus:border-accent"
    }`;

  return (
    <AuthLayout
      eyebrow="Account"
      title="Create your account"
      subtitle="Join MobileX to track orders, save favorites, and check out faster."
    >
      {isSuccess ? (
        <div className="flex flex-col items-center text-center py-8 gap-4 animate-scale-in">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2
            ref={successRef}
            tabIndex={-1}
            className="text-xl font-bold text-ink focus:outline-none"
          >
            Welcome aboard!
          </h2>
          <p className="text-sm text-muted max-w-xs">
            Your account has been created. You can now sign in and start
            shopping.
          </p>
          <Link
            to="/login"
            className="mt-2 inline-block bg-accent hover:bg-accent-strong text-white text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-xl transition-all active:scale-95"
          >
            Go to Login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="flex items-start gap-2.5 bg-accent/5 border border-accent/20 text-muted text-xs rounded-xl p-3">
            <CircleAlert className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
            Demo registration: accounts are simulated locally. No real backend
            is connected.
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-ink">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              autoComplete="name"
              aria-invalid={!!errors.fullName}
              className={inputClass("fullName")}
            />
            {errors.fullName && <p className="text-xs text-red-500">{errors.fullName}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="register-email" className="text-xs font-bold uppercase tracking-wider text-ink">
              Email Address
            </label>
            <input
              type="email"
              id="register-email"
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
            <label htmlFor="register-password" className="text-xs font-bold uppercase tracking-wider text-ink">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="register-password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="At least 8 characters"
                autoComplete="new-password"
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

          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirmPassword" className="text-xs font-bold uppercase tracking-wider text-ink">
              Confirm Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat your password"
              autoComplete="new-password"
              aria-invalid={!!errors.confirmPassword}
              className={inputClass("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-500">{errors.confirmPassword}</p>
            )}
          </div>

          <div className="pt-1">
            <label htmlFor="agreeTerms" className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                id="agreeTerms"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="mt-0.5 w-4 h-4 rounded accent-accent"
              />
              <span className="text-xs text-muted leading-relaxed">
                I agree to the MobileX{" "}
                <Link
                  to="/terms"
                  className="font-semibold text-accent hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="font-semibold text-accent hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.agreeTerms && <p className="text-xs text-red-500 mt-1">{errors.agreeTerms}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-strong text-white text-xs font-semibold uppercase tracking-wider py-3.5 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-60 cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Creating account..." : "Create Account"}
          </button>

          <p className="text-xs text-center text-muted mt-2">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-accent hover:underline">
              Sign In
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
};

export default Register;
