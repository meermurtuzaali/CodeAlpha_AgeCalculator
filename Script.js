function calculateAge() {
  const dobInput = document.getElementById("dob").value;

  if (!dobInput) {
    document.getElementById("result").innerHTML =
      "⚠ Please enter your date of birth!";
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    const prevMonthDays = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();
    days += prevMonthDays;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById(
    "result"
  ).innerHTML = `🎉 Your Age is <br> <strong>${years}</strong> Years <strong>${months}</strong> Months <strong>${days}</strong> Days`;
}
