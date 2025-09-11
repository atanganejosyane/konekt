import React from "react";

function Login({ setShowLogin }) {
  const [state, setState] = React.useState("login");

  const [data, setData] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <div
      onClick={() => setShowLogin(false)}
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/20"
    >
      {/* Form container */}
      <form
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside form
        onSubmit={handleSubmit}
        className="w-full sm:w-[400px] bg-white rounded-2xl px-8 py-8 shadow-lg"
      >
        <h1 className="text-3xl font-bold mb-2 text-gray-900">
          {state === "login" ? "Login" : "Register"}
        </h1>
        <p className="text-sm mb-6 text-gray-500">
          Please {state === "login" ? "sign in" : "sign up"} to continue
        </p>

        {/* Name field for register */}
        {state !== "login" && (
          <div className="flex items-center w-full mt-4 h-12 rounded-full px-4 gap-2 border border-gray-300 bg-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-400"
              viewBox="0 0 24 24"
            >
              <path d="M20 21a8 8 0 0 0-16 0" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              type="text"
              placeholder="Name"
              name="name"
              value={data.name}
              onChange={onChangeHandler}
              className="w-full h-full outline-none text-sm bg-white text-black placeholder-gray-400"
              required
            />
          </div>
        )}

        {/* Email field */}
        <div className="flex items-center w-full mt-4 h-12 rounded-full px-4 gap-2 border border-gray-300 bg-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gray-400"
            viewBox="0 0 24 24"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={data.email}
            onChange={onChangeHandler}
            className="w-full h-full outline-none text-sm bg-white text-black placeholder-gray-400"
            required
          />
        </div>

        {/* Password field */}
        <div className="flex items-center w-full mt-4 h-12 rounded-full px-4 gap-2 border border-gray-300 bg-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gray-400"
            viewBox="0 0 24 24"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={data.password}
            onChange={onChangeHandler}
            className="w-full h-full outline-none text-sm bg-white text-black placeholder-gray-400"
            required
          />
        </div>

        {/* Forgot password */}
        <div className="mt-5 text-left">
          <a className="text-sm text-green-700 hover:underline" href="#">
            Forgot password?
          </a>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-5 w-full h-12 rounded-full font-semibold bg-green-700 text-white hover:opacity-90 transition"
        >
          {state === "login" ? "Login" : "Create Account"}
        </button>

        {/* Toggle Login/Register */}
        <p className="text-sm mt-4 text-gray-600">
          {state === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            className="font-medium text-green-700"
            onClick={() =>
              setState((prev) => (prev === "login" ? "register" : "login"))
            }
          >
            {state === "login" ? "Register" : "Login"}
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
