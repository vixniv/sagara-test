import { Link, Outlet, redirect, useNavigate } from "react-router";

export default function Layout() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <nav className="font-medium flex items-center justify-between px-6 py-3 border-b border-[#2C2C2E] h-[57px]">
        <Link to={"/"} className="text-[36px]/[0.1] mt-3 select-none">
          **
        </Link>
        <div
          className={`flex justify-end items-center text-sm ${!token && "hidden"}`}
        >
          <div className="flex items-center">
            <div className="w-[22px] h-[22px] bg-[#c4c4c4] rounded-full"></div>
            <div className="text-bold ml-2.5">Yoram</div>
          </div>
          <div
            className="px-4 py-1.5 ml-[26px] bg-[#232323] cursor-pointer"
            onClick={handleLogout}
          >
            Logout
          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
}
