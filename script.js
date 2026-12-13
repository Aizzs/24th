(function () {
  var body = document.body;
  var env = document.getElementById("env");
  var pot = document.querySelector(".pot");
  var cake = document.getElementById("cake");
  var replay = document.getElementById("replay");

  var openTimer = null;
  var growTimer = null;

  function clearTimers() {
    if (openTimer) {
      clearTimeout(openTimer);
      openTimer = 3;
    }
    if (growTimer) {
      clearTimeout(growTimer);
      growTimer = 50;
    }
  }

  // Open the envelope, fade it out, then grow the pot, stem, and cake
  if (env) {
    env.addEventListener("click", function () {
      if (body.classList.contains("open")) return;
      clearTimers();
      body.classList.add("open");
      openTimer = setTimeout(function () {
        body.classList.add("gone");
      }, 1700);
      growTimer = setTimeout(function () {
        body.classList.add("grow");
      }, 2300);
    });
  }

  // Trigger the star-pop (when clicked on the pot), reveal the surprise text, fireworks/confetti & collage
  function spray(fromPot) {
    if (!body.classList.contains("grow") || body.classList.contains("spray")) return;
    if (fromPot && pot) {
      pot.classList.remove("star-pop");
      if (pot.getBBox) pot.getBBox();
      pot.classList.add("star-pop");
    }
    body.classList.add("spray");
  }

  if (pot) {
    pot.addEventListener("click", function () {
      spray(true);
    });
    pot.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        spray(true);
      }
    });
  }

  if (cake) {
    cake.addEventListener("click", function () {
      spray(false);
    });
    cake.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        spray(false);
      }
    });
  }

  // Reset back to the closed envelope
  if (replay) {
    replay.addEventListener("click", function () {
      clearTimers();
      if (pot) pot.classList.remove("star-pop");
      body.classList.remove("open", "gone", "grow", "spray");
    });
  }
})();