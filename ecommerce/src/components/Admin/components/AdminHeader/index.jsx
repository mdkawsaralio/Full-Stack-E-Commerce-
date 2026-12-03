import React, { useContext } from "react";
import Button from "@mui/material/Button";
import { MdOutlineMenu } from "react-icons/md";
import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import MailIcon from "@mui/icons-material/Mail";
import { IoMdNotifications } from "react-icons/io";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import { AdminSidebarContext } from "../../../../App";

function AdminHeader() {
  const context = useContext(AdminSidebarContext);
  const [anchorAcc, setAnchorAcc] = React.useState(null);
  const open = Boolean(anchorAcc);
  const handleClick = (event) => {
    setAnchorAcc(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorAcc(null);
  };
  return (
    <>
      <header
        className={`${context.Opensidebar ? "pl-[18%]" : "pl-4"} w-full h-[50px] bg-[#f1f1f1] shadow-md flex items-center justify-between transition-all fixed top-0 left-0 z-10`}
      >
        <div className="part1">
          <Button
            className="!w-[40px] !h-[40px] !rounded-full !min-w-[40px]"
            onClick={() => context.setOpensidebar(!context.Opensidebar)}
          >
            <MdOutlineMenu className="text-[22px] text-[rgba(0,0,0,.8)]" />
          </Button>
        </div>
        <div className="part2 pr-10 flex items-center justify-end gap-4">
          <IconButton aria-label="show 4 unread messages">
            <Badge badgeContent={4} color="error">
              <IoMdNotifications />
            </Badge>
          </IconButton>

          <div className=" relative">
            <div
              className="rounded-full w-[35px] h-[35px] overflow-hidden cursor-pointer"
              onClick={handleClick}
            >
              <img
                className="h-full w-full object-cover"
                src="https://images.pexels.com/photos/10143324/pexels-photo-10143324.jpeg"
              ></img>
            </div>
            <Menu
              anchorEl={anchorAcc}
              id="account-menu"
              open={open}
              onClose={handleClose}
              onClick={handleClose}
              slotProps={{
                paper: {
                  elevation: 0,
                  sx: {
                    overflow: "visible",
                    filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                    mt: 1.5,
                    "& .MuiAvatar-root": {
                      width: 32,
                      height: 32,
                      ml: -0.5,
                      mr: 1,
                    },
                    "&::before": {
                      content: '""',
                      display: "block",
                      position: "absolute",
                      top: 0,
                      right: 14,
                      width: 10,
                      height: 10,
                      bgcolor: "background.paper",
                      transform: "translateY(-50%) rotate(45deg)",
                      zIndex: 0,
                    },
                  },
                },
              }}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              <MenuItem onClick={handleClose}>
                <div className="flex items-center gap-3 ! bg-transparent">
                  <div className="rounded-full w-[35px] h-[35px] overflow-hidden cursor-pointer">
                    <img
                      className="h-full w-full object-cover"
                      src="https://images.pexels.com/photos/10143324/pexels-photo-10143324.jpeg"
                    ></img>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px]">Md.kawsar ali</span>
                    <span className="text-[12px]">
                      kawsaralio1996@gmail.com
                    </span>
                  </div>
                </div>
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleClose}>Profile</MenuItem>
              <MenuItem onClick={handleClose}>Account Setting</MenuItem>
              <Divider />
              <MenuItem onClick={handleClose}>Logout</MenuItem>
            </Menu>
          </div>
        </div>
      </header>
    </>
  );
}

export default AdminHeader;
