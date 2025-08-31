import Image from "next/image";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandItem,
} from "@/components/ui/command";
import { toAbsoluteUrl } from "@/lib/helpers";

export interface Product {
    id: number;
    image: string;
    title: string;
    description: string;
    brand: string;
    serial: string;
    price?: number;
}

const products: Product[] = [
    {
        id: 1,
        image: "56.jpg",
        title: "Memories, Moments",
        description: "Ring, 14K Yellow Gold, 5.4g, Diamond, CTW: 2",
        brand: "Famous brand",
        serial: "SKU: 234567984",
        price: 2699.0,
    },
    {
        id: 2,
        image: "48.png",
        title: "Eternal Spark",
        description: "Ring, 14K Yellow Gold, 5.4g, Diamond, CTW: 2",
        brand: "Famous brand",
        serial: "SKU: 234567985",
        price: 2699.0,
    },
    {
        id: 3,
        image: "41.png",
        title: "Infinity Cluster",
        description: "Ring, 14K Yellow Gold, 5.4g, Diamond, CTW: 2",
        brand: "Famous brand",
        serial: "SKU: 234567986",
        price: 2699.0,
    },
];

interface ProductsListProps {
    search: string;
    onSelect: (product: Product) => void;
}

const ProductsList = ({ search, onSelect }: ProductsListProps) => {
    const filtered = products.filter(
        (p) =>
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.brand.toLowerCase().includes(search.toLowerCase()) ||
            p.serial.toLowerCase().includes(search.toLowerCase())
    );

    if (filtered.length === 0) return null;

    return (
        <div className="shadow-sm rounded-xl absolute top-12 left-0 z-10 bg-white w-full cursor-pointer max-h-[300px] overflow-y-auto">
            <Command shouldFilter={false}>
                {filtered.length === 0 && (
                    <CommandEmpty>No products found.</CommandEmpty>
                )}
                <CommandGroup>
                    {filtered.map((product) => (
                        <CommandItem
                            key={product.id}
                            onSelect={() => onSelect(product)}
                            className="flex items-center justify-between p-4"
                        >
                            <div className="flex items-center gap-2">
                                <div className="bg-gray-50 rounded-lg flex items-center justify-center w-[50px] h-[50px]">
                                    <Image
                                        src={toAbsoluteUrl(`/media/products/${product.image}`)}
                                        width={50}
                                        height={50}
                                        alt={product.title}
                                        className=""
                                    />
                                </div>
                                <div className="flex flex-col ">
                                    <span className="text-gray-500 text-[13px]">{product.brand}</span>
                                    <h3 className="font-medium text-base">{product.title}</h3>
                                    <p className="text-gray-500 text-[13px]">{product.description}</p>
                                </div>
                            </div>
                            <div className="text-gray-500">{product.serial}</div>
                        </CommandItem>
                    ))}
                </CommandGroup>
            </Command>
        </div>
    );
};

export default ProductsList;
