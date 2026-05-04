// DOM manipulation variables
const name = document.getElementById("inputname");
const age = document.getElementById("inputage");
const button = document.getElementById("submit");
const table = document.getElementById("table");
const size = document.getElementById("quantity");
const form = document.getElementById("forms");
//two variables where it stores names and ages
let studentinformation = [];

//runs the logic, everytime it was clicked
button.addEventListener("click",()=>{
    if(validateInput()){
        storeData();
        displayinformation();
        displaysize();

    }
    form.reset();
    
})
/* check the name and the age if it has input and also check for the age if its less than 16 years old */
function validateInput(){
   if (name.value.trim()=== ""&& age.value.trim()===""){
    alert ("age and name field is required")
        return false;}
   
    if(name.value.trim() === "") {
        alert ("name field is required")
        return false;
    }
    if(age.value.trim() === "") {
        alert ("age field is required")
        return false;
    }
    if (age.value<16){
        alert("Student must be at least 16 years old");
        return false;}
        return true;}
        
   

// function where it stores the data into their specific array
function storeData(){
    studentinformation.push({name:name.value, age:age.value});
}
//rewrite table body then display another data
function displayinformation(){
    const rows = studentinformation.map((info)=>`
    <tr>
        <td> ${info.name}</td>  
        <td> ${info.age}</td>
    </tr>
   ` ).join('');
    table.innerHTML = rows;
}
// get the total size then display how many student are there
    function displaysize() {
        size.innerText = `The total number of students: ${studentinformation.length}`;
    }
