var isStop = true;
var s = 0;
var m = 0;
var hr = 0;

function start() {
    if (isStop == true) {
        isStop = false;
        timer();
    }
}
function timer() {
    if (isStop == false) {
        s = parseInt(s);
        m = parseInt(m);
        hr = parseInt(hr);
        s++;
        if (s == 60) {
            s = 0;
            m++;
        }
        if (m == 60) {
            m = 0;
            hr++;
        }
        let sec = s;
        let min = m;
        let hrs = hr;
        if (sec < 10) {
            sec = "0" + sec;
        }
        if (min < 10) {
            min = "00" + min;
        }
        if (hrs < 10) {
            hrs = "00" + hrs;
        }

        time.innerHTML = hrs + " : " + min + " : " + sec;
        setTimeout(timer, 1000)
    }
}
function stop() {
    if (isStop == false) {
        isStop = true;
    }
}
function reset() {
    isStop = true;
    s = 0;
    m = 0;
    hr = 0;
    time.innerHTML = "00 : 00 : 00";
}