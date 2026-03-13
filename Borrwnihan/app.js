
let equipments = JSON.parse(localStorage.getItem("equipments")) || [];
let requests = JSON.parse(localStorage.getItem("requests")) || [];

function signup(){

let user = document.getElementById("signupUser").value;
let pass = document.getElementById("signupPass").value;

localStorage.setItem("user", user);
localStorage.setItem("pass", pass);

alert("Account created!");
window.location="login.html";

}

function login(){

let user = document.getElementById("loginUser").value;
let pass = document.getElementById("loginPass").value;

if(user === localStorage.getItem("user") && pass === localStorage.getItem("pass")){
window.location="dashboard.html";
}
else{
alert("Wrong login");
}

}

function logout(){
window.location="index.html";
}

function addEquipment(){

let name=document.getElementById("equipName").value;
let desc=document.getElementById("equipDesc").value;

equipments.push({name,desc});

localStorage.setItem("equipments",JSON.stringify(equipments));

displayEquipments();
}

function displayEquipments(){

let container=document.getElementById("equipmentList");
if(!container) return;

container.innerHTML="";

equipments.forEach((e,i)=>{

container.innerHTML+=`
<div class="card">
<h4>${e.name}</h4>
<p>${e.desc}</p>
<button onclick="requestBorrow(${i})">Request Borrow</button>
</div>
`;

});

}

function requestBorrow(i){

requests.push(equipments[i]);

localStorage.setItem("requests",JSON.stringify(requests));

displayRequests();

alert("Borrow request sent");

}

function displayRequests(){

let container=document.getElementById("requestList");
if(!container) return;

container.innerHTML="";

requests.forEach((r,i)=>{

container.innerHTML+=`
<div class="card">
<h4>${r.name}</h4>
<p>${r.desc}</p>
<button onclick="acceptRequest(${i})">Accept</button>
</div>
`;

});

}

function acceptRequest(i){

requests.splice(i,1);
localStorage.setItem("requests",JSON.stringify(requests));

displayRequests();

alert("Borrow request accepted");

}

displayEquipments();
displayRequests();