let x=document.getElementById("sq1")
 x.addEventListener("mouseenter",function(){
    let r = Math.floor(Math.random()*100)
    x.innerHTML =  `<h1>${r}</h1>`;
 })
 x.addEventListener("mouseleave",function(){
    x. innerHTML=`<h1>1</h1>`;
 })
//2box
 let y = document.getElementById("sq2")
 clr="red";
 y.addEventListener("mouseenter",function(){
     
     if(clr=="red"){
        y.style.backgroundColor="red";
        clr="blue";
     }
     else if(clr=="blue"){
        y.style.backgroundColor="blue";
        clr="green";
     }
     else {
        y.style.backgroundColor="green";
        clr="red";
     }   
 })
 y.addEventListener("mouseleave",function(){
     y.style.backgroundColor="white"
 })
 //3rd box
 let z = document.getElementById("sq3")
 z.addEventListener("mouseenter",function(){
    let r=Math.floor(Math.random()*256);
    let s=Math.floor(Math.random()*256);
    let t=Math.floor(Math.random()*256);
     
    z.style.backgroundColor=`rgb(${r},${s},${t})`
     
})
z.addEventListener("mouseleave",function(){
    z.style.backgroundColor="white"
})
//box 4
let a = document.getElementById("sq4")
 a.addEventListener("click",function(){
    let r=Math.floor(Math.random()*256);
    // let s=Math.floor(Math.random()*256);
    // let t=Math.floor(Math.random()*256);
     
    x.style.backgroundColor=` rgb( ${r},100,50)`
    y.style.backgroundColor= `rgb(50,${r},100)`
    z.style.backgroundColor=` rgb(100,50,${r})`
     
})
a.addEventListener("mouseleave",function(){
    x.style.backgroundColor="white"
    y.style.backgroundColor="white"
    z.style.backgroundColor="white"
})