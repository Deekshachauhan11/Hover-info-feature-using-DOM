function hoverInfo() {
  let btn = document.querySelector("button");
  let box = document.querySelector(".box");
  let icon = document.querySelector(".icon");

  btn.addEventListener("mouseover", function () {
    box.style.display = "flex";
  });

  icon.addEventListener("click", function () {
    box.style.display = "none";
  });
}

hoverInfo();
