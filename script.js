

const gift = document.getElementById("gift");

const cakeBox = document.getElementById("cakeBox");

const flame = document.getElementById("flame");

const letter = document.getElementById("letter");

const container = document.querySelector(".container");




cakeBox.style.display = "none";

letter.style.display = "none";



gift.addEventListener("click",()=>{


    // Gift animation

    gift.innerHTML = "🎁✨";


    gift.style.transform =
    "scale(1.3) rotate(10deg)";



    createConfetti();

    createSparkles();




    setTimeout(()=>{


        cakeBox.style.display="block";


        cakeBox.classList.add("show");



        gift.style.transform =
        "scale(1)";



    },700);



});



flame.addEventListener("click",()=>{


    // Remove flame

    flame.style.opacity="0";


    flame.style.animation="none";


    flame.style.pointerEvents="none";



    createHeartExplosion();


    createConfetti();




    setTimeout(()=>{


        // Show birthday letter

        letter.style.display="block";


        letter.classList.add("show");



        createFloatingHearts();

        createSparkles();



    },1000);



});



function createConfetti(){


    for(let i=0;i<80;i++){



        let confetti =
        document.createElement("div");



        confetti.className="confetti";



        confetti.style.left =
        Math.random()*100+"vw";



        confetti.style.background =
        randomColor();



        confetti.style.animationDuration =

        (3 + Math.random()*4)+"s";



        document.body.appendChild(confetti);



        setTimeout(()=>{


            confetti.remove();


        },7000);



    }


}






function randomColor(){


    let colors=[

        "#ff4d88",
        "#ffd166",
        "#ffffff",
        "#9d7bff",
        "#7cf5ff"

    ];



    return colors[
        Math.floor(Math.random()*colors.length)
    ];



}



function createHeartExplosion(){



    for(let i=0;i<25;i++){



        let heart =
        document.createElement("div");



        heart.innerHTML="❤️";



        heart.style.position="fixed";


        heart.style.left="50%";


        heart.style.top="50%";


        heart.style.fontSize=

        (20+Math.random()*30)+"px";



        heart.style.transition="1s";



        document.body.appendChild(heart);




        setTimeout(()=>{


            heart.style.transform=

            `
            translate(
            ${(Math.random()-0.5)*400}px,
            ${(Math.random()-0.5)*400}px
            )
            scale(2)
            `;



            heart.style.opacity="0";



        },50);




        setTimeout(()=>{


            heart.remove();


        },1200);



    }


}



function createFloatingHearts(){



    for(let i=0;i<35;i++){



        let heart =
        document.createElement("div");



        heart.className="floating-heart";


        heart.innerHTML="💗";



        heart.style.left =

        Math.random()*100+"vw";



        heart.style.fontSize =

        (15+Math.random()*30)+"px";



        heart.style.animationDuration =

        (5+Math.random()*5)+"s";



        document.body.appendChild(heart);




        setTimeout(()=>{


            heart.remove();


        },10000);



    }


}



function createSparkles(){



    for(let i=0;i<30;i++){



        let sparkle =
        document.createElement("div");



        sparkle.className="sparkle";


        sparkle.innerHTML="✨";



        sparkle.style.left =

        Math.random()*100+"%";



        sparkle.style.top =

        Math.random()*100+"%";



        container.appendChild(sparkle);



        setTimeout(()=>{


            sparkle.remove();


        },1500);



    }


}



setInterval(()=>{


    let heart =
    document.createElement("div");



    heart.className="floating-heart";


    heart.innerHTML="💖";



    heart.style.left =

    Math.random()*100+"vw";



    heart.style.fontSize =

    (15+Math.random()*20)+"px";



    document.body.appendChild(heart);



    setTimeout(()=>{


        heart.remove();


    },10000);



},1500);






console.log(
"🎂 Birthday Website Ready ❤️"
);