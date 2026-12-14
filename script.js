var prefixes = ["", "Webkit", "Moz", "ms", "O"];

function setStyle(el, prop, value) {
  var name = prop.charAt(0).toUpperCase() + prop.slice(1);
  for (var i = 0; i < prefixes.length; i++) {
    var key = prefixes[i] === "" ? prop : prefixes[i] + name;
    el.style[key] = value;
  }
}

function setOpacity(el, value) {
  el.style.opacity = value;
  el.style.filter = "alpha(opacity=" + Math.round(value * 100) + ")";
}

function applyFilter(kind) {
  var targets = [document.getElementById("fxbox")];
  var transform = "none";
  var opacity = 1;

  switch (kind) {
    case "rotate":
      transform = "rotate(30deg)";
      break;
    case "flipH":
      transform = "scaleX(-1)";
      break;
    case "flipV":
      transform = "scaleY(-1)";
      break;
    case "zoom":
      transform = "scale(1.5)";
      break;
    case "alpha":
      opacity = 0.4;
      break;
  }

  for (var i = 0; i < targets.length; i++) {
    setStyle(targets[i], "transform", transform);
    setOpacity(targets[i], opacity);
  }
}

function resizePicture() {
  var size = document.forms["sizeForm"].elements["sizeList"].value;
  document.getElementById("pic2").style.width = size + "px";
}

var secondShown = false;

function toggleSecond() {
  var second = document.getElementById("second");
  secondShown = !secondShown;
  if (secondShown) {
    setOpacity(second, 1);
    setStyle(second, "filter", "blur(0px)");
    setStyle(second, "transform", "scale(1)");
    document.getElementById("shown").innerHTML = "рисунок 2";
  } else {
    setOpacity(second, 0);
    setStyle(second, "filter", "blur(14px)");
    setStyle(second, "transform", "scale(1.12)");
    document.getElementById("shown").innerHTML = "рисунок 1";
  }
}
