import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export interface ProductType {
  _id: string;
  name: string;
  slug: { current: string };
  price: number;
  image: string | null;
  category?: { name: string };
}

export default function ProductCard({ product }: { product: ProductType }) {
  const imageUrl = product.image;

  return (
    <div className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-brown-100 flex flex-col h-full">
      <Link href={`/shop/${product.slug.current}`} className="relative block h-72 overflow-hidden bg-brown-50">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brown-300 font-serif">
            No Image
          </div>
        )}
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        {product.category && (
          <span className="text-xs font-semibold text-gold-dark uppercase tracking-wider mb-2">
            {product.category.name}
          </span>
        )}
        <Link href={`/shop/${product.slug.current}`} className="block mb-4 group-hover:text-gold transition-colors duration-300">
          <h3 className="font-serif text-xl text-brown-900 line-clamp-2">{product.name}</h3>
        </Link>
        <div className="mt-auto flex items-center justify-between pt-2 border-t border-brown-50">
          <span className="font-serif font-medium text-lg text-brown-800">${product.price.toFixed(2)}</span>
          <button
            className="text-brown hover:text-white border border-brown hover:bg-brown px-4 py-2 transition-all duration-300 flex items-center gap-2 uppercase tracking-wide text-xs"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="w-4 h-4" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
