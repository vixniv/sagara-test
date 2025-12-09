import type { Route } from "./+types/login";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Login" }, { name: "description", content: "Login" }];
}

export default function Login() {
  return (
    <main className="h-[calc(100vh-57px)] flex justify-center items-center ">
      <div className="flex flex-col w-[400px] mx-6">
        <input
          className="px-4 py-2.5 bg-[#232323] placeholder:text-[#c4c4c4] focus:outline-none mb-3"
          placeholder="Enter your email"
        />
        <input
          className="px-4 py-2.5 bg-[#232323] placeholder:text-[#c4c4c4] focus:outline-none mb-6"
          placeholder="Enter your password"
          type="password"
        />
        <div className="flex justify-between items-center">
          <div className="pl-4 text-sm cursor-pointer">Forget password?</div>
          <button className="px-5 py-1.5 bg-[#232323] cursor-pointer font-medium">
            Login
          </button>
        </div>
        <div className="text-sm text-[#E05959] mt-5 text-end">
          Email or password incorrect
        </div>
      </div>
    </main>
  );
}
