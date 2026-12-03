import React, { useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";

import { Box, Button, TextField, Paper } from "@mui/material";

import { FiArrowLeft, FiSave } from "react-icons/fi";

function EditProduct() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const products = location.state?.products || [];
  const product =
    location.state?.product || products.find((item) => item.id === Number(id));

  const [formData, setFormData] = useState(() => ({
    name: product?.name || "",
    description: product?.description || "",
    category: product?.category || "",
    subCategory: product?.subCategory || "",
    price: product?.price ?? "",
    oldPrice: product?.oldPrice ?? "",
  }));

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.category.trim() || !formData.price) {
      alert("Please fill in the required fields.");
      return;
    }

    if (!product) {
      alert(
        "Product not found. Please open the product from the Products page.",
      );
      return;
    }

    const updatedProducts = products.map((item) =>
      item.id === product.id
        ? {
            ...item,
            ...formData,
            price: Number(formData.price),
            oldPrice: Number(formData.oldPrice || formData.price),
          }
        : item,
    );

    navigate("/admin/dashboard/products", {
      state: {
        products: updatedProducts,
      },
    });
  };

  if (!product) {
    return (
      <div className="mt-20 mx-4">
        <p className="text-red-500 mb-3">Product not found.</p>
        <Button
          variant="outlined"
          onClick={() => navigate("/admin/dashboard/products")}
        >
          Back to Products
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-20 mb-6 mx-4">
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <h2 className="text-xl font-semibold">Edit Product</h2>

        <Button
          size="small"
          variant="outlined"
          startIcon={<FiArrowLeft />}
          onClick={() =>
            navigate("/admin/dashboard/products", {
              state: { products },
            })
          }
        >
          Back
        </Button>
      </Box>

      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          p: 3,
        }}
      >
        <form onSubmit={handleUpdate}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },
              gap: 2,
            }}
          >
            <TextField
              size="small"
              label="Product Name"
              name="name"
              fullWidth
              required
              value={formData.name}
              onChange={handleChange}
            />

            <TextField
              size="small"
              label="Description"
              name="description"
              fullWidth
              value={formData.description}
              onChange={handleChange}
            />

            <TextField
              size="small"
              label="Category"
              name="category"
              fullWidth
              required
              value={formData.category}
              onChange={handleChange}
            />

            <TextField
              size="small"
              label="Sub Category"
              name="subCategory"
              fullWidth
              value={formData.subCategory}
              onChange={handleChange}
            />

            <TextField
              size="small"
              label="Price"
              name="price"
              type="number"
              fullWidth
              required
              value={formData.price}
              onChange={handleChange}
            />

            <TextField
              size="small"
              label="Old Price"
              name="oldPrice"
              type="number"
              fullWidth
              value={formData.oldPrice}
              onChange={handleChange}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mt: 3,
            }}
          >
            <Button
              type="submit"
              size="small"
              variant="contained"
              startIcon={<FiSave />}
            >
              Update Product
            </Button>
          </Box>
        </form>
      </Paper>
    </div>
  );
}

export default EditProduct;
