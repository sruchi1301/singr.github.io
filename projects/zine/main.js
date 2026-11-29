
    const songs = document.querySelectorAll(".song");
    const statusText = document.getElementById("status");

    songs.forEach((song) => {
      song.addEventListener("click", () => {
        songs.forEach((s) => s.classList.remove("active"));

        song.classList.add("active");
        const title = song.querySelector("h2").textContent;
        statusText.textContent = "now playing: " + title.toLowerCase();
      });
    });
