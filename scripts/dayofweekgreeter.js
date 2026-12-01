function dayOfWeekGreeter() {
  const dayOfWeekInput = document.getElementById("dayofweekinput");
  let dayOfWeek = dayofweekinput.value.toUpperCase();
  switch (dayOfWeek) {
    case SUNDAY:
      alert("Ahh, Sunday. One day before dreaded school. Enjoy it while it lasts");
      break;
  }
}
  
