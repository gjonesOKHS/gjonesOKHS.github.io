/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()

function runProgram() {
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;

  // Game Item Objects
  const paddle1 = makePaddles("left paddle");
  const paddle2 = makePaddles("right paddle");
  const ball = makeBall("ball");
  const Key = {
    UP: "ArrowUp",
    DOWN: "ArrowDown",
    W: "w",
    S: "s"
  }
  // one-time setup
  let interval = setInterval(newFrame, FRAMES_PER_SECOND_INTERVAL); // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on("eventType", handleEvent); // change 'eventType' to the type of event you want to handle

  ////////////////////////////////////////////////////////////////////////////////
  ///////////////////////// CORE LOGIC ///////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  /* 
  On each "tick" of the timer, a new frame is dynamically drawn using JavaScript
  by calling this function and executing the code inside.
  */
  function newFrame() {}

  /* 
  Called in response to events.
  */
  function handleEvent(event) {}

  ////////////////////////////////////////////////////////////////////////////////
  ////////////////////////// HELPER FUNCTIONS ////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////
  function makePaddles(id) {
    var paddle = {};
    paddle.id = "#id";
    paddle.width = $("id").width();
    paddle.height = $("id").height();
    paddle.left = parseFloat($("id").css("left"));
    paddle.top = parseFloat($("id").css("top"));
    return paddle;
  }

  function makeBall(id) {
    const ballInstance = {};
    ballInstance.id = "id";
    ballInstance.height = $("id").height();
    ballInstance.width = $("id").width();
    return ballInstance;
  }

  function handleKeyDown(event) {
    if (event.key === "w") {
      paddle1.speedY = -5;
    }
    if (event.key === "s") {
      paddle1.speedY = 5;
    }
    if (event.key === "ArrowUp") {
      paddle2.speedY = -5;
    }
    if (event.key === "ArrowDown") {
      paddle2.speedY = 5;
    }
  }
  function handleKeyup(event) {
    if (event.key === "w") {
      paddle1.speedY = 0;
    }
    if (event.key === "s") {
      paddle1.speedY = 0;
    }

    if (event.key === "ArrowUp") {
      paddle2.speedY = 0;
    }
    if (event.key === "ArrowDown") {
      paddle2.speedY = 0;
    }
  }
  function movePaddle() {
    paddle1.y += paddle1.speedY;
    paddle1.x += paddle1.speedX;
    paddle2.y += paddle2.speedY;
    paddle2.x += paddle2.speedX;
  }
  function startBall() {
    ball.speedX = Math.random() * 3 + 2 * Math.random() > 0.5 ? -1 : 1;
    ball.speedY = Math.random();
    ball.x
    ball.y
  }
  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    // turn off event handlers
    $(document).off();
  }
}
