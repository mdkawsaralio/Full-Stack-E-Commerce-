import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  Box,
  Button,
  Checkbox,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  IconButton,
} from "@mui/material";

import { FiEdit2, FiTrash2, FiDownload, FiPlus } from "react-icons/fi";

const initialProducts = [
  {
    id: 1,
    name: "Women Embroidered Rayon Kurta Pant Set",
    description: "Kurta set for Women",
    category: "Electronics",
    subCategory: "Women",
    price: 58,
    oldPrice: 68,
    sales: 234,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=150",
  },
  {
    id: 2,
    name: "Women Printed Kurti",
    description: "Casual wear for Women",
    category: "Fashion",
    subCategory: "Women",
    price: 45,
    oldPrice: 55,
    sales: 180,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=150",
  },
];

function AdminProducts() {
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState(
    () => location.state?.products || initialProducts,
  );

  const [selected, setSelected] = useState([]);
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  const visibleProducts = filteredProducts.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected((previous) => [
        ...new Set([
          ...previous,
          ...visibleProducts.map((product) => product.id),
        ]),
      ]);
    } else {
      setSelected((previous) =>
        previous.filter(
          (id) => !visibleProducts.some((product) => product.id === id),
        ),
      );
    }
  };

  const handleSelectRow = (id) => {
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  const handleAddProduct = () => {
    navigate("/admin/dashboard/add-products", {
      state: { products },
    });
  };

  const handleEditProduct = (product) => {
    navigate(`/admin/dashboard/edit-products/${product.id}`, {
      state: {
        products,
        product,
      },
    });
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((previous) =>
        previous.filter((product) => product.id !== id),
      );

      setSelected((previous) => previous.filter((item) => item !== id));
    }
  };

  return (
    <div className="mt-20 mb-6 ml-4 mr-4">
      <Box sx={{ width: "100%" }}>
        {/* Page Heading */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <h2 className="text-xl font-semibold">Products </h2>
        </Box>

        {/* Category Filter and Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            flexWrap: "wrap",
            gap: 2,
            mb: 3,
          }}
        >
          <Box>
            <label className="block mb-1 text-sm font-semibold">
              Category By
            </label>

            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(0);
              }}
              className="w-[220px] h-[40px] text-sm border border-gray-300 rounded-md px-3 outline-none"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Box>

          <Box sx={{ display: "flex", gap: 1 }}>
            {/* Export button - functionality not added yet */}
            <Button
              size="small"
              variant="contained"
              startIcon={<FiDownload size={14} />}
              sx={{
                backgroundColor: "#079447",
                fontSize: "12px",
                px: 2,
                "&:hover": {
                  backgroundColor: "#06783a",
                },
              }}
            >
              Export
            </Button>

            <Button
              size="small"
              variant="contained"
              onClick={handleAddProduct}
              startIcon={<FiPlus size={14} />}
              sx={{
                fontSize: "12px",
                px: 2,
              }}
            >
              Add Product
            </Button>
          </Box>
        </Box>

        {/* Products Table */}
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: "none",
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            overflowX: "auto",
          }}
        >
          <Table
            size="small"
            sx={{
              "& .MuiTableCell-root": {
                borderBottom: "1px solid #e0e0e0",
                padding: "9px 12px",
                fontSize: "13px",
              },
            }}
          >
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell padding="checkbox">
                  <Checkbox
                    size="small"
                    checked={
                      visibleProducts.length > 0 &&
                      visibleProducts.every((product) =>
                        selected.includes(product.id),
                      )
                    }
                    indeterminate={
                      visibleProducts.some((product) =>
                        selected.includes(product.id),
                      ) &&
                      !visibleProducts.every((product) =>
                        selected.includes(product.id),
                      )
                    }
                    onChange={handleSelectAll}
                  />
                </TableCell>

                <TableCell sx={{ fontWeight: 700 }}>PRODUCT</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>CATEGORY</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>SUB CATEGORY</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>PRICE</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>SALES</TableCell>
                <TableCell align="center" sx={{ fontWeight: 700 }}>
                  ACTION
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleProducts.map((product) => (
                <TableRow hover key={product.id}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      size="small"
                      checked={selected.includes(product.id)}
                      onChange={() => handleSelectRow(product.id)}
                    />
                  </TableCell>

                  <TableCell sx={{ minWidth: 280 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-[64px] h-[64px] object-cover rounded-md"
                      />

                      <Box>
                        <p className="font-semibold text-[13px] leading-5">
                          {product.name}
                        </p>

                        <p className="text-xs text-gray-500">
                          {product.description}
                        </p>
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell>{product.category}</TableCell>
                  <TableCell>{product.subCategory}</TableCell>

                  <TableCell>
                    <p className="line-through text-gray-400 text-xs">
                      ৳{product.oldPrice}
                    </p>

                    <p className="font-semibold text-blue-600 text-sm">
                      ৳{product.price}
                    </p>
                  </TableCell>

                  <TableCell sx={{ minWidth: 125 }}>
                    <p className="mb-1 text-xs">
                      <strong>{product.sales}</strong> sale
                    </p>

                    <Box
                      sx={{
                        width: 110,
                        height: 7,
                        backgroundColor: "#eee",
                        borderRadius: 5,
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        sx={{
                          width: `${Math.min(product.sales / 5, 100)}%`,
                          height: "100%",
                          backgroundColor: "#079447",
                        }}
                      />
                    </Box>
                  </TableCell>

                  <TableCell align="center">
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        gap: 0.5,
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() => handleEditProduct(product)}
                        title="Edit product"
                      >
                        <FiEdit2 size={15} />
                      </IconButton>

                      <IconButton
                        size="small"
                        onClick={() => handleDeleteProduct(product.id)}
                        title="Delete product"
                      >
                        <FiTrash2 size={15} />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}

              {visibleProducts.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No products found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          component="div"
          count={filteredProducts.length}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
          onPageChange={(event, newPage) => setPage(newPage)}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value));
            setPage(0);
          }}
          sx={{
            "& .MuiTablePagination-toolbar": {
              minHeight: 48,
              fontSize: "12px",
            },
            "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
              {
                fontSize: "12px",
              },
          }}
        />
      </Box>
    </div>
  );
}

export default AdminProducts;
