//12 hr = 360 degrees
//1 hr = 30 degrees
//x hr = 30 * x degrees
//1 min = 1/2 degrees
//y min = 1/2 * y degrees
//1 sec = 1/10 degrees
//z sec = 1/10 * z degrees
//m min = 6 * m degrees
//s secs = 6 * s degrees
let hr = document.getElementById('hour');
let min = document.getElementById('minute');
let sec = document.getElementById('second');

function displayTime() {
    let date = new Date();
    //getting hours, mins, secs from date
    let hh = date.getHours();
    let mm = date.getMinutes();
    let ss = date.getSeconds();

    let hRotation = 30 * hh + mm * 0.5;
    let mRotation = 6 * mm + ss * (1 / 10);
    let sRotation = 6 * ss;

    hr.style.transform = `rotate(${hRotation}deg)`;
    min.style.transform = `rotate(${mRotation}deg)`;
    sec.style.transform = `rotate(${sRotation}deg)`;

}

setInterval(displayTime, 1000);