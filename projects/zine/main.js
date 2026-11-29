const songs = document.querySelectorAll(".song");
const statusText = document.getElementById("status");

songs.forEach((song) => {
  song.onclick = () => {
    const title = song.querySelector("h2").textContent;
    statusText.textContent = "now playing: " + title;
  };
});

