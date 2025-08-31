import React, { useState } from "react";
import ProductImageSlider from "./ProductImageSlider";
import { Card, CardContent } from "@/components/ui/card";
import { IAISuggestedProduct } from ".";
import { Heart } from "lucide-react";

const ProductCard = ({ product }: { product: IAISuggestedProduct }) => {
    const [liked, setLiked] = useState(false);

    return (
        <Card className="p-0 bg-white rounded-xl relative">
            <button
                onClick={() => setLiked(!liked)}
                className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center border rounded-full bg-white hover:scale-110 transition z-50 cursor-pointer"
                aria-label="Add to favorites"
            >
                <Heart
                    size={18}
                    className={liked ? "fill-red-500 text-red-500" : "text-gray-400"}
                />
            </button>

            <CardContent className="p-3">
                <ProductImageSlider images={product.images} />

                <div className="space-y-1 mt-2">
                    <p className="text-xs text-gray-500">{product.brand}</p>
                    <h2 className="text-lg font-semibold text-black">{product.name}</h2>
                    <p className="text-xs text-gray-600">{product.description}</p>

                    <div className="flex items-center justify-between mt-3">
                        <p className="text-lg font-semibold text-gray-900">{product.price}</p>
                        <span className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full">
                            {product.category}
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 mt-3">
                        <span>Gold Weight: {product.goldWeight}</span>
                        <span>Diamond {product.diamond}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default ProductCard;
