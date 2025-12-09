import { redirect } from "react-router";
import type { Route } from "./+types/home";
import { useState } from "react";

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
  const [tableData, setTableData] = useState(data);

  const handleSort = (key: string) => {
    const sortedData = [...tableData].sort((a: any, b: any) => {
      if (a[key] < b[key]) return -1;
      if (a[key] > b[key]) return 1;
      return 0;
    });
    setTableData(sortedData);
  };

  const handleSearch = (query: string) => {
    const filteredData = data.filter(
      (item) =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.email.toLowerCase().includes(query.toLowerCase()) ||
        item.id.toString().includes(query) ||
        item.createdAt.toLowerCase().includes(query.toLowerCase())
    );
    setTableData(filteredData);
  };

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
            onChange={(e) => handleSearch(e.target.value)}
          />
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#232323]">
                <th className="px-[18px] py-4 font-normal">
                  <span
                    className="cursor-pointer"
                    onClick={() => handleSort("id")}
                  >
                    ID
                  </span>
                </th>
                <th className="px-[18px] py-4 font-normal">
                  <span
                    className="cursor-pointer"
                    onClick={() => handleSort("name")}
                  >
                    Name
                  </span>
                </th>
                <th className="px-[18px] py-4 font-normal">
                  <span
                    className="cursor-pointer"
                    onClick={() => handleSort("email")}
                  >
                    Email
                  </span>
                </th>
                <th className="px-[18px] py-4 font-normal">
                  <span
                    className="cursor-pointer"
                    onClick={() => handleSort("createdAt")}
                  >
                    Created at
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((data) => (
                <tr key={data.id}>
                  <td className="px-[18px] py-4">{data.id}</td>
                  <td className="px-[18px] py-4">{data.name}</td>
                  <td className="px-[18px] py-4">{data.email}</td>
                  <td className="px-[18px] py-4">{data.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

const data = [
  {
    id: 122,
    name: "Alicia Room",
    email: "aliciaroom@gmail.com",
    createdAt: "12/6/25",
  },
  {
    id: 273,
    name: "Thanos Excellent",
    email: "thisisthanos@gmail.com",
    createdAt: "5/7/25",
  },
  {
    id: 15,
    name: "John Dev",
    email: "johndev@gmail.com",
    createdAt: "2/8/25",
  },
  {
    id: 28,
    name: "Svelte vs React",
    email: "sveltewin@gmail.com",
    createdAt: "10/10/25",
  },
  {
    id: 7,
    name: "Kami",
    email: "kami@gmail.com",
    createdAt: "22/12/25",
  },
];
