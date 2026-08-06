async function convert(){

const file =
document.getElementById("file").files[0];


if(!file){

alert("Choose a file");
return;

}


let form =
new FormData();


form.append(
"file",
file
);


document.getElementById("status")
.innerHTML="Converting...";


let response =
await fetch("/convert",{

method:"POST",
body:form

});


let data =
await response.json();


if(data.url){

let link =
document.getElementById("download");

link.href=data.url;
link.style.display="block";

document.getElementById("status")
.innerHTML="Finished";

}

}