let count = 3;
const el = document.getElementById("countdown");
const timer = setInterval(() => {
    count--;
    if(count > 0) {
        el.textContent = count;
    } else {
        clearInterval(timer);
        window.location.href = "hpbd.html";
    }
}, 1000)