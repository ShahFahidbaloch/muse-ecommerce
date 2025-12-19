// src/app/lib/api.js (IMPROVED VERSION)
const STRAPI_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:1337";

export const getStrapiMedia = (url) => {
  if (url == null) return null;
  if (url.startsWith("http") || url.startsWith("//")) return url;
  return `${STRAPI_URL}${url}`;
};

export async function fetchAPI(path, options = {}) {
  const requestUrl = `${STRAPI_URL}/api${path}`;
  
  try {
    const response = await fetch(requestUrl, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
      ...options
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }

    const json = await response.json();
    return json;
  } catch (error) {
    console.error("❌ Fetch Error:", error.message);
    return null;
  }
}
