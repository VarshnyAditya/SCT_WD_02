var isStop = true;
var s = 0;
var m = 0;
var hr = 0;

function start()
{
    if(isStop = true)
    {
        isStop = false;
        timer();
    }
}
function stop()
{
    if(isStop = false)
    {
        isStop = true;
    }
}
function timer()
{
    if(isStop = false)
    {
        
        s++;
        time.innerHTML = s;
        setTimeout("timer()", 1000)
    }
}
function reset()
{
    if(isStop = false)
    {
        s = 0;
        m = 0;
        hr = 0;
    }
}