import React from "react";

import { IoStatsChart } from "react-icons/io5";
import {
  FaGift,
  FaShoppingCart,
  FaDollarSign,
  FaBoxes,
  FaChartPie,
  FaChartLine,
  FaChartBar,
} from "react-icons/fa";

const cardClass =
  "flex items-center gap-2 rounded-md border border-[rgba(0,0,0,.2)] p-2 hover:bg-gray-300 cursor-pointer transition-all duration-300";

function DashboardSlider() {
  return (
    <div className="w-0 min-w-full max-w-full overflow-hidden">
      <div className="grid lg:grid-cols-4 gap-[10px] mt-4">
        {/* 1. New Order */}
        <div className={cardClass}>
          <FaGift className="text-4xl shrink-0 text-green-900" />
          <div className="flex pl-2 flex-1 min-w-0 flex-col">
            <h3 className="text-[16px] m-0">New Order</h3>
            <span className="text-[12px]">234</span>
          </div>
          <IoStatsChart className="text-4xl shrink-0 text-green-900" />
        </div>

        {/* 2. Sales */}
        <div className={cardClass}>
          <FaShoppingCart className="text-4xl shrink-0 text-blue-700" />
          <div className="flex pl-2 flex-1 min-w-0 flex-col">
            <h3 className="text-[16px] m-0">Sales</h3>
            <span className="text-[12px]">234</span>
          </div>
          <FaChartPie className="text-4xl shrink-0 text-blue-700" />
        </div>

        {/* 3. Revenue */}
        <div className={cardClass}>
          <FaDollarSign className="text-4xl shrink-0 text-orange-600" />
          <div className="flex pl-2 flex-1 min-w-0 flex-col">
            <h3 className="text-[16px] m-0">Revenue</h3>
            <span className="text-[12px]">234</span>
          </div>
          <FaChartLine className="text-4xl shrink-0 text-orange-600" />
        </div>

        {/* 4. Total Product */}
        <div className={cardClass}>
          <FaBoxes className="text-4xl shrink-0 text-purple-700" />
          <div className="flex pl-2 flex-1 min-w-0 flex-col">
            <h3 className="text-[16px] m-0">Total Product</h3>
            <span className="text-[12px]">234</span>
          </div>
          <FaChartBar className="text-4xl shrink-0 text-purple-700" />
        </div>
      </div>
    </div>
  );
}

export default DashboardSlider;
