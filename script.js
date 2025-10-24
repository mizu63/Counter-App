counter = 0;
 let mizu=document.getElementById("counter")

document.getElementById("id1")
.addEventListener("click", function() {
   counter++;
   mizu.innerText = counter;
});

document.getElementById("id3")
.addEventListener("click", function() {
   counter--;
   mizu.innerText = counter;
});


document.getElementById("id5")
.addEventListener("click",function(){
    counter= 0;
    mizu.innerText = counter;

});
