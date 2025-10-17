// Select container and button
const container = document.querySelector(".container");
const newGridBtn = document.getElementById("newGrid");

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
}

// Function to create the grid
function createGrids(size) {
  container.innerHTML = ""; // Clear previous grid
  const containerSize = 800; // container width in px
  const squareSize = containerSize / size; // size of each square

  for (let i = 0; i < size * size; i++) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("square");

    // Set size
    newDiv.style.width = `${squareSize}px`;
    newDiv.style.height = `${squareSize}px`;

    // Add hover effect
    newDiv.addEventListener("mouseenter", function () {
      newDiv.style.backgroundColor = randomColor();
    });

    container.appendChild(newDiv);
  }
}

// Initial grid
createGrids(16);

// New Grid button functionality
newGridBtn.addEventListener("click", function () {
  let input = prompt("Enter new grid size (1-100):");
  let newSize = Number(input);

  if (!newSize || newSize < 1) {
    newSize = 16; // default
  } else if (newSize > 100) {
    newSize = 100; // max limit
  }

  createGrids(newSize);
});
