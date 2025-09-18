const keys = [
  "1","2","3","4","5","6","7","8","9","0",
  "Q","W","E","R","T","Y","U","I","O","P",
  "A","S","D","F","G","H","J","K","L",
  "Z","X","C","V","B","N","M",
  "Space","Backspace"
];

const keyboard = document.getElementById("keyboard");
const input = document.getElementById("textInput");

// Create keys dynamically
keys.forEach(key => {
  const button = document.createElement("button");
  button.textContent = key;
  button.classList.add("key");

  if (key === "Space" || key === "Backspace") {
    button.classList.add("wide");
  }

  button.addEventListener("click", () => {
    if (key === "Backspace") {
      input.value = input.value.slice(0, -1);
    } else if (key === "Space") {
      input.value += " ";
    } else {
      input.value += key;
    }
  });

  keyboard.appendChild(button);
});
