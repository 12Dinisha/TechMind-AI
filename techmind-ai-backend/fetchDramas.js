export async function fetchDramas() {
  const res = await fetch("http://localhost:8000/dramas"); // or Vercel backend URL
  return res.json();
}
