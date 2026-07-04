document.getElementById("heading 1").innerHTML="dom is awesome"
let p=document.getElementById("paragraph");
p.innerHTML="dom is easy to learn"
function addition(){
    let table=document.getElementById("table 1");
    let newrow=table.insertRow();
    let cell1=newrow.insertCell(0);
    let cell2=newrow.insertCell(1);
    let cell3=newrow.insertCell(2);
    cell1.innerHTML="24K61A4244";
    cell2.innerHTML="pavani";
    cell3.innerHTML=19;
}
addition();
    console.log(document)
