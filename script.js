window.onload = function () {



    var ruidoLogo = document.getElementById("ruidoLogo");
    var startMenu = document.getElementById("startMenu");
    var win = document.getElementById("win");
    var jogo = document.getElementById("jogo");
    var gameOver = document.getElementById("gameOver");
    var yourKnowledge = document.getElementById("yourKnowledge");
    var options = document.getElementById("options");
    startMenu.style.display = "none";
    jogo.style.display = "none";
    win.style.display = "none";
    gameOver.style.display = "none";
    yourKnowledge.style.display = "none";
    options.style.display = "none";



    var startButton = document.getElementById("startButton");
    var yourKnowledgeButton = document.getElementById("yourKnowledgeButton");
    var optionsButton = document.getElementById("optionsButton");
    var quitButton = document.getElementById("quitButton");
    var winReturnMenuBtn = document.getElementById("winReturnMenuBtn");
    var tryAgainBtn = document.getElementById("tryAgainBtn");
    var gameOverReturnMenuBtn = document.getElementById("gameOverReturnMenuBtn");
    var closeYK = document.getElementById("closeYK");
    var closeOptions = document.getElementById("closeOptions");

    var startMenuBGAudio = new Audio("sons/startMenuBGAudio.mp3");
    var audioBtnHover = new Audio("sons/audioBtnHover.mp3");
    var audioBtnClick = new Audio("sons/audioBtnClick.mp3");
    var rightSound = new Audio("sons/right.mp3");
    var wrongSound = new Audio("sons/wrong.mp3")

    var character = document.getElementById("character");
    var background0 = document.getElementById("background0");
    var background1 = document.getElementById("background1");
    var background2 = document.getElementById("background2");
    var background3 = document.getElementById("background3");
    var hud = document.getElementById("hud");
    var healthPoint1 = document.getElementById("healthPoint1");
    var healthPoint2 = document.getElementById("healthPoint2");
    var healthPoint3 = document.getElementById("healthPoint3");
    var healthPoint4 = document.getElementById("healthPoint4");
    var healthPoint5 = document.getElementById("healthPoint5");
    var healthBar = document.getElementById("healthBar");

    // Options

    var dificulty = document.getElementById("dificulty");
    var difArrowLeft = document.getElementById("difArrowLeft");
    var difArrowRight = document.getElementById("difArrowRight");
    var musicVolume = document.getElementById("musicVolume");
    var musicVolumePercent = document.getElementById("musicVolumePercent");
    musicVolume = 0.3;
    musicVolumePercent.innerHTML= "30%";
    var musicArrowLeft = document.getElementById("musicArrowLeft");
    var musicArrowRight = document.getElementById("musicArrowRight");

    var winTime = null;
    var backgroundAnimation = null;
    var characterAnimation = null;
    var characterIconAnimation = null;
    var invocarNew = null;
    var healthBlink = null;

    var fakeOrTrue = null;


    //News

    var New1 = document.getElementById("New1");
    New1.style.display = "none";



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
    }










    // Funcoes?



    function animarPersonagemF() {
        clearInterval(characterAnimation);
        sprite_num = 1;
        characterAnimation = setInterval(function () {
            character.src = "images/character" + sprite_num + ".png";
            sprite_num++
            if (sprite_num == 3)
                sprite_num = 1;
        }, 200)
    }

    function backgroundF() {
        clearInterval(backgroundAnimation);
        pos0 = 0;
        pos1 = 0;
        pos2 = 0;
        pos3 = 0;
        backgroundAnimation = setInterval(function () {
            document.getElementById("background0").style.backgroundPositionX = pos0 + "px";
            pos0 -= 0.2;
            document.getElementById("background1").style.backgroundPositionX = pos1 + "px";
            pos1 -= 1;
            document.getElementById("background2").style.backgroundPositionX = pos2 + "px";
            pos2 -= 2;
            document.getElementById("background3").style.backgroundPositionX = pos3 + "px";
            pos3 -= 10;
        }, 50)
    }

    function characterIconF() {
        clearInterval(characterIconAnimation);
        pos4 = 25;
        charaterIconAnimation = setInterval(function () {
            document.getElementById("characterIcon").style.left = pos4 + "px";
            pos4 += 0.1;
        }, 50)
    }


    function healthBarF(health) {
        if (health == 5) {
            clearInterval(healthBlink);
            //for (i = 1; i <= 5; i++) {
            //    document.getElementById("healthPoint" + i).style.display = "inline";
            //}
            healthPoint1.style.display = "inline";
            healthPoint2.style.display = "inline";
            healthPoint3.style.display = "inline";
            healthPoint4.style.display = "inline";
            healthPoint5.style.display = "inline";
            healthBar.style.display = "none"
            setTimeout(function () { healthBar.style.display = "block"; }, 200)
            setTimeout(function () { healthBar.style.display = "none"; }, 400)
            setTimeout(function () { healthBar.style.display = "block"; }, 600)
            setTimeout(function () { healthBar.style.display = "none"; }, 800)
            setTimeout(function () { healthBar.style.display = "block"; }, 1000)
            setTimeout(function () { healthBar.style.display = "none"; }, 1200)
            setTimeout(function () { healthBar.style.display = "block"; }, 1400)
            setTimeout(function () { healthBar.style.display = "none"; }, 1600)
            setTimeout(function () { healthBar.style.display = "block"; }, 1800)
        }
        if (health == 4) {
            clearInterval(healthBlink);
            healthPoint1.style.display = "inline";
            healthPoint2.style.display = "inline";
            healthPoint3.style.display = "inline";
            healthPoint4.style.display = "inline";
            healthPoint5.style.display = "none";
            healthBar.style.display = "none"
            setTimeout(function () { healthBar.style.display = "block"; }, 200)
            setTimeout(function () { healthBar.style.display = "none"; }, 400)
            setTimeout(function () { healthBar.style.display = "block"; }, 600)
            setTimeout(function () { healthBar.style.display = "none"; }, 800)
            setTimeout(function () { healthBar.style.display = "block"; }, 1000)
            setTimeout(function () { healthBar.style.display = "none"; }, 1200)
            setTimeout(function () { healthBar.style.display = "block"; }, 1400)
            setTimeout(function () { healthBar.style.display = "none"; }, 1600)
            setTimeout(function () { healthBar.style.display = "block"; }, 1800)
        }
        if (health == 3) {
            clearInterval(healthBlink);
            healthPoint1.style.display = "inline";
            healthPoint2.style.display = "inline";
            healthPoint3.style.display = "inline";
            healthPoint4.style.display = "none";
            healthPoint5.style.display = "none";
            healthBar.style.display = "none"
            setTimeout(function () { healthBar.style.display = "block"; }, 200)
            setTimeout(function () { healthBar.style.display = "none"; }, 400)
            setTimeout(function () { healthBar.style.display = "block"; }, 600)
            setTimeout(function () { healthBar.style.display = "none"; }, 800)
            setTimeout(function () { healthBar.style.display = "block"; }, 1000)
            setTimeout(function () { healthBar.style.display = "none"; }, 1200)
            setTimeout(function () { healthBar.style.display = "block"; }, 1400)
            setTimeout(function () { healthBar.style.display = "none"; }, 1600)
            setTimeout(function () { healthBar.style.display = "block"; }, 1800)
        }
        if (health == 2) {
            clearInterval(healthBlink);
            healthPoint1.style.display = "inline";
            healthPoint2.style.display = "inline";
            healthPoint3.style.display = "none";
            healthPoint4.style.display = "none";
            healthPoint5.style.display = "none";
            healthBar.style.display = "none"
            setTimeout(function () { healthBar.style.display = "block"; }, 200)
            setTimeout(function () { healthBar.style.display = "none"; }, 400)
            setTimeout(function () { healthBar.style.display = "block"; }, 600)
            setTimeout(function () { healthBar.style.display = "none"; }, 800)
            setTimeout(function () { healthBar.style.display = "block"; }, 1000)
            setTimeout(function () { healthBar.style.display = "none"; }, 1200)
            setTimeout(function () { healthBar.style.display = "block"; }, 1400)
            setTimeout(function () { healthBar.style.display = "none"; }, 1600)
            setTimeout(function () { healthBar.style.display = "block"; }, 1800)
        }
        if (health == 1) {
            healthPoint1.style.display = "inline";
            healthPoint2.style.display = "none";
            healthPoint3.style.display = "none";
            healthPoint4.style.display = "none";
            healthPoint5.style.display = "none";
            healthBar.style.display = "none"

            healthBlink = setInterval(function () {
                healthBar.style.display = "block";
                setTimeout(function () { healthBar.style.display = "none"; }, 200)
            }, 400)
        }

    }




    // JOGO 


    function startGameF() {


        background0.style.backgroundImage = "url(images/bg0.jpg)";
        background1.style.backgroundImage = "url(images/bg1.png)";
        background2.style.backgroundImage = "url(images/bg2.png)";
        background3.style.backgroundImage = "url(images/bg3.png)";
        hud.style.backgroundImage = "url(images/hud.png)";
        jogo.style.display = "block";

        var health = 5;
        healthBarF(health);
        console.log("health=" + health)


        // Character
        animarPersonagemF()


        //background
        backgroundF()

        //HUD
        characterIconF()

        //invocar New

        var newsVelocity = 10000


        function invTrueNew() {

            document.getElementById("h2New1").innerHTML = "True New"
            document.getElementById("pNew1").innerHTML = "Esta notícia é factual!!"
        }

        function invFakeNew() {

            document.getElementById("h2New1").innerHTML = "Fake New"
            document.getElementById("pNew1").innerHTML = "Esta notícia é falsa!!"
        }


        function invocarNewF() {
            New1.style.display = "block";

            //Rotation
            var newBlockRotation = Math.random() * 12 - 6;
            New1.style.rotate = newBlockRotation + "deg";
            //Position
            var newBlockPosLeft = Math.random() * 700 + 100;
            var newBlockPosTop = Math.random() * 200 + 100;
            New1.style.left = newBlockPosLeft + "px"
            New1.style.top = newBlockPosTop + "px"

            //True or False

            var fakeOrTrue = Math.random() < 0.5;

            if (fakeOrTrue == false) {
                invFakeNew()
            }
            else {
                invTrueNew()
            }

            // Esconder New - Time's UP
            setTimeout(function () {
                if (New1.style.display == "block") {
                    health -= 1;
                    wrongSound.play();
                    wrongSound.volume = 0.3;
                    healthBarF(health);
                    console.log("health=" + health)
                    if (health < 1) {
                        New1.style.display = "none";
                        gameOverF();
                    }
                }

            }, newsVelocity - 4000)

            return fakeOrTrue

        }

        //Invocar New1

        clearInterval(invocarNew);
        setTimeout(function () {
            invocarNew = setInterval(function () {
                fakeOrTrue = invocarNewF()
            }, newsVelocity)
        },)






















































        // News Buttons

        var trueBtn1 = document.getElementById("trueBtn1")
        var fakeBtn1 = document.getElementById("fakeBtn1")
        trueBtn1.onclick = function () {
            if (fakeOrTrue == false) {
                wrongSound.play();
                wrongSound.volume = 0.3;
                health -= 1;
                healthBarF(health);
                if (health < 1) {
                    gameOverF();
                }
                console.log("health=" + health);
            }
            else {
                rightSound.play();
                rightSound.volume = 0.3;
            }
            New1.style.display = "none";
        }
        fakeBtn1.onclick = function () {
            if (fakeOrTrue == true) {
                wrongSound.play();
                wrongSound.volume = 0.3;
                health -= 1;
                healthBarF(health);
                if (health < 1) {
                    gameOverF();
                }
                console.log("health=" + health);
            }
            else {
                rightSound.play();
                rightSound.volume = 0.3;
            }
            New1.style.display = "none";
        }


        //GAME OVER

        function gameOverF() {
            document.getElementById("body").style.backgroundColor = "#DD312F";
            console.log("GAME OVER")
            jogo.style.display = "none";
            gameOver.style.display = "block";
            clearInterval(invocarNew);
            clearTimeout(winTime);
        }
        tryAgainBtn.onclick = function () {
            gameOver.style.display = "none";
            jogo.style.display = "block";
            document.getElementById("body").style.backgroundColor = "#383637";
            startGameF();
        }
        gameOverReturnMenuBtn.onclick = function () {
            document.getElementById("body").style.backgroundColor = "#383637";
            gameOver.style.display = "none";
            startMenu.style.display = "block";
        }


        //WIN

        winTime = setTimeout(() => {

            jogo.style.display = "none";
            win.style.display = "block";

        }, 440000); //440000 //Tempo pra ganhar o jogo

        winReturnMenuBtn.onclick = function () {
            win.style.display = "none";
            startMenu.style.display = "block";
        }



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
                        duration: 300,
                        easing: "ease-out",
                        fill: "forwards"
                    }
                );

                fadeIn.onfinish = () => {
                    startMenu.style.display = "block";
                };
            }, 400);
        }
    }




    //Logo Inicial

    var ruidoLogo = document.getElementById("ruidoLogo");

    ruidoLogo.onclick = function () {
        const fadeOut = ruidoLogo.animate(
            [
                { opacity: 1 },
                { opacity: 0 }
            ],
            {
                duration: 300,
                easing: "ease-out",
                fill: "forwards"
            }
        );

        fadeOut.onfinish = () => {
            ruidoLogo.style.display = "none";
        };


        startMenuF();
    }



    //Buttons

    startButton.onclick = function () {
        audioBtnClickF();
        startMenu.style.display = "none";
        startGameF();
    }

    startButton.onmouseover = function () {
        audioBtnHoverF()
    }

    yourKnowledgeButton.onclick = function () {
        audioBtnClickF();
        startMenu.style.display = "none";
        yourKnowledge.style.display = "block";
    }

    yourKnowledgeButton.onmouseover = function () {
        audioBtnHoverF()   
    }


    optionsButton.onclick = function () {
        audioBtnClickF();
        startMenu.style.display = "none";
        options.style.display = "block";
    }

    optionsButton.onmouseover = function () {
        audioBtnHoverF()
    }


    quitButton.onclick = function () {
        audioBtnClickF();
    }

    quitButton.onmouseover = function () {
        audioBtnHoverF()
    }

    // Your Knowledge Button

    closeYK.onclick = function () {
        audioBtnClickF();
        yourKnowledge.style.display = "none";
        startMenu.style.display = "block";
    }

    closeYK.onmouseover = function () {
        audioBtnHoverF()
    }

    // Options Button

    closeOptions.onclick = function () {
        audioBtnClickF();
        options.style.display = "none";
        startMenu.style.display = "block";
    }

    closeOptions.onmouseover = function () {
        audioBtnHoverF()
    }

    

    difArrowLeft.onclick = function () { //aprender fazer isto com um array
        audioBtnClickF();
        if (dificulty.innerHTML == "medium") {
            dificulty.innerHTML = "easy";       
        }      
        if (dificulty.innerHTML == "hard") {
            dificulty.innerHTML = "medium";       
        }   
    }
    difArrowRight.onclick = function () {
        audioBtnClickF();
        if (dificulty.innerHTML == "medium") {
            dificulty.innerHTML = "hard";       
        }      
        if (dificulty.innerHTML == "easy") {
            dificulty.innerHTML = "medium";       
        }   
    } 



    // NOT WORKING

    //musicArrowLeft.onclick = function () {
    //    console.log("leftArrow");
    //    
    //    if (musicVolumePercent.innerHTML == "30%") {
    //        musicVolume = 0.2;
    //        musicVolumePercent.innerHtml = "20%";
    //    }
     //   if (musicVolumePercent.innerHTML == "20%") {
     //       musicVolume = 0.1;
     //       musicVolumePercent.innerHtml = "10%";
     //   }
    //    if (musicVolumePercent.innerHTML == "10%") {
    //        musicVolume = 0;
    //        musicVolumePercent.innerHtml = "0%";
    //    }
    //}






















};