let strbtn=document.getElementById("startBtn");
let bar=document.querySelector(".bar");
let perc=document.querySelector(".status");
let h3=document.querySelector("h3");
seconds=3;

strbtn.addEventListener("click",function(){
      strbtn.disabled = true;
  var progress=0;
let interval= setInterval(function(){
    
    if (progress<=99){
        progress++;
        bar.style.width=`${progress}%`;
        perc.textContent=`${progress}%`;
    }else{
        h3.textContent="file is downloded.";
        clearInterval(interval);
    }
    },(seconds *1000) / 100)
    
});

    

// Chat GPT code my code are also same working fine.

// let strbtn = document.getElementById("startBtn");
// let bar = document.getElementById("bar");
// let perc = document.getElementById("status");
// let h3 = document.querySelector("h3");

// let seconds = 3;
// let interval = null;

// strbtn.addEventListener("click", function () {
//   // ✅ Button disable after first click
//   strbtn.disabled = true;

//   let progress = 0;
//   bar.style.width = "0%";
//   perc.textContent = "0%";
//   h3.textContent = "Downloading...";

//   interval = setInterval(function () {
//     if (progress < 100) {
//       progress++;
//       bar.style.width = progress + "%";
//       perc.textContent = progress + "%";
//     } else {
//       h3.textContent = "✅ File is downloaded.";
//       clearInterval(interval);
//       interval = null;
//     }
//   }, (seconds * 1000) / 100);
// });
