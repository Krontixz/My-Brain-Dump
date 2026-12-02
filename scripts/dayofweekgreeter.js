function dayOfWeekGreeter() {
  const dayOfWeekInput = document.getElementById("daygreeterinput");
  let dayOfWeek = dayofweekinput.value.toUpperCase();
  switch (dayOfWeek) {
    case SUNDAY:
      alert("Ahh, Sunday. One day before dreaded school. Enjoy it while it lasts");
      break;
    case MONDAY:
      alert("NOOOOOO WE HAVE SCHOOOOOOL!! Oh wait P.E. yay");
      break;
    case TUESDAY:
      alert("My least favourite day of the week besides thursday.");
      break;
    case WENESDAY:
      alert("My favourite school day! Chicken Nuggets at school, P.E. Cookies. Idk what else. OH yea minimum days");
      break;
    case THURSDAY:
      alert("MY LEAST FAVOURITE DAY OF THE WEEK MUSIC I HATE MUSIC WE HAVE MUSIC TODAY.");
      break;
    case FRIDAY:
      alert("This day technically counts as a weekend cuz we get to play video games.");
      break;
    case SATURDAY:
      alert("AHH FIRST DAY OF WEEKEND YAAAAAYYYYYYYYYYY");
      break;
    default: 
      alert("That is not a day of the week genious");
  }
  }
}
  
