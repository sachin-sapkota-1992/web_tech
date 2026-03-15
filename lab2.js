//if else for days

let day =parseInt(prompt("Enter your choice"))
let dayName;
if(day==1) dayName="sunday"
else if (day==2) dayName="monday"
else if (day==3) dayName="tuesday"
else if (day==4) dayName="wednesday"
else if (day==5) dayName="thrusday"
else if (day==6) dayName="friday"
else if (day==7) dayName="saturday"
else dayName="Invalid choice"

alert(dayName)