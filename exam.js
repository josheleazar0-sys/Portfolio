const quizs = document.getElementById("quiz");
const midtermss = document.getElementById("midterm");
const finalss = document.getElementById("final");
const form = document.getElementById("forms");
const button = document.getElementById("calculate");
const buttons = document.getElementById("reset");
//this part stores the input 
let finalGrade =[];


buttons.addEventListener("click",()=>{
    form.reset();
    })

button.addEventListener("click",()=>{
    if(calculateFinalGrade()){
        checkmissing();
        getFeedback();
        storeData();   

    }
    
})
function calculateFinalGrade(){
    2
        
}

function checkmissing(){
if (quizs.value.trim()=== ""&& midtermss.value.trim()===""&& finalss.value.trim()==="" ){
    alert ("all fields must be filled")
        return false;}
}
function getFeedback(){
    if(average>= 90){
        alert("Exellent")
    }
   else if(average>=75){
        alert("Passing")
    }
    if(average<75){
        alert("Needs Improvement")
    }
}


function storeData(){
    finalGrade.push({quizs:quizs.value,midtermss:midtermss.value,finalss:finalss.value});
}

