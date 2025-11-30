const inc = document.getElementById("inc");
const reset = document.getElementById("reset");
const dec = document.getElementById("dec");
const label = document.getElementById("countlabel");
let count = 0;



inc.onclick=function(){
    count++;
    label.innerText = count;
}
reset.onclick=function(){
    count = 0;
    label.innerText = count;
}
dec.onclick=function(){
    count--;
    label.innerText = count;
}
