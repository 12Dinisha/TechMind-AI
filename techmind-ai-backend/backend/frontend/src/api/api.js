const BASE_URL = "http://localhost:8000"; // or your deployed backend URL

export async function fetchDramas() {
  try {
    const res = await fetch(`${BASE_URL}/dramas`);
    if (!res.ok) throw new Error("Failed to fetch dramas");
    return res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
}
