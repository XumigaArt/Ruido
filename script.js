window.onload = function() {



    var ruidoLogo = document.getElementById("ruidoLogo");
    var startMenu = document.getElementById("startMenu");
    startMenu.style.display = "none";
    var startButton = document.getElementById("startButton");
    var optionsButton = document.getElementById("optionsButton");
    var quitButton = document.getElementById("quitButton");
    var startMenuBGAudio = new Audio("Sons/startMenuBGAudio.mp3");
    var audioBtnHover = new Audio("Sons/audioBtnHover.mp3");
    var audioBtnClick = new Audio("Sons/audioBtnClick.mp3");

// Sons



    function audioBtnHoverF() {
        audioBtnHover.pause();
        audioBtnHover.currentTime = 0;
        audioBtnHover.play();
        audioBtnHover.volume = 0.3;
    }
    function audioBtnClickF() {
        audioBtnClick.pause();
        audioBtnClick.currentTime = 0;
        audioBtnClick.play();
        audioBtnClick.volume = 0.3;
        console.log("Button Click");
    }










// Funcoes?


    function startGame() {
        // Your game starting logic here
        console.log("Game started!");
    }



//Start Menu

    function startMenuF() {
        startMenuBGAudio.play();
        startMenuBGAudio.loop = true;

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
        audioBtnClickF();
        startMenu.style.display = "none";
        console.log("Start button clicked, start menu hidden");
        startGame();
    }

    startButton.onmouseover = function() {
        audioBtnHoverF()
    }


    optionsButton.onclick = function() {
        audioBtnClickF();
    }

    optionsButton.onmouseover = function() {
        audioBtnHoverF()
    }
    

    quitButton.onclick = function() {
        audioBtnClickF();
    }

    quitButton.onmouseover = function() {
        audioBtnHoverF()
    }














};