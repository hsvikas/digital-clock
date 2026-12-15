let hrs = document.getElementById("hrs");
let min = document.getElementById("min");
let sec = document.getElementById("sec");
let format = document.getElementById("format");
let box = document.getElementsByClassName("format")[0]
let clock  = document.getElementsByClassName("clock")[0]

// let btn = document.getElementsByTagName("button")[0]
let toggleBtn = document.getElementById("toggleBtn")
let st = document.getElementById('switchTheme')
let body = document.getElementsByTagName("body")[0]
let days = document.getElementById("days")

let weekdays = ["Sunday","monday","tuesday","wednesday","thursday","friday","saturday"]
let year = ["january","february","march","april","may","june","july","august","september","october","november","december"]

// console.log(hrs)
// console.log(min)
// console.log(sec)
let is24Hour = false;
let isDarkMode = false;

toggleBtn.addEventListener("click",()=>{
  is24Hour = !is24Hour
  if(is24Hour){
    toggleBtn.innerText="12 Hour Format"
  }else{
    toggleBtn.innerText="24 Hour Format"
  }
})

st.addEventListener("click",()=>{
  isDarkMode = !isDarkMode
  if(isDarkMode){
    body.style.backgroundColor = "Black"

    st.innerText = "Light Mode"
  }else{
    body.style.backgroundColor = "white"
    st.innerText = "Dark Mode"
  }
})


setInterval(() => {
  let date = new Date();

  let h = date.getHours();
  let m = date.getMinutes();
  let s = date.getSeconds();
  if(is24Hour){
    box.style.display = "none";
    hrs.innerText = h
    if(hrs.innerText < 10){
      hrs.innerText = `0${h}`;
      
    }
    
  }
  
  else {
    box.style.display = "flex"
    if (h > 12) {
    hrs.innerText = h-12;
    if(hrs.innerText > 12 || hrs.innerText < 10){
      hrs.innerText = `0${h-12}`;
    }
    format.innerText = "PM";
  }
  else if(h === 12){
    hrs.innerText = `${h}`;
    format.innerText = "PM";
  }
  else if(h===0){
    hrs.innerText = `${h+12}`
    format.innerText= "AM"
  }
  else{
    hrs.innerText = h
    if(hrs.innerText < 10){
      hrs.innerText = `0${h}`
    }
    format.innerText = "AM"
  }
      
  }

  if(m >= 0 && m<10){
    min.innerText = `0${m}`;
  }else{
    min.innerText = m;
  }

  if(s >= 0 && s<10){
    sec.innerText = `0${s}`;
  }else{
    sec.innerText = s;
  }
  

  days.innerText = `${weekdays[date.getDay()]}, ${date.getDate()} ${year[date.getMonth()]}  ${date.getFullYear()}`
}, 1000);
