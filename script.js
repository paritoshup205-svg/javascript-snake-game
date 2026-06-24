const board = document.querySelector(".board");
const startButton = document.querySelector(".btn")
const modal = document.querySelector(".modal")
const startGameModal = document.querySelector(".start-game")
const gameOverModal = document.querySelector(".game-over")
const restartButton = document.querySelector(".btn-restart")
const highScoreElement = document.querySelector("#high-score")
const ScoreElement = document.querySelector("#score");
const timeElemrnt = document.querySelector("#time");
const blockWidth = 50;
const blockHeight = 50;

    //  clientWidth is a JavaScript property that returns the inner width of an element, including padding but excluding border, margin, and scrollbar.
    const cols = Math.floor(board.clientWidth / blockWidth);
    const rows = Math.floor(board.clientHeight / blockHeight);

    let intervalId = null
    let timerIntervalId = null
    let highScore = JSON.parse(localStorage.getItem("highScore")) || 0;
    let score = 0
    highScoreElement.innerText = highScore;
    ScoreElement.innerText = score;
    let time = `00-00`


    const blocks = [];
    let snake = [{x:1,y:3}]
    let direction = 'right'
    let food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };

    // for (let i = 0; i < rows * cols; i++) {
    //   const block = document.createElement("div");
    //   block.classList.add("block");
    //   board.appendChild(block);
    // }

    for(let row=0; row<rows;row++){
        for(let col=0; col<cols;col++){
            const block = document.createElement("div");
            block.classList.add("block");
            board.appendChild(block);
            // block.innerText = `${row}-${col}`
            blocks[`${row}-${col}`]=block;
        }
    }

    function render(){
      let head = null;

      blocks[`${food.x}-${food.y}`].classList.add("food");

      if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 };
      } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
      } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
      } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
      }
      if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId);
        clearInterval(timerIntervalId)
        modal.style.display = "flex"
        startGameModal.style.display = "none"
        gameOverModal.style.display = "flex"
        return;
      }
      snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
      });
      


      //Food Consumed
      if(head.x==food.x && head.y==food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = {
          x: Math.floor(Math.random() * rows),
          y: Math.floor(Math.random() * cols),
        };
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head)   //You want the snake to become longer.So you add the new head:
        score+=10
        ScoreElement.innerText = score
        if(score>highScore){
            highScore = score
            highScoreElement.innerText = highScore
            localStorage.setItem("highScore",JSON.stringify(highScore))
        }
    } else{
      snake.unshift(head); // this adds  the element in the array
      snake.pop(); // its used to remove the previous 3 array otherwise the render will fill those and the snake will be 3 block extra
    }

      
      snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
      });
    }


    startButton.addEventListener('click',()=>{
        modal.style.display = "none"
        intervalId = setInterval(() => {
          render();
        }, 300);
        timerIntervalId = setInterval(()=>{
          let [min, sec] = time.split("-").map(Number); //split always  return an array of strings so to convert it to number map is used

          if (sec == 59) {
            min += 1;
            sec = 0;
          } else {
            sec += 1;
          }
          time = `${String(min).padStart(2, "0")}-${String(sec).padStart(2, "0")}`;
          //string.padStart(targetLength, fillCharacter)
        //   "1".padStart(2, "0");   // "01"
        //   "5".padStart(2, "0"); // "05"
        //   "10".padStart(2, "0"); // "10"
        //   "59".padStart(2, "0"); // "59"
          timeElemrnt.innerText = time;
        },1000)

    })


    restartButton.addEventListener('click',restartGame)


function restartGame(){
    score = 0;
    ScoreElement.innerText = score
    time = `00-00`
    timeElemrnt.innerText = time
    clearInterval(timerIntervalId)
    highScoreElement.innerText = highScore
    clearInterval(intervalId)
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach((segment) => {
      blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    direction = "right"
    modal.style.display = "none"
    snake = [{x:1,y:3}]
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
     intervalId = setInterval(() => {
       render();
     }, 300);

}

    addEventListener("keydown",(event)=>{
        if (event.key == "ArrowUp") {
          direction = "up";
        } else if (event.key == "ArrowRight") {
          direction = "right";
        } else if (event.key == "ArrowLeft") {
          direction = "left";
        } else if (event.key == "ArrowDown") {
          direction = "down";
        } 
    });