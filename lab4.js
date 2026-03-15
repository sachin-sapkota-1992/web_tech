//week name based on choice

let day =parseInt(prompt("Enter your choice"))
let dayName;

switch (day) {
  case 1:
    dayName = "sunday";
    break;
  case 2:
    dayName = "monday";
    break;
  case 3:
    dayName = "tuesday";
    break;
  case 4:
    dayName = "wednesday";
    break;
  case 5:
    dayName = "thrusday";
    break;
  case 6:
    dayName = "friday";
    break;
      case 7:
    dayName = "saturday";
    break;
    default:
        dayName="invalid day"
}

alert(dayName)