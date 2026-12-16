window.onload = function() {



    var ruidoLogo = document.getElementById("ruidoLogo");
    var startMenu = document.getElementById("startMenu");
    var win = document.getElementById("win");
    var jogo = document.getElementById("jogo");
    startMenu.style.display = "none";
    jogo.style.display = "none";
    win.style.display = "none";


    var startButton = document.getElementById("startButton");
    var optionsButton = document.getElementById("optionsButton");
    var quitButton = document.getElementById("quitButton");
    var winReturnMenuBtn = document.getElementById("winReturnMenuBtn");
    var startMenuBGAudio = new Audio("sons/startMenuBGAudio.mp3");
    var audioBtnHover = new Audio("sons/audioBtnHover.mp3");
    var audioBtnClick = new Audio("sons/audioBtnClick.mp3");
    var character = document.getElementById("character");
    var background1 = document.getElementById("background1");
    var background2 = document.getElementById("background2");
    var background3 = document.getElementById("background3");
    var hud = document.getElementById("hud");

    var backgroundAnimation = "null";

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

    sprite_num=1;
    setInterval(function () {
        character.src = "images/character"+sprite_num+".png";
        sprite_num++
        if(sprite_num==3)
            sprite_num=1;
    },200)
}

function backgroundF () {
    pos1=0;
    pos2=0;
    pos3=0;
    var backgroundAnimation = setInterval(function () {
        document.getElementById("background1").style.backgroundPositionX=pos1+"px"  ;
        pos1-=1;
        document.getElementById("background2").style.backgroundPositionX=pos2+"px"  ;
        pos2-=5;
        document.getElementById("background3").style.backgroundPositionX=pos3+"px"  ;
        pos3-=10;
    },50)
}

function characterIconF () {
    pos4=25;
    setInterval(function () {
        document.getElementById("characterIcon").style.left=pos4+"px"  ;
        pos4+=0.1;
    },50)
}

function clearDataF () {
    clearInterval(backgroundAnimation);
    console.log("Data Cleared")
}





// JOGO 


    function startGameF() {

        console.log("Whats Wrong?")
        background1.style.backgroundImage = "url(images/bg1.jpg)";
        background2.style.backgroundImage = "url(images/bg2.png)";
        background3.style.backgroundImage = "url(images/bg3.png)";
        hud.style.backgroundImage = "url(images/hud.png)";
        jogo.style.display = "block";


        // Character
        animarPersonagemF()
        
        
        //background
        backgroundF()

        //HUD
        characterIconF()

        //invocar New

        var newsVelocity = 10000


        function invTrueNew () {

            document.getElementById("h2New1").innerHTML = "True New"
            document.getElementById("pNew1").innerHTML = "Esta notícia é factual!!"
        }

        function invFakeNew () {

            document.getElementById("h2New1").innerHTML = "Fake New"
            document.getElementById("pNew1").innerHTML = "Esta notícia é falsa!!"
        }


        function invocarNewF () {
            New1.style.display = "block";

            //Rotation
            var newBlockRotation = Math.random()  * 12 - 6;
            New1.style.rotate = newBlockRotation+"deg";
            //Position
            var newBlockPosLeft = Math.random() * 700 + 100;
            var newBlockPosTop = Math.random() * 200 + 100;
            New1.style.left = newBlockPosLeft+"px"
            New1.style.top = newBlockPosTop+"px"
            console.log(newBlockPosLeft);
            console.log(newBlockPosTop);            
            
            //True or False

            var fakeOrTrue = Math.random() < 0.5;

            console.log(fakeOrTrue);
            if (fakeOrTrue == false) {
                invFakeNew()
            }
            else {
                invTrueNew()
            }

            // Esconder New - Time's UP
            setTimeout(function() {
                New1.style.display = "none";
            },newsVelocity-4000)
            
        }

        //Invocar New1

        setTimeout(function () {
            setInterval(function () {
                invocarNewF()
            }, newsVelocity)  
        },)











































































        //WIN
        
        setTimeout(() => {
            
                jogo.style.display = "none";
                win.style.display = "block";
                clearDataF();
            
        }, 4000); //440000

        winReturnMenuBtn.onclick = function() {
            win.style.display = "none";
            startMenu.style.display = "block";
            pos1 = 0
            pos2 = 0
            pos3 = 0
            pos4 = 0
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

    ruidoLogo.onclick = function() {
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

    startButton.onclick = function() {
        audioBtnClickF();
        startMenu.style.display = "none";
        startGameF();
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





    // News Buttons

    var trueBtn1 = document.getElementById("trueBtn1")
    var fakeBtn1 = document.getElementById("fakeBtn1")
    trueBtn1.onclick = function() {
        New1.style.display = "none";
    }
    fakeBtn1.onclick = function() {
        New1.style.display = "none";
    }

    














};