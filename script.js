let music = new Audio("music.mp3");
let audioTurn = new Audio("ting.mp3");
let gameover = new Audio("gameover.mp3");
let turn = "X";
let isgameover = false;
let reset = document.getElementById("reset");

const changeTurn = () => {
  return turn === "X" ? "O" : "X";
};

const checkWin = () => {
  let boxtext = document.getElementsByClassName('boxtext');
  let wins = [
  [0, 1, 2, 0, 5, 0],     
  [3, 4, 5, 0, 15, 0],    
  [6, 7, 8, 0, 25, 0],   
  [0, 3, 6, 5, 0, 90],    
  [1, 4, 7, 15, 0, 90],   
  [2, 5, 8, 25, 0, 90],
  [0, 4, 8, 0, 0, 45],    
  [2, 4, 6, 0, 0, 135]   
];
  wins.forEach(e => {
    if ((boxtext[e[0]].innerText === boxtext[e[1]].innerText) &&
        (boxtext[e[1]].innerText === boxtext[e[2]].innerText) &&
        (boxtext[e[0]].innerText !== "")) {
      document.querySelector('.info').innerText = boxtext[e[0]].innerText + " Won";
      isgameover = true;
      document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "200px";
      document.querySelector(".line").style.transform = `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`;
      document.querySelector(".line").style.width = "30vw";
      gameover.play();
    }
  });

  // Draw check
  if (!isgameover) {
    let filled = Array.from(boxtext).every(e => e.innerText !== "");
    if (filled) {
      document.querySelector('.info').innerText = "It's a Draw!";
    }
  }
};

// Only play music after user interacts
document.addEventListener('click', () => {
  music.play().catch(() => {});
}, { once: true });

// Game Logic
let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element => {
  let boxtext = element.querySelector('.boxtext');
  element.addEventListener('click', () => {
    if (boxtext.innerText === '' && !isgameover) {
      boxtext.innerText = turn;
      turn = changeTurn();
      audioTurn.play();
      checkWin();
      if (!isgameover) {
        document.getElementsByClassName("info")[0].innerText = "Turn for " + turn;
      }
    }
  });
});

reset.addEventListener('click', () => {
  let boxtexts = document.querySelectorAll('.boxtext');
  Array.from(boxtexts).forEach(element => {
    element.innerText = "";
  });
  turn = "X";
  isgameover = false;
  document.querySelector(".line").style.width = "0vw";
  document.getElementsByClassName("info")[0].innerText = "Turn for " + turn;
  document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "0px";
});
