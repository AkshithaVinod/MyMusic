export async function searchSongs(q = "eminem") {
  const res = await fetch(`https://deezerdevs-deezer.p.rapidapi.com/search?q=${encodeURIComponent(q)}`, {
    method: "GET",
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
      "x-rapidapi-host": "deezerdevs-deezer.p.rapidapi.com"
    },
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json(); // data: [...]
}
