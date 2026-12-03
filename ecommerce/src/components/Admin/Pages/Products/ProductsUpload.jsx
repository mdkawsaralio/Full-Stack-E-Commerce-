import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, TextField, MenuItem } from "@mui/material";
import { FiArrowLeft, FiPlus } from "react-icons/fi";

const categories = {
  Fashion: ["Men", "Women", "Kids", "Accessories"],
  Electronics: ["Mobile", "Laptop", "Headphones", "Accessories"],
  Furniture: ["Sofa", "Chair", "Table", "Bed"],
  Beauty: ["Skincare", "Makeup", "Haircare"],
  Grocery: ["Fruits", "Vegetables", "Snacks", "Beverages"],
};

function ProductsUpload() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    subCategory: "",
    price: "",
    oldPrice: "",
    images: [],
  });

  const [previews, setPreviews] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "category" ? { subCategory: "" } : {}),
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (formData.images.length + files.length > 5) {
      alert("You can upload a maximum of 5 images.");
      e.target.value = "";
      return;
    }

    const validFiles = files.filter((file) => file.type.startsWith("image/"));

    if (validFiles.length !== files.length) {
      alert("Please select only image files.");
    }

    if (validFiles.length === 0) {
      e.target.value = "";
      return;
    }

    const newPreviews = validFiles.map((file) => URL.createObjectURL(file));

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...validFiles],
    }));

    setPreviews((prev) => [...prev, ...newPreviews]);

    e.target.value = "";
  };

  const handleRemoveImage = (index) => {
    URL.revokeObjectURL(previews[index]);

    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));

    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.category ||
      !formData.subCategory ||
      !formData.price
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (Number(formData.price) <= 0) {
      alert("Please enter a valid product price.");
      return;
    }

    if (formData.oldPrice && Number(formData.oldPrice) < 0) {
      alert("Please enter a valid old price.");
      return;
    }

    if (formData.images.length === 0) {
      alert("Please upload at least one product image.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      category: formData.category,
      subCategory: formData.subCategory,
      price: Number(formData.price),
      oldPrice: Number(formData.oldPrice || formData.price),
      sales: 0,
      images: [...previews],
    };

    navigate("/admin/dashboard/products", {
      state: { newProduct },
    });
  };

  return (
    <div className="mt-20 mb-6 mx-4">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-semibold">Add New Product</h2>
          <p className="text-sm text-gray-500">
            Add product details and images.
          </p>
        </div>

        <Button
          variant="outlined"
          size="small"
          startIcon={<FiArrowLeft />}
          onClick={() => navigate("/admin/dashboard/products")}
          sx={{ textTransform: "none" }}
        >
          Back
        </Button>
      </div>

      {/* Product Form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          backgroundColor: "#fff",
          borderRadius: "8px",
          padding: { xs: 2, sm: 3 },
          boxShadow: "0 1px 5px rgba(0,0,0,0.08)",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Product Name */}
          <TextField
            label="Product Name *"
            name="name"
            size="small"
            fullWidth
            value={formData.name}
            onChange={handleChange}
          />

          {/* Category Dropdown */}
          <TextField
            select
            label="Category *"
            name="category"
            size="small"
            fullWidth
            value={formData.category}
            onChange={handleChange}
          >
            {Object.keys(categories).map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>

          {/* Description */}
          <div className="md:col-span-2">
            <TextField
              label="Description"
              name="description"
              size="small"
              fullWidth
              multiline
              rows={3}
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Sub Category Dropdown */}
          <TextField
            select
            label="Sub Category *"
            name="subCategory"
            size="small"
            fullWidth
            value={formData.subCategory}
            onChange={handleChange}
            disabled={!formData.category}
          >
            {(categories[formData.category] || []).map((subCategory) => (
              <MenuItem key={subCategory} value={subCategory}>
                {subCategory}
              </MenuItem>
            ))}
          </TextField>

          {/* Price */}
          <TextField
            label="Price *"
            name="price"
            type="number"
            size="small"
            fullWidth
            value={formData.price}
            onChange={handleChange}
          />

          {/* Old Price */}
          <TextField
            label="Old Price"
            name="oldPrice"
            type="number"
            size="small"
            fullWidth
            value={formData.oldPrice}
            onChange={handleChange}
          />

          {/* Product Images */}
          <Box sx={{ gridColumn: "1 / -1", mt: 1 }}>
            <label className="block text-sm font-semibold mb-2">
              Product Images * (Maximum 5)
            </label>

            <Box
              sx={{
                border: "1px dashed #bdbdbd",
                borderRadius: "8px",
                p: 2,
              }}
            >
              <div className="flex flex-wrap gap-3">
                {previews.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-[100px] h-[100px] object-cover rounded-md border"
                    />

                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute -top-2 -right-2 bg-white text-red-500 border rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-50"
                    >
                      ×
                    </button>
                  </div>
                ))}

                {formData.images.length < 5 && (
                  <label className="w-[100px] h-[100px] border border-dashed rounded-md flex flex-col items-center justify-center cursor-pointer text-gray-500 hover:bg-gray-50">
                    <FiPlus size={24} />
                    <span className="text-xs mt-1">Add Image</span>

                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      hidden
                      onChange={handleImageChange}
                    />
                  </label>
                )}
              </div>

              <p className="text-xs text-gray-500 mt-3">
                Upload up to 5 images. You can remove images before submitting.
              </p>
            </Box>
          </Box>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end mt-5">
          <Button
            type="submit"
            variant="contained"
            startIcon={<FiPlus />}
            sx={{
              textTransform: "none",
              backgroundColor: "#07943d",
              "&:hover": {
                backgroundColor: "#067a32",
              },
            }}
          >
            Add Product
          </Button>
        </div>
      </Box>
    </div>
  );
}

export default ProductsUpload;
