let hagrid = document.getElementById("hagrid");
let hagrids = document.querySelector("slika1");
let harry = document.getElementById("harry");
let harrys = document.querySelector("slika2");
let hermiona = document.getElementById("hermiona");
let hermionas = document.querySelector("slika3");
let ron = document.getElementById("ron");
let rons = document.querySelector("slika4");

hagrids.addEventListener("dblclick",function(){
    if(hagrid.style.display=="none")
    {
        hagrid.style.display ="inline-block";
    }else{
        hagrid.style.display ="none";
    }
})
