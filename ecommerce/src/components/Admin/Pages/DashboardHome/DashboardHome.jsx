import React from "react";

import DashboardSlider from "../../components/DashboardSlider/DashboardSlider";
import DashboardTop from "../../components/DashboardTop/DashboardTop";
import DashboardTable from "../../components/DashboardTable/DashboardTable";
import DashboardProductTable from "../../components/DashboardTable/DashboardProductTable";
import Chart from "../../components/Chart/Chart";

function Dashboard() {
  return (
    <div className="w-0 min-w-[97%] max-w-[97%] mx-auto my-4">
      <DashboardTop />
      <DashboardSlider />
      <DashboardTable />
      <DashboardProductTable />
      <Chart />
    </div>
  );
}

export default Dashboard;
