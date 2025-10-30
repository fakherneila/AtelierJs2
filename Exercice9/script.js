const IMAGES = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
let flippedCards = [];
let matchedPairs = 0;
let coups = 0;

// 8 images EN BASE64 (animaux) → tu peux les changer
const IMAGE_DATA = {
  1: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTExIWFRUXFx8fGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcBBwcHBwoKCgoNDQ0NDg0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NP/AABEIAA0AFAMBIgACEQEDEQH/xAAYAAEBAQEBAAAAAAAAAAAAAAAAAQIDB//EABUBAQEAAAAAAAAAAAAAAAAAAAME/9oADAMBAAIRAxEAPwD3dQAAAD//2Q==",
  2: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTExIWFRUXFx8fGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcBBwcHBwoKCgoNDQ0NDg0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NP/AABEIAA0AFAMBIgACEQEDEQH/xAAYAAEBAQEBAAAAAAAAAAAAAAAAAQIDB//EABUBAQEAAAAAAAAAAAAAAAAAAAME/9oADAMBAAIRAxEAPwD3dQAAAD//2Q==",
  3: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTExIWFRUXFx8fGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcBBwcHBwoKCgoNDQ0NDg0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NP/AABEIAA0AFAMBIgACEQEDEQH/xAAYAAEBAQEBAAAAAAAAAAAAAAAAAQIDB//EABUBAQEAAAAAAAAAAAAAAAAAAAME/9oADAMBAAIRAxEAPwD3dQAAAD//2Q==",
  4: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTExIWFRUXFx8fGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcBBwcHBwoKCgoNDQ0NDg0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NP/AABEIAA0AFAMBIgACEQEDEQH/xAAYAAEBAQEBAAAAAAAAAAAAAAAAAQIDB//EABUBAQEAAAAAAAAAAAAAAAAAAAME/9oADAMBAAIRAxEAPwD3dQAAAD//2Q==",
  5: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTExIWFRUXFx8fGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcBBwcHBwoKCgoNDQ0NDg0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NP/AABEIAA0AFAMBIgACEQEDEQH/xAAYAAEBAQEBAAAAAAAAAAAAAAAAAQIDB//EABUBAQEAAAAAAAAAAAAAAAAAAAME/9oADAMBAAIRAxEAPwD3dQAAAD//2Q==",
  6: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTExIWFRUXFx8fGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcBBwcHBwoKCgoNDQ0NDg0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NP/AABEIAA0AFAMBIgACEQEDEQH/xAAYAAEBAQEBAAAAAAAAAAAAAAAAAQIDB//EABUBAQEAAAAAAAAAAAAAAAAAAAME/9oADAMBAAIRAxEAPwD3dQAAAD//2Q==",
  7: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTExIWFRUXFx8fGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcBBwcHBwoKCgoNDQ0NDg0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NP/AABEIAA0AFAMBIgACEQEDEQH/xAAYAAEBAQEBAAAAAAAAAAAAAAAAAQIDB//EABUBAQEAAAAAAAAAAAAAAAAAAAME/9oADAMBAAIRAxEAPwD3dQAAAD//2Q==",
  8: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTExIWFRUXFx8fGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcXGBcBBwcHBwoKCgoNDQ0NDg0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NP/AABEIAA0AFAMBIgACEQEDEQH/xAAYAAEBAQEBAAAAAAAAAAAAAAAAAQIDB//EABUBAQEAAAAAAAAAAAAAAAAAAAME/9oADAMBAAIRAxEAPwD3dQAAAD//2Q=="
};

const BACK_CARD = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzI5ODBiOSIgcng9IjEwIi8+PHRleHQgeD0iNTAlIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjQwIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+PyI8L3RleHQ+PC9zdmc+";

function initjeu() {
  const game = document.getElementById("game");
  game.innerHTML = "";
  flippedCards = [];
  matchedPairs = 0;
  coups = 0;
  document.getElementById("coups").textContent = coups;

  const shuffled = IMAGES.sort(() => Math.random() - 0.5);

  for (let i = 0; i < 16; i++) {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.value = shuffled[i];

    // DOS
    const back = document.createElement("div");
    back.className = "card-face back";
    const imgBack = document.createElement("img");
    imgBack.src = "images/back.png";
    back.appendChild(imgBack);

    // FACE AVANT
    const front = document.createElement("div");
    front.className = "card-face front";
    const imgFront = document.createElement("img");
    
    // URL EXACTE
    imgFront.src = `images/${shuffled[i]}.jpeg`;
    
    // SI L'IMAGE NE CHARGE PAS → ON LE SAIT
    imgFront.onerror = function() {
      console.error("IMAGE MANQUANTE :", this.src);
      this.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2VkMzQzNCIgcng9IjEwIi8+PHRleHQgeD0iNTAlIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjIwIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+WE1pc3Npbmc8L3RleHQ+PC9zdmc+";
    };

    front.appendChild(imgFront);
    card.appendChild(back);
    card.appendChild(front);
    card.onclick = () => clic(i);
    game.appendChild(card);
  }
}

function clic(n) {
  const card = document.querySelectorAll(".card")[n];
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;
  if (flippedCards.length >= 2) return;

  card.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 1) {
    coups++;
    document.getElementById("coups").textContent = coups;
    return;
  }

  const [c1, c2] = flippedCards;

  if (c1.dataset.value === c2.dataset.value) {
    setTimeout(() => {
      c1.classList.add("matched");
      c2.classList.add("matched");
      c1.onclick = c2.onclick = null;
      matchedPairs++;
      if (matchedPairs === 8) {
        setTimeout(() => alert(`Bravo ! Gagné en ${coups} coups !`), 500);
      }
      flippedCards = [];
    }, 600);
  } else {
    setTimeout(() => {
      c1.classList.remove("flipped");
      c2.classList.remove("flipped");
      flippedCards = [];
    }, 1000);
  }
}