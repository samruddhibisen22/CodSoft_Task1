const tagline = document.getElementById("tagline");
const text = "Creative Developer | Designer | Problem Solver";
let i = 0;

function typeEffect() {
  if (i < text.length) {
    tagline.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 80);
  }
}

window.onload = typeEffect;
