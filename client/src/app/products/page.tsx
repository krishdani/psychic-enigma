"use client";

import { useCreateProductMutation, useGetProductsQuery } from "@/state/api";
import { PlusCircleIcon, SearchIcon } from "lucide-react";
import { useState } from "react";
import Header from "../(components)/Header";
import Rating from "../(components)/Rating";
import CreateProductModal from "./CreateProductModal";
import Image from "next/image";

type ProductFormData = {
  name: string;
  price: number;
  stockQuantity: number;
  rating: number;
};

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data: products,
    isError,
    isLoading,
  } = useGetProductsQuery(searchTerm);

  const [createProduct, { error: createError }] = useCreateProductMutation();
  const handleCreateProduct = async (productData: ProductFormData) => {
    try {
      await createProduct(productData).unwrap();
      setIsModalOpen(false);
    } catch (err: any) {
      console.error("Create product failed:", err);
      alert(err?.data?.message || "Failed to create product. Check server is running on port 8003.");
    }
  };

  if (isLoading) return <div className="py-4">Loading...</div>;
  if (isError || !products) {
    return (
      <div className="text-center text-red-500 py-4">
        Failed to fetch products
      </div>
    );
  }

  return (
    <div className="mx-auto pb-5 w-full">
      {/* Search Bar  */}
      <div className="mb-6">
        <div className="flex items-center border border-gray-300 rounded-lg bg-white">
          <SearchIcon className="w-5 h-5 text-gray-500 m-3" />
          <input
            className="w-full py-2.5 pr-4 rounded-lg text-black bg-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Search Products"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      {/* Header Bar */}
      <div className="flex justify-between items-center mb-6">
        <Header name="Products" />
        <button
          className="flex items-center bg-black hover:bg-gray-800 text-white font-semibold py-2.5 px-5 rounded-lg"
          onClick={() => setIsModalOpen(true)}
        >
          <PlusCircleIcon className="w-5 h-5 mr-2" /> Create Product
        </button>
      </div>
      {/* Body Products List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-between">
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          products?.map((product) => (
            <div
              key={product.productId}
              className="border border-gray-200 rounded-xl p-5 max-w-full w-full mx-auto bg-white hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col items-center">
              <Image
                    src={`https://s3-inventory-management-bucket.s3.ap-northeast-2.amazonaws.com/product${
                      Math.floor(Math.random() * 3) + 1
                    }.png`}
                    alt={product.name}
                    width={150}
                    height={150}
                    className="mb-3 rounded-2xl w-36 h-36"
                  />
                <h3 className="text-lg text-black font-semibold">
                  {product.name}
                </h3>
                <p className="text-black font-medium">₹{product.price.toFixed(2)}</p>
                <div className="text-sm text-gray-600 mt-1">
                  Stock: {product.stockQuantity}
                </div>
                {product.rating && (
                  <div className="flex items-center mt-2">
                    <Rating rating={product.rating} />
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      <CreateProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateProduct}
      />
    </div>
  );
};

export default Products;
