const input = document.querySelector("#input");
const output = document.querySelector("#output");
const btn = document.querySelector("#btn");
const chances = document.querySelector("#chances");
const reset = document.querySelector("#reset");

let num = Math.floor(Math.random()*100)+1;
let guesses = 5;



btn.addEventListener("click",function(){
    guesses--;
    if(guesses===0){
        
        output.innerHTML = "game Over"
        chances.innerHTML = `${5-guesses}/5`;
        btn.disabled = true;
    }

    else{

        if(Number(input.value)===num){
            output.innerHTML = "Correct Guess";
            btn.disabled = true;
        }
        else if(Number(input.value)>num){
            output.innerHTML = "Try Guessing a lower number ";
        }
        else {
            output.innerHTML = "Try Guessing a higher number ";
        }
        chances.innerHTML = `${5-guesses}/5`;
    }

    

    
})
    

reset.addEventListener("click",function(){
    guesses = 5;
    chances.innerHTML = `${5-guesses}/5`;
    btn.disabled = false;
    num = Math.floor(Math.random()*100)+1;
    output.innerHTML = "";
})

console.log(num);

