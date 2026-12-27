
const pg1 =  document.getElementById("1");
const pg2 = document.getElementById("2");
const pg3 = document.getElementById("3");
const pg4 = document.getElementById("4");
const nextBtn = document.querySelector(".next");
const next2 = document.getElementById("next2");
const next3 = document.getElementById("next3");
let back=document.getElementById("back");
let back2=document.getElementById("back2");
let back3=document.getElementById("back3");

// changing sections
pg1.style.display = "block";
pg2.style.display = "none";
pg3.style.display = "none";
pg4.style.display = "none";

nextBtn.addEventListener("click", function showPg1() {
    pg1.style.display = "none";
    pg2.style.display = "block";
    pg3.style.display = "none";
    pg4.style.display = "none";
});
back.addEventListener("click",function goPg1(){
    pg1.style.display="block";
    pg2.style.display="none";
    pg3.style.display="none";
    pg4.style.display="none";
})

next2.addEventListener("click",function showCardio() {
    pg1.style.display = "none";
    pg2.style.display="none";
    pg3.style.display="block";
    pg4.style.display="none";
});

back2.addEventListener("click",function goPg2(){
    pg1.style.display="none";
    pg2.style.display="block";
    pg3.style.display="none";
    pg4.style.display="none";
})

next3.addEventListener("click",function showLastPg (){
    pg1.style.display="none";
    pg2.style.display="none";
    pg3.style.display="none";
    pg4.style.display="block";
})
back3.addEventListener("click",function goPg3(){
    pg1.style.display="none";
    pg2.style.display="none";
    pg3.style.display="block";
    pg4.style.display="none";
})