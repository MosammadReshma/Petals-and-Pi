
const pg1 =  document.getElementById("1");
const pg2 = document.getElementById("2");
const pg3 = document.getElementById("3");
const nextBtn = document.querySelector(".next");
const next2 = document.getElementById("next2");
let back=document.getElementById("back");
let back2=document.getElementById("back2");
const rangeInputs = document.querySelectorAll('.Rose input[type="range"], .heart input[type="range"]');

// changing sections
pg1.style.display = "block";
pg2.style.display = "none";
pg3.style.display = "none";

nextBtn.addEventListener("click", function showPg1() {
    pg1.style.display = "none";
    pg2.style.display = "block";
    pg3.style.display = "none";
});
back.addEventListener("click",function goPg1(){
    pg1.style.display="block";
    pg2.style.display="none";
    pg3.style.display="none";
})

next2.addEventListener("click",function showCardio() {
    pg1.style.display = "none";
    pg2.style.display="none";
    pg3.style.display="block";
});
back2.addEventListener("click",function goPg2(){
    pg1.style.display="none";
    pg2.style.display="block";
    pg3.style.display="none";
})

// flower graph
rangeInputs.forEach((input) => {
    const output = document.querySelector(`output[for="${input.id}"]`);
    if (!input.value) {
        input.value = input.id === "petal" ? "3" : "5";
    }
    output.textContent = input.value;

    input.addEventListener("input", () => {
        output.textContent = input.value;
    });
});
const graph = Desmos.GraphingCalculator(
    document.querySelector(".hrtgraph")
);


graph.setExpression({
    id: "heart",
    latex: "r=1-\\sin(\\theta)",
    color: "#CD9FA0"
});


const flowerGraph = Desmos.GraphingCalculator(
    document.querySelector(".flwrgraph")
);

flowerGraph.setExpression({
    id: "rose",
    latex: "r=3\\cos(5\\theta)"
});

const len = document.getElementById("len");
const petal = document.getElementById("petal");

function changeFlowerSize() {
    const petalsize = len.value;
    let size = petalsize * 2;
    const petalCount = petal.value;
    const n = petalCount % 2 === 0
        ? petalCount / 2
        : petalCount;


    flowerGraph.setExpression({
        id: "rose",
        latex: `r=${size}\\cos(${n}\\theta)`
    });

}

len.addEventListener("input", changeFlowerSize);
changeFlowerSize();

function changePetalNo() {
    const petalNo = petal.value;
    const n = petalNo % 2 === 0
      ? petalNo / 2
      : petalNo;

    flowerGraph.setExpression({
        id: "rose",
        latex: `r=${len.value*2}\\cos(${n}\\theta)`
    });
}
petal.addEventListener("input", changePetalNo);
changePetalNo();

const color = document.getElementById("color");
function changeColor() {
    const colorValue = color.value;
    flowerGraph.setExpression({
        id: "rose",
        color: colorValue
    });
}
color.addEventListener("input", changeColor);
changeColor();

// heart graph
const curve = document.getElementById("curve");
const Hrtsize = document.getElementById("size");

function updateHeart() {
    const curveVal = curve.value;
    const sizeVal = Hrtsize.value;
    graph.setExpression({
        id: "heart",
        latex: `r=${sizeVal}(1-${curveVal}\\sin(\\theta))`,
        color: "#d00001"
    });
}

curve.addEventListener("input", updateHeart);
Hrtsize.addEventListener("input", updateHeart);
updateHeart();