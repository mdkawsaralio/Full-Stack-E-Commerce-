import React from "react";
import {
  FiPlus,
  FiSearch,
  FiFilter,
  FiEdit2,
  FiTrash2,
  FiChevronDown,
} from "react-icons/fi";
import Progress from "../Progress/Progress";
import Pagination from "@mui/material/Pagination";
import { Link } from "react-router-dom";

function DashboardProductTable() {
  return (
    <div className="mx-auto mt-8 bg-white border border-gray-200 rounded-md p-6 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Products</h2>

        <div className="flex items-center gap-3">
          <Link to="/admin/dashboard/add-products">
            {" "}
            <button className="flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
              <FiPlus />
              Add products
            </button>
          </Link>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-3 mb-6">
        <div className="flex items-center flex-1 bg-gray-100 rounded-xl px-4">
          <input
            type="search"
            placeholder="Search products..."
            className="w-full py-3 bg-transparent outline-none text-sm"
          />
          <FiSearch className="text-gray-500 text-xl" />
        </div>

        <button className="flex items-center gap-2 px-5 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50">
          <FiFilter />
          Filter
        </button>
      </div>

      {/* Product Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 text-sm">
              <th className="p-4">
                <input type="checkbox" className="w-4 h-4" />
              </th>

              <th className="p-4 font-semibold">
                PRODUCT <FiChevronDown className="inline ml-1" />
              </th>

              <th className="p-4 font-semibold">
                PRICE <FiChevronDown className="inline ml-1" />
              </th>

              <th className="p-4 font-semibold">
                QUANTITY <FiChevronDown className="inline ml-1" />
              </th>

              <th className="p-4 font-semibold">
                SALES <FiChevronDown className="inline ml-1" />
              </th>

              <th className="p-4"></th>
            </tr>
          </thead>

          <tbody>
            {/* Product 1 */}
            <tr className="border-b border-gray-200 hover:bg-gray-50 transition">
              <td className="p-4">
                <input type="checkbox" className="w-4 h-4" />
              </td>

              <td className="p-4">
                <div className="flex items-center gap-3 min-w-52">
                  <img
                    src="/images/product1.jpg"
                    alt="Product"
                    className="w-20 h-20 rounded-xl object-cover border border-gray-200"
                  />

                  <div>
                    <h3 className="font-semibold text-gray-800">Flörven</h3>
                    <p className="text-sm text-gray-500 mt-2">ID: 098327NT</p>
                  </div>
                </div>
              </td>

              <td className="p-4 font-semibold text-gray-800">$252.00</td>

              <td className="p-4 font-semibold text-gray-800">46</td>

              <td className="p-4 min-w-44">
                <p className="text-gray-500 mb-2">
                  <span className="font-medium text-gray-700">387</span> Sales
                </p>
                <div className="w-40 h-2.5 bg-gray-100 rounded-full">
                  <Progress value={50} type="green" />
                </div>
              </td>

              <td className="p-4">
                <div className="flex items-center gap-5 text-gray-500">
                  <button className="hover:text-blue-600">
                    <FiEdit2 size={19} />
                  </button>
                  <button className="hover:text-red-500">
                    <FiTrash2 size={19} />
                  </button>
                </div>
              </td>
            </tr>

            {/* Product 2 */}
            <tr className="border-b border-gray-200 hover:bg-gray-50 transition">
              <td className="p-4">
                <input type="checkbox" className="w-4 h-4" />
              </td>

              <td className="p-4">
                <div className="flex items-center gap-3 min-w-52">
                  <img
                    src="/images/product2.jpg"
                    alt="Product"
                    className="w-20 h-20 rounded-xl object-cover border border-gray-200"
                  />

                  <div>
                    <h3 className="font-semibold text-gray-800">Snövälla</h3>
                    <p className="text-sm text-gray-500 mt-2">ID: 098359NT</p>
                  </div>
                </div>
              </td>

              <td className="p-4 font-semibold text-gray-800">$139.00</td>

              <td className="p-4 font-semibold text-gray-800">28</td>

              <td className="p-4 min-w-44">
                <p className="text-gray-500 mb-2">
                  <span className="font-medium text-gray-700">892</span> Sales
                </p>
                <div className="w-40 h-2.5 bg-gray-100 rounded-full">
                  <Progress value={20} type="" />
                </div>
              </td>

              <td className="p-4">
                <div className="flex items-center gap-5 text-gray-500">
                  <button className="hover:text-blue-600">
                    <FiEdit2 size={19} />
                  </button>
                  <button className="hover:text-red-500">
                    <FiTrash2 size={19} />
                  </button>
                </div>
              </td>
            </tr>

            {/* Product 3 */}
            <tr className="border-b border-gray-200 hover:bg-gray-50 transition">
              <td className="p-4">
                <input type="checkbox" className="w-4 h-4" />
              </td>

              <td className="p-4">
                <div className="flex items-center gap-3 min-w-52">
                  <img
                    src="/images/product3.jpg"
                    alt="Product"
                    className="w-20 h-20 rounded-xl object-cover border border-gray-200"
                  />

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Echoes Necklace
                    </h3>
                    <p className="text-sm text-gray-500 mt-2">ID: 098383NT</p>
                  </div>
                </div>
              </td>

              <td className="p-4 font-semibold text-gray-800">$99.00</td>

              <td className="p-4 font-semibold text-gray-800">52</td>

              <td className="p-4 min-w-44">
                <p className="text-gray-500 mb-2">
                  <span className="font-medium text-gray-700">1145</span> Sales
                </p>
                <div className="w-40 h-2.5 bg-gray-100 rounded-full">
                  <Progress value={20} type="" />
                </div>
              </td>

              <td className="p-4">
                <div className="flex items-center gap-5 text-gray-500">
                  <button className="hover:text-blue-600">
                    <FiEdit2 size={19} />
                  </button>
                  <button className="hover:text-red-500">
                    <FiTrash2 size={19} />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="pt-4 flex items-center justify-center">
          <Pagination count={10} color="primary" />
        </div>
      </div>
    </div>
  );
}

export default DashboardProductTable;
