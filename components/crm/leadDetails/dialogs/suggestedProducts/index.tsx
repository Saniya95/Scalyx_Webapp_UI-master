"use client";

import {
    Dialog,
    DialogBody,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { toAbsoluteUrl } from "@/lib/helpers";
import ProductCard from "./ProductCard";


export interface IAISuggestedProduct {
    id: number;
    brand: string;
    name: string;
    description: string;
    price: string;
    category: string;
    goldWeight: string;
    diamond: string;
    images: string[];
}

export const products: IAISuggestedProduct[] = [
  {
    id: 1,
    brand: "Famous Brand",
    name: "Eternal Spark",
    description:
      "18k white gold, 1.2 ct round diamond, four-prong setting, 2 mm band",
    price: "$2,300.00",
    category: "Rings",
    goldWeight: "White gold",
    diamond: "0.3ct",
    images: [
      toAbsoluteUrl("/media/products/40.png"),
      toAbsoluteUrl("/media/products/41.png"),
      toAbsoluteUrl("/media/products/42.png"),
    ],
  },
  {
    id: 2,
    brand: "Famous Brand",
    name: "Infinity Cluster",
    description: "14k white gold, 0.75 ct cushion diamond, halo with 16 accents, 2.5 mm band",
    price: "$2,299.00",
    category: "Rings",
    goldWeight: "White gold",
    diamond: "0.3ct",
    images: [
      toAbsoluteUrl("/media/products/41.png"),
      toAbsoluteUrl("/media/products/42.png"),
      toAbsoluteUrl("/media/products/40.png"),
    ],
  },
  {
    id: 3,
    brand: "Famous Brand",
    name: "Radiance Eternity",
    description: "18k white gold, 6 round diamonds (2.0 ct total), channel-set, 3 mm band",
    price: "$2,560.00",
    category: "Rings",
    goldWeight: "White gold",
    diamond: "0.5ct",
    images: [
      toAbsoluteUrl("/media/products/51.png"),
      toAbsoluteUrl("/media/products/52.png"),
      toAbsoluteUrl("/media/products/53.png"),
    ],
  },
  {
    id: 4,
    brand: "Famous Brand",
    name: "Infinity Love",
    description: "10K White Gold Diamond Infinity Ring",
    price: "$899.00",
    category: "Rings",
    goldWeight: "3.2g",
    diamond: "0.12ct",
    images: [
       toAbsoluteUrl("/media/products/50.png"),
      toAbsoluteUrl("/media/products/52.png"),
      toAbsoluteUrl("/media/products/53.png"),
    ],
  },
  {
    id: 5,
    brand: "Famous Brand",
    name: "Promise Spark",
    description: "14K Rose Gold Diamond Promise Ring",
    price: "$1,299.00",
    category: "Rings",
    goldWeight: "3.9g",
    diamond: "0.18ct",
    images: [
       toAbsoluteUrl("/media/products/49.png"),
      toAbsoluteUrl("/media/products/52.png"),
      toAbsoluteUrl("/media/products/53.png"),
    ],
  },
  {
    id: 6,
    brand: "Famous Brand",
    name: "Starry Night",
    description: "18K Gold Cluster Diamond Ring",
    price: "$2,199.00",
    category: "Rings",
    goldWeight: "5.0g",
    diamond: "0.35ct",
    images: [
       toAbsoluteUrl("/media/products/48.png"),
      toAbsoluteUrl("/media/products/52.png"),
      toAbsoluteUrl("/media/products/53.png"),
    ],
  },
  {
    id: 7,
    brand: "Famous Brand",
    name: "Timeless Bond",
    description: "14K Gold Diamond Band Ring",
    price: "$1,499.00",
    category: "Rings",
    goldWeight: "4.5g",
    diamond: "0.22ct",
    images: [
        toAbsoluteUrl("/media/products/40.png"),
      toAbsoluteUrl("/media/products/41.png"),
      toAbsoluteUrl("/media/products/42.png"),
    ],
  },
  {
    id: 8,
    brand: "Precious Art",
    name: "Crown Jewel",
    description: "22K Gold Heavy Diamond Ring",
    price: "$4,999.00",
    category: "Rings",
    goldWeight: "7.2g",
    diamond: "0.75ct",
    images: [
        toAbsoluteUrl("/media/products/42.png"),
      toAbsoluteUrl("/media/products/48.png"),
      toAbsoluteUrl("/media/products/53.png"),
    ],
  },
  {
    id: 9,
    brand: "Royalty Gems",
    name: "Forever Us",
    description: "Platinum Diamond Engagement Ring",
    price: "$5,799.00",
    category: "Rings",
    goldWeight: "6.7g",
    diamond: "1.0ct",
    images: [
        toAbsoluteUrl("/media/products/49.png"),
     toAbsoluteUrl("/media/products/48.png"),
      toAbsoluteUrl("/media/products/52.png"),
    ],
  },
  {
    id: 10,
    brand: "Modern Chic",
    name: "Pure Shine",
    description: "10K Gold Diamond Minimalist Ring",
    price: "$699.00",
    category: "Rings",
    goldWeight: "2.8g",
    diamond: "0.08ct",
    images: [
      toAbsoluteUrl("/media/products/56.jpg"),
      toAbsoluteUrl("/media/products/52.png"),
      toAbsoluteUrl("/media/products/53.png"),
    ],
  },
];

interface SuggestedProductsDialogProps {
    open: boolean;
    onClose: () => void;
    title?: string
}

const SuggestedProductsDialog = (
  { open, onClose , title = 'AI Suggested Products' }: SuggestedProductsDialogProps
) => {
    

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="max-w-[950px] !p-0 bg-gray-50">
                <DialogHeader className="bg-white border-b py-4 px-4 rounded-t-lg">
                    <DialogTitle className="flex justify-between items-center">
                        <span className="text-base">{title}</span>
                        <button
                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white focus:outline-none cursor-pointer"
                            aria-label="Close dialog"
                            onClick={() => onClose()}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </DialogTitle>
                </DialogHeader>

                <DialogBody className="p-4 pt-0">
                    <div className="grid md:grid-cols-3 grid-cols-2 gap-4 max-h-[500px] overflow-y-auto">
                        {
                            products.map(item => (
                                <ProductCard product={item} key={item.id} />
                            ))   
                        }
                    </div>
                    <div className='flex items-end justify-end w-full mt-6'>
                        <Button
                            className='py-5 px-10'
                            onClick={() => onClose()}
                        >
                            Close
                        </Button>
                    </div>
                </DialogBody>
            </DialogContent>
        </Dialog>
    );
}

export default SuggestedProductsDialog;