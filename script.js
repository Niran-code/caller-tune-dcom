const CLIENT_ID = "381467f4"; // your Jamendo client ID
const musicList = document.getElementById("music-list");
let currentAudio = null;

async function fetchTracks() {
  musicList.innerHTML = "<p class='loading'>Fetching live tracks...</p>";

  const apiUrl = `https://api.jamendo.com/v3.0/tracks/?client_id=${CLIENT_ID}&format=json&limit=150`;

  try {
    const res = await fetch(apiUrl);
    const data = await res.json();
    const tracks = data.results || [];

    if (tracks.length === 0) {
      musicList.innerHTML = "<p class='loading'>No tracks found.</p>";
      return;
    }

    musicList.innerHTML = "";

    tracks.forEach((t, index) => {
      const div = document.createElement("div");
      div.className = "track";

      div.innerHTML = `
        <p class="track-title">${index + 1}. ${t.name}</p>
        <p class="track-artist">${t.artist_name}</p>
        <button class="play-btn">▶️ Play</button>
      `;

      const playBtn = div.querySelector(".play-btn");

      playBtn.addEventListener("click", () => togglePlay(t.audio, playBtn));

      musicList.appendChild(div);
    });
  } catch (err) {
    console.error("Error:", err);
    musicList.innerHTML = "<p class='loading'>Error loading tracks.</p>";
  }
}

function togglePlay(url, button) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
    button.textContent = "▶️ Play";
    return;
  }

  currentAudio = new Audio(url);
  currentAudio.play();
  button.textContent = "⏸ Pause";

  currentAudio.addEventListener("ended", () => {
    button.textContent = "▶️ Play";
    currentAudio = null;
  });
}

fetchTracks();
