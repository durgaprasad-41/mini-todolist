const input=document.getElementById("input");
const button=document.getElementById("button");
const ul=document.getElementById("ul");
button.onclick=function(){
    let content=input.value;
    if(content===""){
        alert("Please Enter the content")
        return;
    }
    let li=document.createElement("li");
    li.innerText=content;
    let del=document.createElement("button");
    del.innerText="Delete";
    del.onclick = function () {
        ul.removeChild(li);
    };
    li.appendChild(del);
    ul.appendChild(li);
    input.value="";
}
