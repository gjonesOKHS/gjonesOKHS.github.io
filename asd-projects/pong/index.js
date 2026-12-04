/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()

function runProgram() {
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;
  const boardHeight = $("#board").height();
  const boardTop = 0;
  const boardWidth = $("#board").width();
  const boardLeft = 0;
  // Game Item Objects
  const leftPaddle = Paddle("#paddle1");
  const rightPaddle = Paddle("#paddle2");
  const ball = Ball("#ball");
  // one-time setup
  let interval = setInterval(newFrame, FRAMES_PER_SECOND_INTERVAL); // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on("keydown", handleKeydown); // change 'eventType' to the type of event you want to handle
  $(document).on("keyup", handleKeyup);
  ////////////////////////////////////////////////////////////////////////////////
  ///////////////////////// CORE LOGIC ///////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  /* 
  On each "tick" of the timer, a new frame is dynamically drawn using JavaScript
  by calling this function and executing the code inside.
  */
  function newFrame() {
    movePaddle();
    redrawPaddle();
    moveBall();
    redrawBall();
    resetBall();
    paddleCollisions();
    wallCollisions();
  }

  /* 
  Called in response to events.
  */
  
  ////////////////////////////////////////////////////////////////////////////////
  ////////////////////////// HELPER FUNCTIONS ////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // creates an object for the paddle gameitems
  function Paddle(paddleId) {
    const paddleInstance = {};
    paddleInstance.id = paddleId;
    paddleInstance.height = $(paddleId).height();
    paddleInstance.width = $(paddleId).width();
    paddleInstance.x = parseFloat($(paddleId).css("left"));
    paddleInstance.y = parseFloat($(paddleId).css("right"));
    paddleInstance.speedX = 0;
    paddleInstance.speedY = 0;
    return paddleInstance;
  }

  function Ball(ballId) {
    const ballInstance = {};
    ballInstance.id = ballId;
    ballInstance.height = $(ballId).height();
    ballInstance.width = $(ballId).width();
    ballInstance.x = parseFloat($(ballId).css("left"));
    ballInstance.y = parseFloat($(ballId).css("top"));
    ballInstance.speedX = -5;
    ballInstance.speedY = -5;
    return ballInstance;
  }

  // makes paddles move when keys are pressed
  function handleKeydown(event) {
    if (event.key === "w") {
      leftPaddle.speedY = -5;
    }
    if (event.key === "s") {
      leftPaddle.speedY = 5;
    }

    if (event.key === "ArrowUp") {
      rightPaddle.speedY = -5;
    }
    if (event.key === "ArrowDown") {
      rightPaddle.speedY = 5;
    }
  }

  function handleKeyup(event) {
    if (event.key === "w") {
      leftPaddle.speedY = 0;
    }
    if (event.key === "s") {
      leftPaddle.speedY = 0;
    }

    if (event.key === "ArrowUp") {
      rightPaddle.speedY = 0;
    }
    if (event.key === "ArrowDown") {
      rightPaddle.speedY = 0;
    }
  }

  function movePaddle() {
    leftPaddle.y += leftPaddle.speedY;
    rightPaddle.y += rightPaddle.speedY;
  }

  function redrawPaddle() {
    $("#paddle1").css("top", leftPaddle.y);
    $("#paddle2").css("top", rightPaddle.y);
  }

  function wallCollisions() {
   if (leftPaddle.y <= boardTop) {
    leftPaddle.y = boardTop;
    redrawPaddle();
   }
   if (leftPaddle.y + leftPaddle.height >= boardHeight) {
    leftPaddle.y = boardHeight - leftPaddle.height;
    redrawPaddle();
   }
   if (rightPaddle.y <= boardTop) {
    rightPaddle.y = boardTop;
    redrawPaddle();
   }
   if (rightPaddle.y + rightPaddle.height >= boardHeight) {
    rightPaddle.y = boardHeight - rightPaddle.height;
    redrawPaddle();
   }

   if (ball.y <= boardTop) {
    ball.speedY *= -1
   }
   if (ball.y + ball.height >= boardHeight) {
    ball.speedY *= -1
   }
  }

  function paddleCollisions() {
    if (ball.x >= leftPaddle.x + leftPaddle.width && ball.y <= leftPaddle.y &&
        ball.y >= leftPaddle.y + leftPaddle.height) {
      ball.speedX *= -1;
      redrawBall();
    }
  }

  function moveBall() {
    ball.x += ball.speedX;
    ball.y += ball.speedY; 
  }

  function redrawBall() {
    $("#ball").css("left", ball.x);
    $("#ball").css("top", ball.y)
  }

  function resetBall() {
    if (ball.x + ball.width >= boardWidth || ball.x <= boardLeft) {
      ball.x = boardWidth / 2;
      ball.y = boardHeight / 2;
    }
  }

  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    // turn off event handlers
    $(document).off();
  }
}
