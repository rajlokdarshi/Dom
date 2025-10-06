function myfucntion(){
    var x=document.getElementById("LoginForm").elements.length;
    var y=document.getElementById("LoginForm").elements[0].value;
    
    document.getElementById("display").innerHTML="X "+x+" Y "+ y;
    const para= document.createElement("p");
    para.innerText="This is paragraph creted by DOM";
    document.body.append(para)

}