//month name based on choice
let choice=parseInt(prompt("Enter month number"))
let month;

switch(choice){
    case 1:
        month="January";
        break;
    case 2:
        month="feb";
        break;
    case 3:
        month="march";
        break;
    case 4:
        month="april";
        break;
    case 5:
        month="may";
        break;
    case 6:
        month="june";
        break;
    default :
        month="invalid month"

}


alert(month)