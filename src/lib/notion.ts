import { Client } from "@notionhq/client";

// Initialize Notion Client
export const notion = new Client({
  auth: process.env.NOTION_SECRET,
});

const PRODUCTS_DB = process.env.NOTION_PRODUCTS_DB!;
const CATEGORIES_DB = process.env.NOTION_CATEGORIES_DB!;
const TESTIMONIALS_DB = process.env.NOTION_TESTIMONIALS_DB!;

// Helper to extract text from rich text array
const getText = (richTextArr: any[]) => {
  if (!richTextArr || !Array.isArray(richTextArr) || richTextArr.length === 0) return "";
  return richTextArr.map((t) => t.plain_text).join("");
};

// Map Notion DB Product to our UI ProductType
export const mapNotionProduct = (page: any) => {
  const props = page.properties;
  
  return {
    _id: page.id,
    name: props.Name?.title?.[0]?.plain_text || "Unnamed Product",
    slug: { 
      current: getText(props.Slug?.rich_text) || page.id 
    },
    price: props.Price?.number || 0,
    shortDescription: getText(props['Short Description']?.rich_text),
    fullDescription: getText(props['Full Description']?.rich_text), // Note: using raw text instead of PortableText
    image: props.Image?.files?.[0]?.file?.url || props.Image?.files?.[0]?.external?.url || null,
    category: {
      name: props.Category?.select?.name || "Uncategorized"
    },
    featured: props.Featured?.checkbox || false,
    inStock: props['In Stock']?.checkbox !== false, // Default to true if missing
  };
};

export const mapNotionCategory = (page: any) => {
  const props = page.properties;
  return {
    _id: page.id,
    name: props.Name?.title?.[0]?.plain_text || "Unnamed",
    slug: {
      current: getText(props.Slug?.rich_text) || page.id
    },
    image: props.Image?.files?.[0]?.file?.url || props.Image?.files?.[0]?.external?.url || null,
  };
};

export const mapNotionTestimonial = (page: any) => {
  const props = page.properties;
  const ratingStr = props.Rating?.select?.name || "⭐️⭐️⭐️⭐️⭐️";
  // crude way to get a number 1-5 from emoji string length if they used stars
  const rating = (ratingStr.match(/⭐/g) || []).length || 5;

  return {
    _id: page.id,
    customerName: props['Customer Name']?.title?.[0]?.plain_text || "Happy Customer",
    review: getText(props.Review?.rich_text),
    rating: Math.min(5, Math.max(1, rating)),
  };
};

// Data Fetchers
export async function getAllProducts() {
  if (!PRODUCTS_DB) return [];
  try {
    const response = await notion.databases.query({
      database_id: PRODUCTS_DB,
    });
    return response.results.map(mapNotionProduct);
  } catch (error) {
    console.error("Failed to fetch Notion Products:", error);
    return [];
  }
}

export async function getFeaturedProducts() {
  if (!PRODUCTS_DB) return [];
  try {
    const response = await notion.databases.query({
      database_id: PRODUCTS_DB,
      filter: {
        property: "Featured",
        checkbox: {
          equals: true
        }
      },
      page_size: 4
    });
    return response.results.map(mapNotionProduct);
  } catch (error) {
    console.error("Failed to fetch Featured Notion Products:", error);
    return [];
  }
}

export async function getProductBySlug(slug: string) {
  if (!PRODUCTS_DB) return null;
  try {
    const response = await notion.databases.query({
      database_id: PRODUCTS_DB,
      filter: {
        property: "Slug",
        rich_text: {
          equals: slug
        }
      },
      page_size: 1
    });
    
    if (response.results.length === 0) return null;
    return mapNotionProduct(response.results[0]);
  } catch (error) {
    console.error("Failed to fetch Notion Product by Slug:", error);
    return null;
  }
}

export async function getCategories() {
  if (!CATEGORIES_DB) return [];
  try {
    const response = await notion.databases.query({
      database_id: CATEGORIES_DB,
    });
    return response.results.map(mapNotionCategory);
  } catch (error) {
    console.error("Failed to fetch Notion Categories:", error);
    return [];
  }
}

export async function getTestimonials() {
  if (!TESTIMONIALS_DB) return [];
  try {
    const response = await notion.databases.query({
      database_id: TESTIMONIALS_DB,
      page_size: 3
    });
    return response.results.map(mapNotionTestimonial);
  } catch (error) {
    console.error("Failed to fetch Notion Testimonials:", error);
    return [];
  }
}
