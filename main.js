let turn = "X";
  let counter = 0;

let Square = [];
let title = document.querySelector(".title");
let btn = document.querySelector(".btn");

function Stop() {
  for (let y = 1; y < 10; y++) {
    document.getElementById("item-" + y).style.pointerEvents = "none";
  }
}
function end(num_1) {
  title.innerHTML = Square[num_1] + " winner";
}
function winner() {
  for (let i = 1; i < 10; i++) {
    Square[i] = document.getElementById("item-" + i).innerHTML;
  }

  if (Square[1] == Square[2] && Square[2] == Square[3] && Square[1] != "") {
    end(1);
    Stop();
    funy()
  } else if (
    Square[4] == Square[5] &&
    Square[5] == Square[6] &&
    Square[4] != ""
  ) {
    end(4);
    Stop();
    funy()
  } else if (
    Square[7] == Square[8] &&
    Square[8] == Square[9] &&
    Square[7] != ""
  ) {
    end(7);
    Stop();
    funy()
  } else if (
    Square[1] == Square[4] &&
    Square[4] == Square[7] &&
    Square[1] != ""
  ) {
    end(1);
    Stop();
    funy()
  } else if (
    Square[2] == Square[5] &&
    Square[5] == Square[8] &&
    Square[2] != ""
  ) {
    end(2);
    Stop();
    funy()
  } else if (
    Square[3] == Square[6] &&
    Square[6] == Square[9] &&
    Square[3] != ""
  ) {
    end(3);
    Stop();
    funy()
  } else if (
    Square[1] == Square[5] &&
    Square[5] == Square[9] &&
    Square[1] != ""
  ) {
    end(1);
    Stop();
    funy()
  } else if (
    Square[3] == Square[5] &&
    Square[5] == Square[7] &&
    Square[3] != ""
  ) {
    end(3);
    Stop();
    funy()
  } else {
    let draw = true;
    for (let i = 1; i < 10; i++) {
      if (Square[i] === "") {
        draw = false;
        break;
      }
    }
    if (draw) {
      title.innerHTML = "No one Win 😂";
    }
  }
}

function game(id) {
  let element = document.getElementById(id);
  if (element.innerHTML == "" && turn == "X") {
    element.innerHTML = turn;
    turn = "O";
    title.innerHTML = turn;
  } else if (element.innerHTML == "" && turn == "O") {
    element.innerHTML = turn;
    turn = "X";
    title.innerHTML = turn;
  }
  winner();
}

function reset() {
  for (let n = 1; n < 10; n++) {
    document.getElementById("item-" + n).innerHTML = "";
    title.innerHTML = "again !";
  }
  for (let y = 1; y < 10; y++) {
    document.getElementById("item-" + y).style.pointerEvents = "auto";
  }
}

function funy() {
    if (counter <= 0) {
        title.innerHTML = 'انت فاكر نفسك هتفوز 😂'
    } else if(counter <= 1){
        title.innerHTML = 'قولتلك مش هتفوز خلاص '
    }else if(counter <= 2){
        title.innerHTML = 'ده انت عيل هسيبك تلعب خلاص'
    }
    counter++;
}
