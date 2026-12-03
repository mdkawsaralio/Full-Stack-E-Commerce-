import React from "react";
import Pagination from "@mui/material/Pagination";

function DashboardTable() {
  return (
    <>
      <div className="relative overflow-x-auto border border-gray-200 rounded-md mt-7">
        <div className="mx-auto mt-8 mb-6 pl-4 pr-4">
          <div className="flex justify-between items-center pb-5 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                New Orders
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Track your recent orders
              </p>
            </div>

            <div className="relative">
              <input
                type="search"
                placeholder="Search orders..."
                className="w-64 border border-gray-200 bg-gray-50 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-red-500 focus:bg-white transition"
              />
            </div>
          </div>
        </div>
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-heading">
            <tr>
              <th scope="col" className="px-6 py-3 font-semibold">
                Order ID
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Product name
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Color
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Category
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-neutral-primary">
              <td className="px-6 py-4">1234</td>
              <th
                scope="row"
                className="px-6 py-4 font-medium text-heading whitespace-nowrap"
              >
                Apple MacBook Pro 17"
              </th>
              <td className="px-6 py-4">Silver</td>
              <td className="px-6 py-4">Laptop</td>
              <td className="px-6 py-4">$2999</td>
            </tr>
            <tr className="bg-neutral-primary">
              <td className="px-6 py-4">1234</td>
              <th
                scope="row"
                className="px-6 py-4 font-medium text-heading whitespace-nowrap"
              >
                Microsoft Surface Pro
              </th>
              <td className="px-6 py-4">White</td>
              <td className="px-6 py-4">Laptop PC</td>
              <td className="px-6 py-4">$1999</td>
            </tr>
            <tr className="bg-neutral-primary">
              <td className="px-6 py-4">1234</td>
              <th
                scope="row"
                className="px-6 py-4 font-medium text-heading whitespace-nowrap"
              >
                Magic Mouse 2
              </th>
              <td className="px-6 py-4">Black</td>
              <td className="px-6 py-4">Accessories</td>
              <td className="px-6 py-4">$99</td>
            </tr>
          </tbody>
        </table>
        <div className="pt-4 pb-4 flex items-center justify-center">
          <Pagination count={10} color="primary" />
        </div>
      </div>
    </>
  );
}

export default DashboardTable;
