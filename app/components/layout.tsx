import { Outlet } from "react-router";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav className="font-medium flex items-center justify-between px-6 py-3 border-b border-[#2C2C2E]">
        <div className="text-[36px]/[0.1] mt-3 select-none">**</div>
        <div className="flex justify-end items-center text-sm">
          <div className="flex items-center">
            <div className="w-[22px] h-[22px] bg-[#c4c4c4] rounded-full"></div>
            <div className="text-bold ml-2.5">Yoram</div>
          </div>
          <div className="px-4 py-1.5 ml-[26px] bg-[#232323] cursor-pointer">
            Logout
          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
}
