import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from "@mui/material";
import { MdEdit, MdDelete } from "react-icons/md";

const defaultRows = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=100",
    categoryName: "Vegetables",
    subCategory: "Fresh Vegetables, Organic Vegetables",
    products: 45,
    status: "Active",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=100",
    categoryName: "Fruits",
    subCategory: "Fresh Fruits, Dry Fruits",
    products: 32,
    status: "Active",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=100",
    categoryName: "Dairy",
    subCategory: "Milk, Cheese, Butter",
    products: 28,
    status: "Active",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=100",
    categoryName: "Beverages",
    subCategory: "Juice, Soft Drinks, Tea",
    products: 20,
    status: "Inactive",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=100",
    categoryName: "Meat",
    subCategory: "Beef, Chicken, Fish",
    products: 18,
    status: "Active",
  },
];

function CategoryList() {
  const navigate = useNavigate();

  const [rows, setRows] = useState(() => {
    const savedRows = localStorage.getItem("categories");

    if (savedRows) {
      return JSON.parse(savedRows);
    }

    localStorage.setItem("categories", JSON.stringify(defaultRows));
    return defaultRows;
  });

  const [openEdit, setOpenEdit] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [formData, setFormData] = useState({
    categoryName: "",
    subCategory: "",
    image: "",
    status: "Active",
  });

  // Open Edit Dialog
  const handleEdit = (row) => {
    setSelectedCategory(row);

    setFormData({
      categoryName: row.categoryName,
      subCategory: row.subCategory,
      image: row.image,
      status: row.status,
    });

    setOpenEdit(true);
  };

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update Category
  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedRows = rows.map((row) =>
      row.id === selectedCategory.id
        ? {
            ...row,
            ...formData,
          }
        : row,
    );

    setRows(updatedRows);
    localStorage.setItem("categories", JSON.stringify(updatedRows));

    setOpenEdit(false);
    setSelectedCategory(null);
  };

  // Delete Category
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (confirmDelete) {
      const updatedRows = rows.filter((row) => row.id !== id);

      setRows(updatedRows);
      localStorage.setItem("categories", JSON.stringify(updatedRows));
    }
  };

  const columns = [
    {
      field: "image",
      headerName: "Photo",
      width: 100,
      sortable: false,
      renderCell: (params) => (
        <img
          src={params.value}
          alt={params.row.categoryName}
          className="w-11 h-11 rounded-md object-cover"
        />
      ),
    },
    {
      field: "categoryName",
      headerName: "Category Name",
      width: 170,
    },
    {
      field: "subCategory",
      headerName: "Sub Category",
      width: 280,
    },
    {
      field: "products",
      headerName: "Available Products",
      width: 170,
      type: "number",
      renderCell: (params) => (
        <span className="font-semibold text-gray-700">
          {params.value} Products
        </span>
      ),
    },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            params.value === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      width: 130,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
          <Button
            size="small"
            color="primary"
            variant="outlined"
            onClick={() => handleEdit(params.row)}
            sx={{ minWidth: 32, padding: "5px" }}
          >
            <MdEdit size={17} />
          </Button>

          <Button
            size="small"
            color="error"
            variant="outlined"
            onClick={() => handleDelete(params.row.id)}
            sx={{ minWidth: 32, padding: "5px" }}
          >
            <MdDelete size={17} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-20 ml-4 mr-4">
      {/* Page Header */}
      <div className="mb-5 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            Category List
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage all your product categories
          </p>
        </div>

        <Button
          variant="contained"
          onClick={() => navigate("/admin/add-category")}
        >
          Add Category
        </Button>
      </div>

      {/* Category Table */}
      <Paper sx={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: {
                page: 0,
                pageSize: 5,
              },
            },
          }}
          pageSizeOptions={[5, 10]}
          checkboxSelection
          disableRowSelectionOnClick
          rowHeight={65}
          sx={{
            border: 0,
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#f5f5f5",
              fontWeight: 600,
            },
            "& .MuiDataGrid-cell": {
              display: "flex",
              alignItems: "center",
            },
          }}
        />
      </Paper>

      {/* Edit Category Dialog */}
      <Dialog
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle className="font-semibold">Edit Category</DialogTitle>

        <form onSubmit={handleUpdate}>
          <DialogContent>
            <div className="flex flex-col gap-4 pt-2">
              <TextField
                fullWidth
                label="Category Name"
                name="categoryName"
                value={formData.categoryName}
                onChange={handleChange}
                required
              />

              <TextField
                fullWidth
                label="Sub Category"
                name="subCategory"
                value={formData.subCategory}
                onChange={handleChange}
                placeholder="Fresh Vegetables, Organic Vegetables"
                required
              />

              <TextField
                fullWidth
                label="Image URL"
                name="image"
                value={formData.image}
                onChange={handleChange}
              />

              {formData.image && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Image Preview</p>
                  <img
                    src={formData.image}
                    alt="Category preview"
                    className="w-20 h-20 rounded-md object-cover border"
                  />
                </div>
              )}

              <TextField
                fullWidth
                select
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </TextField>
            </div>
          </DialogContent>

          <DialogActions className="px-6 pb-4">
            <Button
              color="inherit"
              variant="outlined"
              onClick={() => setOpenEdit(false)}
            >
              Cancel
            </Button>

            <Button type="submit" variant="contained">
              Update Category
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </div>
  );
}

export default CategoryList;
