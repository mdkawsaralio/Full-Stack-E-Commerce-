import React, { useState } from "react";
import {
  TextField,
  Button,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
} from "@mui/material";

import { MdCloudUpload, MdClose, MdAdd } from "react-icons/md";

function AddCategory() {
  const [categoryName, setCategoryName] = useState("");
  const [subCategories, setSubCategories] = useState([""]);
  const [status, setStatus] = useState("Active");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Add subcategory
  const addSubCategory = () => {
    setSubCategories([...subCategories, ""]);
  };

  // Update subcategory
  const handleSubCategoryChange = (index, value) => {
    const updated = [...subCategories];
    updated[index] = value;
    setSubCategories(updated);
  };

  // Remove subcategory
  const removeSubCategory = (index) => {
    setSubCategories(subCategories.filter((_, i) => i !== index));
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const categoryData = {
      categoryName,
      subCategories: subCategories.filter((item) => item.trim()),
      status,
      image,
    };

    console.log("Category Data:", categoryData);

    alert("Category added successfully!");
  };

  return (
    <div className="mt-20 ml-4 mr-4 mb-10">
      {/* Page Header */}
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-gray-800">Add Category</h2>
        <p className="text-sm text-gray-500 mt-1">
          Create a new product category
        </p>
      </div>

      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          p: 3,
        }}
      >
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category Name */}
            <div>
              <TextField
                fullWidth
                label="Category Name"
                placeholder="Enter category name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                required
                size="small"
              />
            </div>

            {/* Category Status */}
            <div>
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select
                  value={status}
                  label="Status"
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </div>
          </div>

          {/* Category Image */}
          <div className="mt-7">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category Image
            </label>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-5">
              {preview ? (
                <div className="relative w-32 h-32">
                  <img
                    src={preview}
                    alt="Category Preview"
                    className="w-full h-full object-cover rounded-lg"
                  />

                  <IconButton
                    size="small"
                    onClick={() => {
                      setImage(null);
                      setPreview("");
                    }}
                    sx={{
                      position: "absolute",
                      top: -10,
                      right: -10,
                      backgroundColor: "#fff",
                      boxShadow: 1,
                    }}
                  >
                    <MdClose />
                  </IconButton>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center cursor-pointer py-5">
                  <MdCloudUpload size={35} className="text-gray-400" />

                  <p className="text-sm text-gray-600 mt-2">
                    Click to upload category image
                  </p>

                  <p className="text-xs text-gray-400 mt-1">PNG, JPG or WEBP</p>

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
              )}
            </div>
          </div>

          {/* Subcategories */}
          <div className="mt-7">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base font-semibold text-gray-800">
                Subcategories
              </h3>

              <Button
                variant="outlined"
                size="small"
                startIcon={<MdAdd />}
                onClick={addSubCategory}
              >
                Add Subcategory
              </Button>
            </div>

            <div className="flex flex-col gap-3">
              {subCategories.map((subCategory, index) => (
                <div key={index} className="flex items-center gap-2">
                  <TextField
                    fullWidth
                    size="small"
                    label={`Subcategory ${index + 1}`}
                    placeholder="Enter subcategory name"
                    value={subCategory}
                    onChange={(e) =>
                      handleSubCategoryChange(index, e.target.value)
                    }
                  />

                  {subCategories.length > 1 && (
                    <IconButton
                      color="error"
                      onClick={() => removeSubCategory(index)}
                    >
                      <MdClose />
                    </IconButton>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-8 pt-5 border-t border-gray-200">
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => {
                setCategoryName("");
                setSubCategories([""]);
                setStatus("Active");
                setImage(null);
                setPreview("");
              }}
            >
              Reset
            </Button>

            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#07943d",
                "&:hover": {
                  backgroundColor: "#074f23",
                },
                textTransform: "capitalize",
                px: 4,
              }}
            >
              Save Category
            </Button>
          </div>
        </form>
      </Paper>
    </div>
  );
}

export default AddCategory;
