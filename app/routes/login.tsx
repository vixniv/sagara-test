import { useState } from "react";
import type { Route } from "./+types/login";
import { redirect, useNavigate } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Login" }, { name: "description", content: "Login" }];
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const token = sessionStorage.getItem("token");
  if (token) {
    return redirect("/");
  }
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isIncorrect, setIsIncorrect] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e: any) => {
    e.preventDefault();
    if (email == "admin@gmail.com" && password == "admin") {
      sessionStorage.setItem("token", "1234");
      navigate("/");
    } else {
      setIsIncorrect(true);
    }
  };

  return (
    <main className="h-[calc(100vh-57px)] flex justify-center items-center ">
      <form className="flex flex-col w-[400px] mx-6" onSubmit={handleLogin}>
        <input
          className="px-4 py-2.5 bg-[#232323] placeholder:text-[#c4c4c4] focus:outline-none mb-3"
          placeholder="Enter your email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="px-4 py-2.5 bg-[#232323] placeholder:text-[#c4c4c4] focus:outline-none mb-6"
          placeholder="Enter your password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex justify-between items-center">
          <div className="pl-4 text-sm cursor-pointer">Forget password?</div>
          <button
            className="px-5 py-1.5 bg-[#232323] cursor-pointer font-medium"
            // onClick={handleLogin}
          >
            Login
          </button>
        </div>
        <div
          className={`text-sm text-[#E05959] mt-5 text-end ${isIncorrect ? "inline-block" : "hidden"}`}
        >
          email: admin@gmail.com & password: admin
        </div>
      </form>
    </main>
  );
}
