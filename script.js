function converter(){
    let c,f;
    c=parseFloat(document.getElementById("txtcelcius").value);
    f=(c*9/5)+32;
    resultado.innerHTML=f;
    
}