import React from "react";
import logo from "../../../Header/logo.svg";
import { Button } from "@mui/material";
import { MdCategory, MdDashboard } from "react-icons/md";
import { CiUser } from "react-icons/ci";
import { MdProductionQuantityLimits } from "react-icons/md";
import { BsBorderStyle } from "react-icons/bs";
import { IoIosLogOut } from "react-icons/io";
import { FaAngleUp } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";
import { BiCategoryAlt } from "react-icons/bi";
import { Collapse } from "react-collapse";
import { AdminSidebarContext } from "../../../../App";
import { useContext } from "react";
import { Link } from "react-router-dom";
function AdminSidebar() {
  const { Opensidebar } = useContext(AdminSidebarContext);
  const [submenu, setsubmenu] = React.useState(null);
  const isOpensub = (index) => {
    if (submenu !== index) {
      setsubmenu(index);
    } else {
      setsubmenu(null);
    }
  };
  return (
    <div
      className={`${Opensidebar ? "w-[18%]" : "w-0 border-0"} overflow-hidden h-screen bg-gray-100 border-r border-[rgba(0,0,0,.2)] fixed top-0 left-0 transition-all z-20`}
    >
      <div className="flex align-center justify-center items-start p-0 m-0">
        <img src={logo} className="h-[50px] w-[80px] block m-0 p-0" />
      </div>

      <div className="w-full mt-15">
        <ul>
          <li className="w-full pl-3">
            <Link to="/admin/dashboard">
              <Button className="!w-full !justify-start !gap-2 !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)] py-2">
                <MdDashboard />
                <span>Dashboard</span>
              </Button>
            </Link>
          </li>

          <li className="w-full pl-3">
            <Link to="/admin/dashboard/users">
              <Button className="!w-full !justify-start !gap-2 !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)] py-2">
                <CiUser />
                <span>User</span>
              </Button>
            </Link>
          </li>

          <li className="w-full pl-3">
            <Button
              className="!w-full !justify-start !gap-2 !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)] py-2"
              onClick={() => isOpensub(1)}
            >
              <MdProductionQuantityLimits />
              <span>Category</span>
              <span className="ml-auto flex items-center justify-end">
                {submenu === 1 ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </Button>

            <Collapse isOpened={submenu === 1}>
              <ul className="w-full">
                <li className="w-full pl-6">
                  <Link to="/admin/dashboard/category-list">
                    <Button className="!w-full !justify-start !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)]">
                      Category List
                    </Button>
                  </Link>
                </li>

                <li className="w-full pl-6">
                  <Link to="/admin/dashboard/add-category">
                    <Button className="!w-full !justify-start !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)]">
                      Add Category
                    </Button>
                  </Link>
                </li>
              </ul>
            </Collapse>
          </li>
          <li className=" w-full pl-3">
            <Button
              className="!w-full !justify-start !gap-2 !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)] py-2 "
              onClick={() => isOpensub(2)}
            >
              <BiCategoryAlt />

              <span>Products</span>

              <span className="ml-auto flex items-center justify-center">
                {submenu === 2 ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </Button>

            <Collapse isOpened={submenu === 2}>
              <ul className="w-full">
                <li className="w-full pl-6">
                  <Link to="/admin/dashboard/products">
                    <Button className="!w-full !justify-start !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)]">
                      Product list
                    </Button>
                  </Link>
                </li>

                <li className="w-full pl-6">
                  <Link to="/admin/dashboard/add-products">
                    <Button className="!w-full !justify-start !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)]">
                      Add Product
                    </Button>
                  </Link>
                </li>
              </ul>
            </Collapse>
          </li>

          <li className=" w-full pl-3">
            <Link to="/admin/dashboard/orders">
              <Button className="!w-full !justify-start !gap-2 !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)] py-2 ">
                <BsBorderStyle />
                <span>Orders</span>
              </Button>
            </Link>
          </li>

          <li className=" w-full pl-3">
            <Button className="!w-full !justify-start !gap-2 !capitalize !font-[700] !text-[16px] !text-[rgba(0,0,0,0.69)] py-2">
              <IoIosLogOut />
              <span>Logout</span>
            </Button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default AdminSidebar;
