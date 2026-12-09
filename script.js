window.onload = function() {



    var ruidoLogo = document.getElementById("ruidoLogo");
    var startMenu = document.getElementById("startMenu");
    startMenu.style.display = "none";
    var startButton = document.getElementById("startButton");
    var audioBtn = new Audio("Sons/audioBtn.mp3");

// Sons

function audioBtnF() {
        audioBtn.play
        audioBtn.volume = 1;
        console.log("Button sound played");
    }







// Funcoes?


    function startGame() {
        // Your game starting logic here
        console.log("Game started!");
    }



    


//Logo Inicial

    var ruidoLogo = document.getElementById("ruidoLogo");

    if (ruidoLogo) {
        setTimeout(() => {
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
        }, 3000);
    }


//Start Menu

    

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
        }, 4100);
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














};