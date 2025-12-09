import { redirect } from "react-router";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sagara Dashboard" },
    { name: "description", content: "Welcome to Sagara Dashboard!" },
  ];
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const token = sessionStorage.getItem("token");
  if (!token) {
    return redirect("/login");
  }
}

export default function Home() {
  return (
    <div className="flex">
      <nav className="w-[220px] pl-6 pt-[50px] border-r border-[#2C2C2E] sticky h-[calc(100vh-57px)]">
        <div className="mb-[50px]">
          <span className="cursor-pointer text-white font-medium">
            Dashboard
          </span>
        </div>
        <div className="mb-[50px]">
          <span className="cursor-pointer">Reports</span>
        </div>
        <div className="mb-[50px]">
          <span className="cursor-pointer">Settings</span>
        </div>
      </nav>

      <main className="m-[50px]">
        <section className="flex gap-4 mb-9">
          <div className="w-[365px] px-4 py-3.5 bg-[#232323]">
            <p className="text-white font-medium mb-[84px]">
              Nike Zoom Vomero 5
            </p>
            <div className="flex justify-between mb-4">
              <p>Transaksi</p>
              <p>2558</p>
            </div>
            <div className="flex justify-between">
              <p>Pendapatan</p>
              <p>Rp. 401.029.000</p>
            </div>
          </div>

          <div className="w-[365px] px-4 py-3.5 bg-[#232323]">
            <p className="text-white font-medium mb-[84px]">
              Nike Court Vision Low
            </p>
            <div className="flex justify-between mb-4">
              <p>Transaksi</p>
              <p>512</p>
            </div>
            <div className="flex justify-between">
              <p>Pendapatan</p>
              <p>Rp. 207.649.000</p>
            </div>
          </div>

          <div className="w-[365px] px-4 py-3.5 bg-[#232323]">
            <p className="text-white font-medium mb-[84px]">Nike Air Force 1</p>
            <div className="flex justify-between mb-4">
              <p>Transaksi</p>
              <p>5632</p>
            </div>
            <div className="flex justify-between">
              <p>Pendapatan</p>
              <p>Rp. 904.050.000</p>
            </div>
          </div>
        </section>

        <section>
          <input
            className="mb-6 px-[18px] text-[#A4A4A4] w-full outline-none"
            placeholder="Search Data..."
          />
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#232323]">
                <th className="px-[18px] py-4 font-normal">ID</th>
                <th className="px-[18px] py-4 font-normal">Name</th>
                <th className="px-[18px] py-4 font-normal">Email</th>
                <th className="px-[18px] py-4 font-normal">Created at</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-[18px] py-4">122</td>
                <td className="px-[18px] py-4">Alicia Room</td>
                <td className="px-[18px] py-4">aliciaroom@gmail.com</td>
                <td className="px-[18px] py-4">12/6/25</td>
              </tr>
              <tr>
                <td className="px-[18px] py-4">122</td>
                <td className="px-[18px] py-4">Alicia Room</td>
                <td className="px-[18px] py-4">aliciaroom@gmail.com</td>
                <td className="px-[18px] py-4">12/6/25</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
