let alarmTime = null;
let alarmSound = new Audio("https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3");

function updateClock() {

    let now = new Date();

    let hours = now.getHours().toString().padStart(2,'0');
    let minutes = now.getMinutes().toString().padStart(2,'0');
    let seconds = now.getSeconds().toString().padStart(2,'0');

    let currentTime = hours + ":" + minutes + ":" + seconds;

    document.getElementById("clock").innerText = currentTime;

    if(alarmTime === hours + ":" + minutes){
        alarmSound.play();
        alert("⏰ Alarm Ringing!");
        alarmTime = null;
    }

}

setInterval(updateClock,1000);

function setAlarm(){

    let input = document.getElementById("alarmTime").value;

    if(input === ""){
        alert("Please select alarm time");
        return;
    }

    alarmTime = input;

    document.getElementById("status").innerText = "Alarm set for " + alarmTime;
}