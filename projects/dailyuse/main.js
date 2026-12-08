var pad = document.getElementById("pad");
    var counts = document.getElementById("counts");
    var saveStatus = document.getElementById("save-status");
    var clearBtn = document.getElementById("clear-btn");

    var storageKey = "brain_dump_notes";

    function saveNotes() {
      localStorage.setItem(storageKey, pad.value);
      saveStatus.textContent = "Saved";
      updateCounts();
    }

    var savedText = localStorage.getItem(storageKey);
    if (savedText !== null) {
      pad.value = savedText;
    }


    pad.addEventListener("input", function () {
      saveStatus.textContent = "Saving...";
      saveNotes();
    });


    clearBtn.addEventListener("click", function () {
      if (pad.value === "") return;
      pad.value = "";
      localStorage.removeItem(storageKey);
      saveStatus.textContent = "Cleared";
      updateCounts();
      pad.focus();
    });
