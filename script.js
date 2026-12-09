window.onload = function() {



    var ruidoLogo = document.getElementById("ruidoLogo");
    var startMenu = document.getElementById("startMenu");
    startMenu.style.display = "none";
    var startButton = document.getElementById("startButton");
    var optionsButton = document.getElementById("optionsButton");
    var quitButton = document.getElementById("quitButton");
    var audioBtn = new Audio("Sons/audioBtn.mp3");

// Sons



function audioBtnF() {
        audioBtn.pause();
        audioBtn.currentTime = 0;
        audioBtn.play();
        audioBtn.volume = 1;
        console.log("Button sound played");
    }







// Funcoes?


    function startGame() {
        // Your game starting logic here
        console.log("Game started!");
    }



//Start Menu

    function startMenuF() {
        if (startMenu) {
            setTimeout(() => {
                startMenu.style.display = "block";
                const fadeIn = startMenu.animate(
                    [
                        { opacity: 0 },
                        { opacity: 1 }
                    ],
                    {
                        duration: 1000, // 1 second fade-out
                        easing: "ease-out",
                        fill: "forwards"
                    }
                );

                fadeIn.onfinish = () => {
                    startMenu.style.display = "block";
                };
            }, 1100);
        }
    }

    


//Logo Inicial

    var ruidoLogo = document.getElementById("ruidoLogo");

    ruidoLogo.onclick = function() {
        const fadeOut = ruidoLogo.animate(
                [
                    { opacity: 1 },
                    { opacity: 0 }
                ],
                {
                    duration: 1000, // 1 second fade-out
                    easing: "ease-out",
                    fill: "forwards"
                }
            );

            fadeOut.onfinish = () => {
                ruidoLogo.style.display = "none";
                console.log("Logo hidden after fade-out");
            };

            
        startMenuF();    
    }



    //Buttons

    startButton.onclick = function() {
        startMenu.style.display = "none";
        console.log("Start button clicked, start menu hidden");
        startGame();
    }

    startButton.onmouseover = function() {
        audioBtnF()
    }


    optionsButton.onmouseover = function() {
        audioBtnF()
    }
    
    quitButton.onmouseover = function() {
        audioBtnF()
    }














};