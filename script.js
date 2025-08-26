let flipped = [];
function flipCard(card) {
  card.classList.add("flipped");

  flipped.push(card);

  if (flipped.length === 2) {
    let [first, second] = flipped;
    if (first.innerHTML !== second.innerHTML) {
      setTimeout(() => {
        first.classList.remove("flipped");
        second.classList.remove("flipped");
      }, 800);
    }
    flipped = [];
  }
}
