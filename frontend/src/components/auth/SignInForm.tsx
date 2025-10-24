import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Checkbox from "../form/input/Checkbox";
import { useAuth } from "../../context/AuthContext";

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await login(email, password);
      
      // Get the appropriate dashboard route based on user role
      const getDashboardRoute = () => {
        // Check if bypass mode is enabled
        const bypassAuth = localStorage.getItem('fms_bypass_auth') === 'true';
        
        if (bypassAuth) {
          // Map email to role for bypass mode
          const roleMap: { [key: string]: string } = {
            'admin@fms.com': 'admin',
            'supervisor@fms.com': 'supervisor',
            'farmer@fms.com': 'farmer',
            'investor@fms.com': 'investor',
            'buyer@fms.com': 'buyer',
            'cooperative@fms.com': 'cooperative',
            'government@fms.com': 'government',
            'ngo@fms.com': 'ngo',
            'researcher@fms.com': 'researcher',
          };
          
          const role = roleMap[email] || 'supervisor';
          
          switch (role) {
            case 'admin': return '/admin/dashboard';
            case 'supervisor': return '/supervisor/dashboard';
            case 'farmer': return '/farmer/dashboard';
            case 'investor': return '/investor/dashboard';
            case 'buyer': return '/buyer/dashboard';
            case 'cooperative': return '/cooperative/dashboard';
            case 'government': return '/government/dashboard';
            case 'ngo': return '/ngo/dashboard';
            case 'researcher': return '/researcher/dashboard';
            default: return '/supervisor/dashboard';
          }
        }
        
        // For normal authentication, redirect to the intended destination or landing page
        return from !== "/" ? from : "/";
      };
      
      const dashboardRoute = getDashboardRoute();
      navigate(dashboardRoute, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  // Bypass authentication toggle
  const [bypassEnabled, setBypassEnabled] = useState(
    localStorage.getItem('fms_bypass_auth') === 'true'
  );

  const toggleBypass = () => {
    const newBypassState = !bypassEnabled;
    setBypassEnabled(newBypassState);
    localStorage.setItem('fms_bypass_auth', newBypassState.toString());
    // Reload page to apply changes
    window.location.reload();
  };

  return (
    <div className="flex flex-col w-full max-w-md mx-auto relative z-10">
      {/* Bypass Authentication Toggle */}
      <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-yellow-800 dark:text-yellow-200">
              🚀 Demo Mode
            </h3>
            <p className="text-xs text-yellow-600 dark:text-yellow-300 mt-1">
              Enable to test without backend authentication
            </p>
          </div>
          <button
            onClick={toggleBypass}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              bypassEnabled
                ? 'bg-green-500 text-white hover:bg-green-600'
                : 'bg-yellow-500 text-white hover:bg-yellow-600'
            }`}
          >
            {bypassEnabled ? 'Enabled' : 'Enable'}
          </button>
        </div>
      </div>

      {/* Back button - only show on mobile */}
      <div className="lg:hidden mb-6">
        <Link
          to="/"
          className="inline-flex items-center text-sm text-gray-600 dark:text-gray-300 transition-colors hover:text-green-600 dark:hover:text-green-400 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <ChevronLeftIcon className="size-5 mr-2" />
          Back to dashboard
        </Link>
      </div>
      
      {/* Main form container */}
      <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-white/20">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
        <div className="relative z-10">
          <div className="mb-8">
            <h1 className="mb-3 text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Welcome Back! 👋
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
              Sign in to access your farming dashboard
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <button className="group inline-flex items-center justify-center gap-3 py-3 text-sm font-semibold text-gray-700 transition-all duration-300 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm rounded-xl px-7 hover:bg-white hover:text-gray-800 dark:text-white/90 dark:hover:bg-gray-600 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 border border-gray-200 dark:border-gray-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="group-hover:scale-110 transition-transform duration-300"
              >
                <path
                  d="M18.7511 10.1944C18.7511 9.47495 18.6915 8.94995 18.5626 8.40552H10.1797V11.6527H15.1003C15.0011 12.4597 14.4654 13.675 13.2749 14.4916L13.2582 14.6003L15.9087 16.6126L16.0924 16.6305C17.7788 15.1041 18.7511 12.8583 18.7511 10.1944Z"
                  fill="#4285F4"
                />
                <path
                  d="M10.1788 18.75C12.5895 18.75 14.6133 17.9722 16.0915 16.6305L13.274 14.4916C12.5201 15.0068 11.5081 15.3666 10.1788 15.3666C7.81773 15.3666 5.81379 13.8402 5.09944 11.7305L4.99473 11.7392L2.23868 13.8295L2.20264 13.9277C3.67087 16.786 6.68674 18.75 10.1788 18.75Z"
                  fill="#34A853"
                />
                <path
                  d="M5.10014 11.7305C4.91165 11.186 4.80257 10.6027 4.80257 9.99992C4.80257 9.3971 4.91165 8.81379 5.09022 8.26935L5.08523 8.1534L2.29464 6.02954L2.20333 6.0721C1.5982 7.25823 1.25098 8.5902 1.25098 9.99992C1.25098 11.4096 1.5982 12.7415 2.20333 13.9277L5.10014 11.7305Z"
                  fill="#FBBC05"
                />
                <path
                  d="M10.1789 4.63331C11.8554 4.63331 12.9864 5.34303 13.6312 5.93612L16.1511 3.525C14.6035 2.11528 12.5895 1.25 10.1789 1.25C6.68676 1.25 3.67088 3.21387 2.20264 6.07218L5.08953 8.26943C5.81381 6.15972 7.81776 4.63331 10.1789 4.63331Z"
                  fill="#EB4335"
                />
              </svg>
              Sign in with Google
            </button>
            <button className="group inline-flex items-center justify-center gap-3 py-3 text-sm font-semibold text-gray-700 transition-all duration-300 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm rounded-xl px-7 hover:bg-white hover:text-gray-800 dark:text-white/90 dark:hover:bg-gray-600 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 border border-gray-200 dark:border-gray-600">
              <svg
                width="21"
                className="fill-current group-hover:scale-110 transition-transform duration-300"
                height="20"
                viewBox="0 0 21 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M15.6705 1.875H18.4272L12.4047 8.75833L19.4897 18.125H13.9422L9.59717 12.4442L4.62554 18.125H1.86721L8.30887 10.7625L1.51221 1.875H7.20054L11.128 7.0675L15.6705 1.875ZM14.703 16.475H16.2305L6.37054 3.43833H4.73137L14.703 16.475Z" />
              </svg>
              Sign in with X
            </button>
          </div>
          <div className="relative py-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-gray-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 py-2 text-gray-500 dark:text-gray-400 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg">
                Or continue with email
              </span>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="mb-6 p-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl dark:bg-red-900/20 dark:text-red-400 dark:border-red-800">
                {error}
              </div>
            )}
            <div className="space-y-6">
              <div>
                <Label>
                  Email <span className="text-red-500">*</span>{" "}
                </Label>
                <Input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address" 
                  className="px-4 py-3 bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                />
              </div>
              <div>
                <Label>
                  Password <span className="text-red-500">*</span>{" "}
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="px-4 py-3 pr-12 bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2 hover:scale-110 transition-transform duration-300"
                  >
                    {showPassword ? (
                      <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    ) : (
                      <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    )}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Checkbox checked={isChecked} onChange={setIsChecked} />
                  <span className="block font-normal text-gray-700 text-sm dark:text-gray-300">
                    Keep me logged in
                  </span>
                </div>
                <Link
                  to="/reset-password"
                  className="text-sm text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 font-medium transition-colors duration-300"
                >
                  Forgot password?
                </Link>
              </div>
              <div>
                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Signing in...
                    </div>
                  ) : (
                    "Sign in"
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Demo Login Dropdown */}
          <div className="mt-6">
            <div className="relative">
              <select
                onChange={(e) => {
                  const value = e.target.value;
                  if (value) {
                    const [email, password] = value.split('|');
                    setEmail(email);
                    setPassword(password);
                  }
                }}
                className="w-full px-4 py-3 bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 appearance-none cursor-pointer"
                defaultValue=""
              >
                <option value="" disabled>
                  🚀 Select Demo Account to Test
                </option>
                <option value="admin@fms.com|admin123">
                  👑 Admin - admin@fms.com
                </option>
                <option value="supervisor@fms.com|supervisor123">
                  👨‍💼 Supervisor - supervisor@fms.com
                </option>
                <option value="farmer@fms.com|farmer123">
                  🌾 Farmer - farmer@fms.com
                </option>
                <option value="investor@fms.com|investor123">
                  💰 Investor - investor@fms.com
                </option>
                <option value="buyer@fms.com|buyer123">
                  🛍️ Buyer - buyer@fms.com
                </option>
                <option value="cooperative@fms.com|cooperative123">
                  🤝 Cooperative - cooperative@fms.com
                </option>
                <option value="government@fms.com|government123">
                  🏛️ Government - government@fms.com
                </option>
                <option value="ngo@fms.com|ngo123">
                  🌍 NGO - ngo@fms.com
                </option>
                <option value="researcher@fms.com|researcher123">
                  🔬 Researcher - researcher@fms.com
                </option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
              💡 Select a demo account to auto-fill credentials for testing
            </p>
          </div>

          <div className="mt-8">
            <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-300">
              Don&apos;t have an account? {""}
              <Link
                to="/signup"
                className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 font-semibold transition-colors duration-300"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
