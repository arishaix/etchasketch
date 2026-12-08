const container = document.getElementById("container");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  const input = prompt(
    "Enter the number of squares per side for the new grid. Enter from 1 to 100",
  );
  if (input == null) {
    return;
  }
  const size = Number(input);
  if (size > 0 && size <= 100) {
    console.log(size);
    container.innerHTML = "";
    createGrid(size);
  } else {
    alert("Enter number from 1 to 100");
  }
});

const createGrid = (size) => {
  const boxSize = 400 / size;
  console.log("size per box:", boxSize);
  const totalBoxes = size * size;
  console.log(totalBoxes, "this is the dimension");
  for (let i = 1; i <= totalBoxes; i++) {
    createBox(boxSize);
  }
};

const generateColor = () => {
  const colorValue = () => Math.floor(Math.random() * 256);
  return `rgb(${colorValue()}, ${colorValue()} , ${colorValue()})`;
};

const createBox = (boxSize) => {
  const div = document.createElement("div");
  div.className = "box";
  container.appendChild(div);
  div.addEventListener("mouseenter", () => {
    div.style.backgroundColor = generateColor();
  });
  div.style.height = `${boxSize}px`;
  div.style.width = `${boxSize}px`;
};

createGrid(16);
