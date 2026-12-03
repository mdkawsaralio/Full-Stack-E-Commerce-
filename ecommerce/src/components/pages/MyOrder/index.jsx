import React, { useState } from "react";
import { Dialog, DialogContent } from "@mui/material";
import { IoIosClose } from "react-icons/io";

import StatusBadge from "./statusbadge";
import OrderDetails from "../../Orderdetails/OrderDetails";

function MyOrders() {
  // Hardcoded orders (replace with API data later)
  const orders = [
    {
      id: "ORD-1001",
      product: {
        name: "A-Line Kurti With Sharara",
        brand: "Sangria",
        image:
          "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900",
        price: 1300,
        oldPrice: 1450,
        rating: 5,
        reviews: 4,
        size: "M",
        quantity: 1,
        description: "A beautiful A-Line Kurti with Sharara and Dupatta.",
      },
      quantity: 1,
      status: "Processing",
    },
    {
      id: "ORD-1002",
      product: {
        name: "Casual Summer Dress",
        brand: "Fashion House",
        image:
          "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900",
        price: 1500,
        oldPrice: 1800,
        rating: 4,
        reviews: 8,
        size: "L",
        quantity: 2,
        description: "A comfortable summer dress for everyday use.",
      },
      quantity: 2,
      status: "Shipped",
    },
    {
      id: "ORD-1003",
      product: {
        name: "Traditional Women's Dress",
        brand: "Fashion House",
        image:
          "https://images.unsplash.com/photo-1583391733956-6c78276477e1?w=900",
        price: 1800,
        oldPrice: 2000,
        rating: 5,
        reviews: 12,
        size: "M",
        quantity: 1,
        description: "An elegant traditional dress.",
      },
      quantity: 1,
      status: "Delivered",
    },
    {
      id: "ORD-1004",
      product: {
        name: "Printed Casual Dress",
        brand: "Sangria",
        image:
          "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900",
        price: 1200,
        oldPrice: 1400,
        rating: 4,
        reviews: 6,
        size: "S",
        quantity: 1,
        description: "A stylish printed casual dress.",
      },
      quantity: 1,
      status: "Cancelled",
    },
  ];

  // Active tab
  const [activeTab, setActiveTab] = useState("All");

  // Modal states
  const [OpenProductDetailsModal, setOpenProductDetailsModal] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const tabs = ["All", "Processing", "Shipped", "Delivered", "Cancelled"];

  // Filter orders according to active tab
  const filteredOrders =
    activeTab === "All"
      ? orders
      : orders.filter((order) => order.status === activeTab);

  // Open product details
  const handleOpenProductDetailsModal = (product) => {
    setSelectedProduct(product);
    setOpenProductDetailsModal(true);
  };

  // Close product details
  const handleCloseOpenProductDetailsModal = () => {
    setOpenProductDetailsModal(false);
  };

  return (
    <div className="w-[90%] ml-auto mr-auto mb-30 p-4 md:p-6">
      {/* Page Heading */}
      <h2 className="text-2xl font-semibold mb-6">My Orders</h2>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 border-b border-gray-200 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-all ${
              activeTab === tab
                ? "border-green-600 text-green-600"
                : "border-transparent text-gray-500 hover:text-green-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm">
              <th className="p-4 text-left font-semibold">Order ID</th>
              <th className="p-4 text-left font-semibold">Product Name</th>
              <th className="p-4 text-left font-semibold">Quantity</th>
              <th className="p-4 text-left font-semibold">Active Status</th>
              <th className="p-4 text-left font-semibold">Details</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  <td className="p-4 text-sm font-medium text-gray-700">
                    {order.id}
                  </td>

                  <td className="p-4 text-sm text-gray-700">
                    {order.product.name}
                  </td>

                  <td className="p-4 text-sm text-gray-700">
                    {order.quantity}
                  </td>

                  <td className="p-4">
                    <StatusBadge status={order.status} />
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        handleOpenProductDetailsModal(order.product)
                      }
                      className="text-green-600 hover:text-green-700 font-medium text-sm"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-500">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Product Details Modal */}
      <Dialog
        open={OpenProductDetailsModal}
        maxWidth={false}
        onClose={handleCloseOpenProductDetailsModal}
        sx={{
          "& .MuiDialog-paper": {
            width: "550px",
            maxWidth: "90vw",
            margin: "16px",
          },
        }}
      >
        <DialogContent>
          <div className="relative">
            <OrderDetails product={selectedProduct} />

            <button
              onClick={handleCloseOpenProductDetailsModal}
              className="absolute top-0 right-0 text-3xl text-gray-600 hover:text-black"
            >
              <IoIosClose />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default MyOrders;
