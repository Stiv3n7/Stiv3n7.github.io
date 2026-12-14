$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
     toggleGrid();


    // TODO 2 - Create Platforms
createPlatform(350, 650, 120, 20, "blue") 
createPlatform(650, 520, 120, 20, "black") 
createPlatform(300, 400, 120, 20, "black") 
createPlatform(990, 400, 120, 20, "black") 
createPlatform(1300, 290, 120, 20, "black") 
createPlatform(900, 500, 50, 900, "blue") 


createPlatform(1250, 610, 120, 20, "black") 
createPlatform(1300, 500, 30, 20, "blue")
 createPlatform(1000, 250, 30, 20, "black")

    // TODO 3 - Create Collectables
createCollectable("database", 1050, 150);
createCollectable("database", 200, 170, 0.5, 0.7);
createCollectable("database", 400, 550);
createCollectable("database", 350, 350)
    
    // TODO 4 - Create Cannons
createCannon("top", 200, 1000);
createCannon("right", 200, 2000);
createCannon("top", 900, 900) 
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
