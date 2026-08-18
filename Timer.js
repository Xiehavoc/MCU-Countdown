var targetDate = new Date("December 18, 2026 13:00:00");
var countDownDate = targetDate.getTime();

function padZero(num) {
  return String(num).padStart(2, "0");
}

var x = setInterval(function () {
  var now = new Date();
  var distance = countDownDate - now.getTime();

  if (distance <= 0) {
    clearInterval(x);
    document.querySelector(".countdown-container").innerHTML =
      "<p style='color: white; font-family: Rajdhani; font-size: 48px;'>DOOMSDAY!</p>";
    return;
  }

  // Calculate calendar months & remaining days
  var months =
    (targetDate.getFullYear() - now.getFullYear()) * 12 +
    (targetDate.getMonth() - now.getMonth());
  var projectedDate = new Date(now.getTime());
  projectedDate.setMonth(projectedDate.getMonth() + months);

  if (projectedDate > targetDate) {
    months--;
    projectedDate = new Date(now.getTime());
    projectedDate.setMonth(projectedDate.getMonth() + months);
  }

  var remainingTime = targetDate - projectedDate;
  var days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Populate individual elements
  document.getElementById("months").innerText = padZero(months);
  document.getElementById("days").innerText = padZero(days);
  document.getElementById("hours").innerText = padZero(hours);
  document.getElementById("minutes").innerText = padZero(minutes);
  document.getElementById("seconds").innerText = padZero(seconds);
}, 1000);
