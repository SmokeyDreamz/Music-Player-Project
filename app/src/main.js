import "./style.css";
//import { setupCounter } from './counter.js'

function swap() {
  if (document.querySelector("body").classList.contains("light")) {
    document.querySelector("body").classList.remove("light");
    document.querySelector("body").classList.add("dark");
  } else {
    document.querySelector("body").classList.remove("dark");
    document.querySelector("body").classList.add("light");
  }
  const button = document.getElementById("swap");
  const light = document.getElementById("light");
  const dark = document.getElementById("dark");
  if (
    !!(light.compareDocumentPosition(dark) & Node.DOCUMENT_POSITION_FOLLOWING)
  ) {
    button.insertBefore(dark, light);
  } else {
    button.insertBefore(light, dark);
  }
}
document.querySelector("#swap").addEventListener("click", swap);

let song = document.querySelector("audio");
document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();
  let songFile = document.querySelector("#name").files[0];
  let songURL = URL.createObjectURL(songFile);
  console.log(songURL);
  song.src = songURL;
});
