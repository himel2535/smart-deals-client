import React, { use } from "react";
import LatestProductsCard from "../LatestProductsCard/LatestProductsCard";

const LatestProducts = ({ latestProductsPromise }) => {
  const products = use(latestProductsPromise);
  // console.log(products);
  return (
    <div>
      <h1 className="text-center mb=5">Recent Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 mb-10 lg:grid-cols-3 gap-6 mx-10 ">
        {products.map((product) => (
          <LatestProductsCard
            key={product._id}
            product={product}
          ></LatestProductsCard>
        ))}
      </div>
    </div>
  );
};

export default LatestProducts;
