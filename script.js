let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

const laps = document.getElementById("laps");


// Start Function

startBtn.addEventListener("click", () => {

  if(timer !== null) return;

  timer = setInterval(updateTime, 1000);

});


// Pause Function

pauseBtn.addEventListener("click", () => {

  clearInterval(timer);

  timer = null;

});


// Reset Function

resetBtn.addEventListener("click", () => {

  clearInterval(timer);

  timer = null;

  seconds = 0;
  minutes = 0;
  hours = 0;

  display.innerHTML = "00 : 00 : 00";

  laps.innerHTML = "";

});


// Lap Function

lapBtn.addEventListener("click", () => {

  if(seconds === 0 && minutes === 0 && hours === 0){
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span>Lap</span>
    <span>${formatTime(hours)} : ${formatTime(minutes)} : ${formatTime(seconds)}</span>
  `;

  laps.prepend(li);

});


// Update Time

function updateTime(){

  seconds++;

  if(seconds == 60){

    seconds = 0;
    minutes++;

  }

  if(minutes == 60){

    minutes = 0;
    hours++;

  }

  display.innerHTML = `
    ${formatTime(hours)} : 
    ${formatTime(minutes)} : 
    ${formatTime(seconds)}
  `;
}


// Format Time

function formatTime(time){

  return time < 10 ? "0" + time : time;

}