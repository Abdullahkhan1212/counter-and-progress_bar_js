let count = 10;
let int = setInterval(function () {
  if (count >= 1) {
      document.write(count + "<br>");
    count--;
  } else clearInterval(int);
}, 1000);
