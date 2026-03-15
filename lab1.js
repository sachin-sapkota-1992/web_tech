//odd even

let input=prompt("Enter a number")
input=parseInt(input)

if(input){
    if(input%2==0) alert(input+" is even")
    else alert(input+" is odd")
}
else{
    alert("input is needed")
}