var isStop = true;
var s = 0;
var m = 0;
var hr = 0;

function start()
{
    if(isStop == true)
    {
        isStop = false;
        timer();
    }
}
function timer()
{
    if(isStop == false)
        {
            s = parseInt(s);
            m = parseInt(m);
            h = parseInt(h);
            s++;
            if (s == 60) {
                s = 0;
                m++;
            }
            if (m == 60) {
            m = 0;
            hr++;
        }
        if(s<0)
            {
                s = "0" + s;
            }
            if(m<0)
                {
                    m = "0" + m;
                }
                if(hr<0)
                    {
                        hr = "0" + hr;
                    }
                    
                    time.innerHTML = hr + " : " + m + " : " + s;
                    setTimeout("timer()", 1000)
                }
            }
            function stop()
            {
                if(isStop == false)
                {
                    isStop = true;
                }
            }
function reset()
{
    isStop = true;
    s = 0;
    m = 0;
    hr = 0;
    time.innerHTML = "00 : 00 : 00";
}