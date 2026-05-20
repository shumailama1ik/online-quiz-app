
var quizDb=[
    {
    q1:"Q 1:What is the full form of html?",
    opt1:"Hyper Text Markup Language",
    opt2:"Hyper To My Land",
    opt3:"Hello to My Laptop",
    opt4:"Hyper Text Mean Language",
    answer:"ans1"
    },
    {
    q1:"Q 2:What is the full form of CSS?",
    opt1:"Cascading Style Sheet",
    opt2:"Came something",
    opt3:"Cover style sheet",
    opt4:"Cascading Sort Sheet",
    answer:"ans1"
    },
    {
    q1:"Q 3:What is full form of JAVA",
    opt1:"Javascript",
    opt2:"JAVA",
    opt3:"Josnscript",
    opt4:"Javasheet",
    answer:"ans1"
    },
    {
    q1:"Q 4:What is the following is not a programming language",
    opt1:"C++",
    opt2:"Java",
    opt3:"English",
    opt4:"CSS",
    answer:"ans3"
    },
    {
    q1:"Q 5:What is the java use for?",
    opt1:"FrontEnd Web development",
    opt2:"Backend Web development",
    opt3:"Both",
    opt4:"None",
    answer:"ans1"
    }
]
var ques=document.querySelector("#ques");
var op1=document.querySelector("#op1");
var op2=document.querySelector("#op2");
var op3=document.querySelector("#op3");
var op4=document.querySelector("#op4");
var similar=document.querySelectorAll(".similar");
var btn=document.querySelector("#btn");
var box2=document.querySelector(".box2");

var count=0;
var marks=0;
function setter(){
    ques.innerText= quizDb[count].q1;
    op1.innerText= quizDb[count].opt1;
    op2.innerText= quizDb[count].opt2;
    op3.innerText= quizDb[count].opt3;
    op4.innerText= quizDb[count].opt4;
}
setter();

function selectMcq(){
    var store;
    similar.forEach((e)=>{
    if(e.checked){
    store = e.id;
    }
    })
    return store;
}
btn.addEventListener("click",()=>{
    var result= selectMcq();
    console.log(result);
    // if(!result){
    //     alert("Select an option first");
    //     return;
    // }
    if(result==quizDb[count].answer){
       marks++;
    }
    function next(){
      similar.forEach((e)=>{
        if(e.checked){
            count++;
        }
      })  
    }
    next();
    function deselect(){
        similar.forEach((v)=>{
         v.checked = false;
        })
    }
    deselect();
    if(count<quizDb.length){
       setter(); 
    }
    else{
       box2.innerHTML= `<h2>Your marks: ${marks} / ${quizDb.length} </h2>`  //template string
    }
})



