Document.addEventListener('DOMContentLoaded', ()=>{
    const pixelBot = document.getElementById("pixel-bot");
    const juegoContenedor = document.getElementById("Juego-contenedor");
    const mensajeJuego = document.getElementById("mensaje-juego");
    const puntuacionDisplay = document.getElementById("puntuacion");
    const suelo = document.getElementById("suelo");

    let isJumping = false;
    let gravity = 0.9;
    let botBottom = 30;
    let score = 0;
    let gameOver = true;
    let obstacleInterval;
    let gameLoopInterval;

    const gameWith = 900;

    function jum(params){
        if(isJumping) return;
        isJumping = true;
        let jumpHeight = 150;
        let JumpSpeed = 10;
        let currentJumpHeight = 0;

        const upTimerId = setInterval(() => {
            if(currentJumpHeight >= jumpHeight){
                clearInterval(upTimerId);
                const downTimeId = setInterval(() =>{
                    if(botBottom <= 30){
                        clearInterval(downTimeId);
                        botBottom = 30;
                        pixelBot.style.bottom = botBottom + 'px';
                        isJumping = false;
                    }
                    botBottom -= JumpSpeed;
                    pixelBot.style.bottom = botBottom + 'px';
                }, 20);
            }
            botBottom += JumpSpeed;
            currentJumpHeight += JumpSpeed;
            pixelBot.style.bottom = botBottom + px;
        }, 20);
    }
})