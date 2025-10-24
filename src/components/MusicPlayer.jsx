import React, { useEffect, useState } from "react";
import { searchSongs } from "../services/api";
import styles from "./MusicPlayer.module.css";

function MusicPlayer() {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("top hits"); // default query
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadDefaultSongs() {
      try {
        const data = await searchSongs(query);
        setSongs(data.data || []);
      } catch (err) {
        setError("Failed to load songs");
      } finally {
        setLoading(false);
      }
    }
    loadDefaultSongs();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await searchSongs(query);
      setSongs(data.data || []);
    } catch (err) {
      setError("Failed to fetch songs");
    } finally {
      setLoading(false);
    }
  };

  const playSong = (song) => setCurrentSong(song);

  return (
    <div className={styles.container}>
      <h2>🎵 Music Player</h2>

   <form onSubmit={handleSearch} className={styles.formWrapper}>
    <div className={styles.searchContainer}>
  <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search for an artist..."
    className={styles.inputField}
  />

  </div>
  <button type="submit" className={styles.searchButton}>
    🔍 Search
  </button>
</form>


      {loading && <p>Loading songs...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {songs.map((song) => (
          <li key={song.id}>
            <span>
              <strong>{song.title}</strong> — {song.artist.name}
            </span>
            <button onClick={() => playSong(song)}>▶️ Play</button>
          </li>
        ))}
      </ul>

      {currentSong && (
        <div>
          <h3>Now Playing: {currentSong.title}</h3>
          <audio controls autoPlay src={currentSong.preview}></audio>
        </div>
      )}
    </div>
  );
}

export default MusicPlayer;
