import "./App.css";
import React, { createContext, useState, useContext } from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";

// Customer components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Customer pages
import Home from "./components/pages/Home";
import ProduceListing from "./components/pages/ProductListing";
import Productdetails from "./components/pages/Productdetails";
import Login from "./components/pages/Login";
import Registration from "./components/pages/Registration";
import CartPage from "./components/pages/Cartitem";
import ForgetPassword from "./components/pages/ForgetPassword";
import VerifyOTP from "./components/RecoverPassword/OtpVarify";
import ResetPassword from "./components/RecoverPassword/RecoverPassword";
import Checkout from "./components/pages/CheckOut";
import Profile from "./components/pages/MyProfile";
import MyOrders from "./components/pages/MyOrder";

// Product details modal
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import ProductDetailsItem from "./components/ProductDetailsItem/ProductDetailsItem";
import { IoIosClose } from "react-icons/io";

// Admin components
import AdminHeader from "./components/Admin/components/AdminHeader";
import Dashboard from "./components/Admin/Pages/DashboardHome/DashboardHome";
import AdminLogin from "./components/Admin/Pages/Login";
import AdminRegistration from "./components/Admin/Pages/Registration";
import AdminForgetPassword from "./components/Admin/Pages/ForgetPassword";
import AdminVerifyOTP from "./components/Admin/Pages/PasswordRecovery/OTP";
import AdminResetPassword from "./components/Admin/Pages/PasswordRecovery/RecoveryPassword";
import ProductsUpload from "./components/Admin/Pages/Products/ProductsUpload";
import UserTable from "./components/Admin/Pages/User";
import CategoryList from "./components/Admin/Pages/CategoryList";
import AddCategory from "./components/Admin/Pages/AddCategory";
import AdminSidebar from "./components/Admin/components/AdminSidebar/AdminSidebar";
import AdminProducts from "./components/Admin/Pages/Products";
import EditProduct from "./components/Admin/Pages/Products/ProductEdit";
import Orders from "./components/Admin/Pages/Orders";

// Notifications
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Context
const MyContext = createContext();
const AdminSidebarContext = createContext();

// Customer Layout
function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

// Admin Layout
function AdminLayout() {
  const { Opensidebar } = useContext(AdminSidebarContext);

  return (
    <>
      <AdminHeader />
      <div className=" flex flex-row gap-2">
        <AdminSidebar />

        <div
          className={`${Opensidebar ? "ml-[18%]" : "ml-0"} flex-1 transition-all`}
        >
          <Outlet />
        </div>
      </div>
    </>
  );
}

function App() {
  const [islogin, setislogin] = useState(true);

  const [OpenProductDetailsModal, setOpenProductDetailsModal] = useState(false);

  const [Opensidebar, setOpensidebar] = useState(true);
  const [isAdminlogin, setisAdminlogin] = useState(true);

  const handleCloseOpenProductDetailsModal = () => {
    setOpenProductDetailsModal(false);
  };

  const values = {
    OpenProductDetailsModal,
    setOpenProductDetailsModal,
    islogin,
    setislogin,
  };
  const adminSidebar = {
    Opensidebar,
    setOpensidebar,
    isAdminlogin,
    setisAdminlogin,
  };
  return (
    <>
      <MyContext.Provider value={values}>
        <AdminSidebarContext.Provider value={adminSidebar}>
          <Routes>
            {/* Customer Layout */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />

              <Route path="/Product-listing" element={<ProduceListing />} />

              <Route path="/Product-details/:id" element={<Productdetails />} />

              <Route path="/login" element={<Login />} />

              <Route path="/registration" element={<Registration />} />

              <Route path="/cart-items" element={<CartPage />} />

              <Route path="/password-recovary" element={<ForgetPassword />} />

              <Route
                path="/password-recovary/otp-verify"
                element={<VerifyOTP />}
              />

              <Route
                path="/password-recovary/reset-password"
                element={<ResetPassword />}
              />

              <Route path="/checkout" element={<Checkout />} />

              <Route path="/profile" element={<Profile />} />

              <Route path="/orders" element={<MyOrders />} />
            </Route>

            {/* Admin Layout */}
            <Route
              path="/admin"
              element={
                isAdminlogin ? (
                  <Navigate to="/admin/dashboard" replace />
                ) : (
                  <AdminLogin />
                )
              }
            />
            <Route path="/admin/registration" element={<AdminRegistration />} />
            <Route
              path="/admin/forgot-password"
              element={<AdminForgetPassword />}
            />
            <Route path="/admin/verify-otp" element={<AdminVerifyOTP />} />
            <Route
              path="/admin/reset-password"
              element={<AdminResetPassword />}
            />

            <Route
              path="/admin/dashboard"
              element={
                isAdminlogin ? (
                  <AdminLayout />
                ) : (
                  <Navigate to="/admin" replace />
                )
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="add-products" element={<ProductsUpload />} />
              <Route path="edit-products/:id" element={<EditProduct />} />
              <Route path="users" element={<UserTable />} />
              <Route path="category-list" element={<CategoryList />} />
              <Route path="add-category" element={<AddCategory />} />
              <Route path="orders" element={<Orders />} />
            </Route>
          </Routes>
        </AdminSidebarContext.Provider>
      </MyContext.Provider>

      {/* Product Details Modal */}
      <Dialog
        open={OpenProductDetailsModal}
        fullWidth
        maxWidth="lg"
        onClose={handleCloseOpenProductDetailsModal}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        className="product-details-modal"
      >
        <DialogContent>
          <div className="modal-content">
            <ProductDetailsItem />

            <button
              onClick={handleCloseOpenProductDetailsModal}
              className="product-details-modal-close-icon"
            >
              <IoIosClose />
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
        newestOnTop
        closeOnClick
        pauseOnHover
      />
    </>
  );
}

export default App;
export { MyContext };
export { AdminSidebarContext };
