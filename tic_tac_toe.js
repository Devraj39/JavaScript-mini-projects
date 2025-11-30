const box = document.querySelector(".box");
const boxes = document.querySelectorAll(".boxes");

let round=0,p1=0,p2 = 0;

let flag = true;
let gameover = false;
let winning = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
]

boxes.forEach(box => {
    box.addEventListener("click",function(){
        if(gameover===true) return
        if(this.innerText === ""){
            this.innerText = flag? "X":"O";
            flag = ! flag
        }
        setTimeout(checkwinner,10);
       
    })
})

function checkwinner(){
    
    for(let combo of winning){
        const [a,b,c] = combo;
        if(boxes[a].innerText!=="" &&
            boxes[a].innerText===boxes[b].innerText &&
            boxes[a].innerText===boxes[c].innerText
        ){
            gameover = false;
            boxes[a].innerText=="X" ? p1++:p2++;
            alert(`Player ${boxes[a].innerText} Wins`)

            if(round===10){
                alert(`X:${p1}: O${p2}`)
                if(p1>p2) alert(`X WIns`)
                else if(p1<p2) alert(`O wins`)
                round=0;p1=0;p2=0;
            }
            round++;
            boxes.forEach(box =>box.innerText="");
        }
    }
}
