// Select the three planet groups
let secondsShape = document.querySelector(".seconds-shape");
let minutesShape = document.querySelector(".minutes-shape");
let hoursShape = document.querySelector(".hours-shape");

function updateClock() {
  let date = new Date();
  let seconds = date.getSeconds();
  let minutes = date.getMinutes();
  let hours = date.getHours();

  // Convert current time into degrees (0 to 360)
  let secondsDeg = (seconds / 60) * 360;
  let minutesDeg = ((minutes + seconds / 60) / 60) * 360;
  let hoursDeg = ((hours + minutes / 60) / 24) * 360;

  // Rotate each planet around the center sun
  secondsShape.style.transform = "rotate(" + secondsDeg + "deg)";
  minutesShape.style.transform = "rotate(" + minutesDeg + "deg)";
  hoursShape.style.transform = "rotate(" + hoursDeg + "deg)";

  console.log("Seconds:", seconds);
  console.log("Minutes:", minutes);
  console.log("Hours:", hours);
}

updateClock();
setInterval(updateClock, 1000);
