import { getAllProducts, getCategories } from "@/lib/notion";
import ProductCard, { ProductType } from "@/components/ProductCard";
import Link from "next/link";

export const revalidate = 60;

export default async function ShopPage(props: { searchParams: Promise<{ category?: string }> }) {
  const searchParams = await props.searchParams;
  let allProducts: ProductType[] = [];
  let categories: any[] = [];
  try {
    allProducts = await getAllProducts() || [];
    categories = await getCategories() || [];
  } catch (e) {
    console.error("Notion fetch failed:", e);
  }
  
  // Filter products if category is in URL
  const activeCategory = searchParams.category;
  const displayedProducts = activeCategory 
    ? allProducts.filter((p) => p.category?.name?.toLowerCase() === activeCategory.toLowerCase() || p.slug?.current === activeCategory)
    : allProducts;

  return (
    <div className="bg-brown-50 min-h-screen pb-24">
      {/* Shop Header */}
      <div className="bg-brown-900 text-cream-light py-20 text-center px-4 border-b-4 border-gold text-shadow-md">
        <h1 className="text-5xl font-serif text-gold-light mb-4 drop-shadow-md">Our Chocolates</h1>
        <p className="text-lg text-brown-200 max-w-2xl mx-auto font-light">
          Explore our complete collection of artisanal chocolates, curated for the ultimate tasting experience.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-sm shadow-sm border border-brown-100 sticky top-28">
            <h3 className="font-serif text-xl border-b border-brown-100 pb-4 mb-4 text-brown-900">Categories</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/shop" 
                  className={`block transition-colors duration-300 ${!activeCategory ? 'text-gold font-semibold' : 'text-brown-600 hover:text-gold'}`}
                >
                  All Chocolates
                </Link>
              </li>
              {categories?.map((cat) => (
                <li key={cat._id}>
                  <Link 
                    href={`/shop?category=${cat.name?.toLowerCase()}`}
                    className={`block transition-colors duration-300 ${activeCategory === cat.name?.toLowerCase() ? 'text-gold font-semibold' : 'text-brown-600 hover:text-gold'}`}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-grow">
          <div className="mb-6 flex justify-between items-center text-brown-600 text-sm">
            <p>Showing <span className="font-semibold text-brown-900">{displayedProducts.length}</span> result(s)</p>
          </div>
          
          {displayedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 text-center border-dashed border border-brown-200 rounded-sm">
              <h3 className="font-serif text-2xl text-brown-800 mb-2">No products found</h3>
              <p className="text-brown-500">We couldn't find any chocolates in this category.</p>
              <Link href="/shop" className="inline-block mt-6 text-gold underline hover:text-brown-900 font-medium tracking-wide">View all products</Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
