import React from "react";
import Rating from "@mui/material/Rating";

function OrderDetails({ product }) {
  if (!product) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-4 items-start p-2">
      {/* Product Image */}
      <div>
        <img
          src={product.image}
          alt={product.name}
          className="w-full max-w-[180px] h-[200px] object-cover rounded-lg"
        />
      </div>

      {/* Product Information */}
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>

        <p className="text-xs text-gray-500">Brand: {product.brand}</p>

        <div className="flex items-center gap-2">
          <Rating value={product.rating} readOnly size="small" />
          <span className="text-xs text-gray-500">
            ({product.reviews} reviews)
          </span>
        </div>

        <p className="text-lg font-bold text-green-700">
          ৳{product.price}
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through ml-2 font-normal">
              ৳{product.oldPrice}
            </span>
          )}
        </p>

        <p className="text-sm text-gray-600 leading-5">{product.description}</p>

        <div className="flex gap-5 text-sm text-gray-700 pt-1">
          <p>
            <span className="font-semibold">Size:</span> {product.size}
          </p>

          <p>
            <span className="font-semibold">Quantity:</span> {product.quantity}
          </p>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;
