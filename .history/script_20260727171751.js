let isStop = true;

let s = 0;
let m = 0;
let hr = 0;

let lapCount = 1;

const time = document.getElementById("time");
const laps = document.getElementById("laps");

function start(){

    if(isStop){

        isStop = false;

        time.classList.add("running");

        timer();
    }
}

function timer(){

    if(!isStop){

        s++;

        if(s==60){

            s=0;
            m++;
        }

        if(m==60){

            m=0;
            hr++;
        }

        let displayHr = hr < 10 ? "0"+hr : hr;
        let displayM = m < 10 ? "0"+m : m;
        let displayS = s < 10 ? "0"+s : s;

        time.innerHTML =
        displayHr+" : "+displayM+" : "+displayS;

        setTimeout(timer,1000);
    }
}

function stop(){

    isStop=true;

    time.classList.remove("running");
}

function reset(){

    isStop=true;

    hr=0;
    m=0;
    s=0;

    lapCount=1;

    time.innerHTML="00 : 00 : 00";

    laps.innerHTML="";

    time.classList.remove("running");
}

function lap(){

    if(isStop) return;

    const div=document.createElement("div");

    div.className="lap";

    div.innerHTML=
    `<span>Lap ${lapCount}</span>
     <span>${time.innerHTML}</span>`;

    laps.prepend(div);

    lapCount++;
}