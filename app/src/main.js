import "./style.css";
//import { setupCounter } from './counter.js'

function swap() {
  if (document.querySelector("body").classList.contains("light")) {
    document.querySelector("body").classList.add("dark");
    document.querySelector("body").classList.remove("light");
  } else {
    document.querySelector("body").classList.add("light");
    document.querySelector("body").classList.remove("dark");
  }
}
document.querySelector("button").addEventListener("click", swap);
