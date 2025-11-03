import React from "react";
import { Link } from "react-router";

const LatestProductsCard = ({ product }) => {
//   console.log(product);
  const { _id, title, image, condition, price_min, price_max } = product;
  return (
    <div className="card bg-base-100 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 overflow-hidden">
      {/* Product Image */}
      <figure className="relative h-56">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </figure>

      {/* Card Body */}
      <div className="card-body p-5">
        <h2 className="card-title text-lg font-semibold flex flex-wrap items-center gap-2">
          {title}
          {condition && (
            <span className="text-sm font-medium text-gray-500">
              – [{condition}]
            </span>
          )}
        </h2>

        <p className="text-gray-600 text-sm mt-1">
          Price:{" "}
          <span className="font-semibold text-primary">
            ৳{price_min.toLocaleString()} – ৳{price_max.toLocaleString()}
          </span>
        </p>

        <div className="card-actions justify-end mt-4">
          <Link
            to={`/productDetails/${_id}`}
            className="btn btn-primary btn-sm px-5 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] border-none text-white hover:opacity-90"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LatestProductsCard;
