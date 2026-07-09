function openLetter(){

document.getElementById("envelopeScreen").style.display="none";

document.getElementById("proposalCard").style.display="block";

}
const noBtn = document.getElementById("noBtn");


function moveNoButton(){

    let x = Math.random() * (window.innerWidth - 150);
    let y = Math.random() * (window.innerHeight - 100);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

}


// When mouse goes near NO button
noBtn.addEventListener("mouseover", moveNoButton);


// If she somehow clicks it
noBtn.addEventListener("click", moveNoButton);



function yesClick(){

    document.getElementById("response").innerHTML = `

    <h2>🥹❤️</h2>

    <p>
    You just made me the happiest person ever 💕
    <br><br>
    I promise to make you smile,
    support you,
    annoy you a little 😜,
    and love you forever ❤️
    </p>

    <h1>
    I Love You 💖
    </h1>

    `;


    createHearts();

}

function createHearts(){

    for(let i=0;i<100;i++){

        const heart=document.createElement("div");

        heart.className="floating-heart";

        heart.innerHTML=Math.random()>0.5?"❤️":"💖";

        heart.style.left=Math.random()*100+"vw";

        heart.style.bottom="-50px";

        heart.style.fontSize=(20+Math.random()*30)+"px";

        heart.style.animationDuration=(3+Math.random()*3)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },6000);

    }

}

