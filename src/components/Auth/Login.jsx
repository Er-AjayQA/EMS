import { useState } from "react";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Reset Form Fields
  const formReset = () => {
    setEmail("");
    setPassword("");
  };

  // Form Submit Logic
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(email, password);

    formReset();
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className="border-2 border-emerald-600 rounded-xl p-20">
        <form
          onSubmit={(e) => submitHandler(e)}
          className="flex flex-col items-center justify-center gap-5"
        >
          <input
            required
            type="email"
            value={email}
            placeholder="Enter your email"
            className="outline-none bg-transparent border-2 border-emerald-600 rounded-full py-2 px-5 text-xl placeholder:text-gray-400"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <input
            required
            type="password"
            value={password}
            placeholder="Enter password"
            className="outline-none bg-transparent border-2 border-emerald-600 rounded-full py-2 px-5 text-xl placeholder:text-gray-400"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />

          <button className="relative w-full outline-none border-none bg-emerald-500 border-2 border-emerald-600 rounded-full py-2 px-5 text-xl overflow-hidden button-slider-effect">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};
