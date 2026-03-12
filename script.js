 
let agriData = [];

fetch("agriculture_chatbot_2000_dataset.json")
.then(response => response.json())
.then(data => {
    agriData = data;
});
// =====================================
// ECOFARMASSIST MAIN SCRIPT
// =====================================


// ----------------------------
// LOGIN VALIDATION
// ----------------------------

function loginUser(){

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;

if(username=="" || password==""){

alert("Please enter username and password");
return false;

}

alert("Login successful");

// redirect
window.location="home.html";

}



// ----------------------------
// AI CROP RECOMMENDATION
// ----------------------------


function predictCrop(){

let soil = document.getElementById("soil").value;
let temp = document.getElementById("temp").value;
let rain = document.getElementById("rain").value;
let prev = document.getElementById("previousCrop").value;

let crop="";

if(soil=="Black Soil" && prev=="Rice")
crop="Cotton";

else if(soil=="Red Soil" && prev=="Groundnut")
crop="Maize";

else if(soil=="Sandy Soil" && rain>200)
crop="Watermelon";

else if(temp>30 && rain<100)
crop="Millet";

else
crop="Rice";

document.getElementById("result").innerHTML =
"Recommended Crop: "+crop;

}


// ----------------------------
// 3 YEAR WEATHER PREDICTION
// ----------------------------

function weatherPrediction(){

let weather = ["Sunny","Rainy","Cloudy","Storm"];

let result="Weather Prediction for Next 3 Years:<br>";

for(let i=1;i<=3;i++){

let random = weather[Math.floor(Math.random()*weather.length)];

result += "Year "+i+" : "+random+"<br>";

}

let weatherBox=document.getElementById("weatherResult");

if(weatherBox){

weatherBox.innerHTML=result;

}

}
// FUTURE WEATHER ALERT SYSTEM

function checkWeatherAlerts(){

navigator.geolocation.getCurrentPosition(function(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

let url = "https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&daily=rain_sum,temperature_2m_max,windspeed_10m_max&timezone=auto";

fetch(url)
.then(response => response.json())
.then(data => {

let rain = data.daily.rain_sum[0];
let temp = data.daily.temperature_2m_max[0];
let wind = data.daily.windspeed_10m_max[0];


// RAIN ALERT

if(rain > 20){
document.getElementById("rainAlert").innerHTML =
"🌧️ Heavy rain expected. Protect crops.";
}
else{
document.getElementById("rainAlert").innerHTML =
"No heavy rain expected.";
}


// DROUGHT ALERT

if(rain < 2 && temp > 35){
document.getElementById("droughtAlert").innerHTML =
"☀️ Drought risk. Increase irrigation.";
}
else{
document.getElementById("droughtAlert").innerHTML =
"No drought risk.";
}


// STORM ALERT

if(wind > 40){
document.getElementById("stormAlert").innerHTML =
"⛈️ Storm warning. Secure farm equipment.";
}
else{
document.getElementById("stormAlert").innerHTML =
"No storm risk.";
}

});

});

}


// ----------------------------
// REAL WEATHER API
// ----------------------------

function getWeather(){

let apiKey="YOUR_API_KEY";

let city="coimbatore";

let url="https://api.openweathermap.org/data/2.5/weather?q="+city+"&appid="+apiKey+"&units=metric";

fetch(url)

.then(response => response.json())

.then(data => {

document.getElementById("weatherCity").innerHTML="Location: "+data.name;

document.getElementById("weatherTemp").innerHTML="Temperature: "+data.main.temp+" °C";

document.getElementById("weatherCondition").innerHTML="Weather: "+data.weather[0].main;

})

.catch(error => {

console.log("Weather error",error);

});

}



// ----------------------------
// PRODUCT SEARCH
// ----------------------------

function searchProduct(){

let input = document.getElementById("search").value.toLowerCase();

let products = document.getElementsByClassName("product");

for(let i=0;i<products.length;i++){

let text = products[i].innerText.toLowerCase();

if(text.includes(input)){

products[i].style.display="block";

}
else{

products[i].style.display="none";

}

}

}



// ----------------------------
// SHOPPING CART
// ----------------------------

let cart=[];

function buyProduct(product){

cart.push(product);

alert(product+" added to cart");

updateCart();

}

function updateCart(){

let cartBox = document.getElementById("cart");

if(cartBox){

cartBox.innerHTML="Cart Items: "+cart.length;

}

}



// ----------------------------
// QUERY FORM
// ----------------------------

function submitQuery(){

let name = document.getElementById("qname").value;
let question = document.getElementById("question").value;

if(name=="" || question==""){

alert("Please fill all fields");
return false;

}

alert("Query submitted successfully");

}



// ----------------------------
// SAVE CUSTOMER DETAILS
// ----------------------------

function saveCustomer(){

let name = document.getElementById("cname").value;
let phone = document.getElementById("phone").value;
let address = document.getElementById("address").value;

if(name=="" || phone=="" || address==""){

alert("Please fill all fields");
return;

}

let customer={

name:name,
phone:phone,
address:address

};

localStorage.setItem("customer",JSON.stringify(customer));

alert("Customer details saved");

}



// ----------------------------
// LOAD CUSTOMER DATA
// ----------------------------

function loadCustomer(){

let data = localStorage.getItem("customer");

if(data){

let customer = JSON.parse(data);

if(document.getElementById("cname")){
document.getElementById("cname").value=customer.name;
}

if(document.getElementById("phone")){
document.getElementById("phone").value=customer.phone;
}

if(document.getElementById("address")){
document.getElementById("address").value=customer.address;
}

}

}



// ----------------------------
// FARMER TIPS
// ----------------------------

function showTip(){

let tips=[

"Use drip irrigation to save water",
"Test soil nutrients before planting",
"Use organic fertilizers",
"Rotate crops to maintain soil health",
"Monitor crops regularly for pests",
"Use greenhouse farming technology"

];

let random = tips[Math.floor(Math.random()*tips.length)];

let tipBox=document.getElementById("tip");

if(tipBox){

tipBox.innerHTML=random;

}
}

// ----------------------------
// PAGE LOAD FUNCTIONS
// ----------------------------

window.onload=function(){

showWelcome();

if(document.getElementById("tip")){
showTip();
}

if(document.getElementById("weatherResult")){
weatherPrediction();
}

if(document.getElementById("cname")){
loadCustomer();
}

}
function detectDisease(){

let diseases=[
"Leaf Spot",
"Powdery Mildew",
"Rust Disease",
"Healthy Plant",
"Bacterial Blight"
];

let random=diseases[Math.floor(Math.random()*diseases.length)];

document.getElementById("diseaseResult").innerHTML=
"Detected Disease: "+random;

}
function detectLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(showLocation);

}else{

alert("GPS not supported");

}

}

function showLocation(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

document.getElementById("location").innerHTML =
"Farm Location: " + lat + " , " + lon;

}
// ----------------------------
// AUTO SOIL DETECTION
// ----------------------------

function detectSoil(){

let soils = [
"Black Soil",
"Red Soil",
"Sandy Soil",
"Clay Soil"
];

let random = soils[Math.floor(Math.random()*soils.length)];

document.getElementById("soil").value = random;

document.getElementById("soilResult").innerHTML =
"Detected Soil Type: " + random;

}
// ----------------------------
// CROP YIELD PREDICTION
// ----------------------------

function predictYield(){

let soil = document.getElementById("soil").value;
let land = document.getElementById("land").value;

let yieldValue=0;

if(soil=="Black Soil")
yieldValue = land * 2.5;

else if(soil=="Red Soil")
yieldValue = land * 2.0;

else if(soil=="Clay Soil")
yieldValue = land * 3.0;

else
yieldValue = land * 1.8;

document.getElementById("yieldResult").innerHTML =
"Estimated Yield: "+yieldValue+" Tons";

}
function detectLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(function(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

document.getElementById("location").innerHTML =
"Farm Location: " + lat + ", " + lon;

getWeatherData(lat,lon);

});

}

}

function getWeatherData(lat,lon){

let apiKey="05b34e01b0e505c965237d646deec157";

let url="https://api.openweathermap.org/data/2.5/weather?lat="+lat+"&lon="+lon+"&appid="+apiKey+"&units=metric";

fetch(url)

.then(response => response.json())

.then(data => {

let temperature = data.main.temp;

let rainfall = 0;

if(data.rain){
rainfall = data.rain["1h"] || 0;
}

document.getElementById("temp").value = temperature + " °C";

document.getElementById("rain").value = rainfall + " mm";

});

}
// ----------------------------
// CHATBOT
// ----------------------------

function openChat(){

let chat=document.getElementById("chatBox");

if(chat.style.display==="none"){
chat.style.display="block";
}else{
chat.style.display="none";
}

}
function sendMessage(){

let input = document.getElementById("userInput");
let message = input.value.toLowerCase();

let chat = document.getElementById("chatMessages");

chat.innerHTML += "<p><b>You:</b> "+message+"</p>";

let reply = "Sorry, I don't know that yet.";

for(let i=0;i<agriData.length;i++){

let keys = agriData[i].keywords;

for(let j=0;j<keys.length;j++){

if(message.includes(keys[j])){
reply = agriData[i].answer;
break;
}

}

}

chat.innerHTML += "<p style='color:green'><b>EcoFarmAssist Bot:</b> "+reply+"</p>";

input.value="";
chat.scrollTop = chat.scrollHeight;

}
function checkWeatherAlerts(){

if(!navigator.geolocation){
alert("Geolocation not supported");
return;
}

navigator.geolocation.getCurrentPosition(function(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

let url = "https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&daily=rain_sum,temperature_2m_max,windspeed_10m_max&timezone=auto";

fetch(url)
.then(response => response.json())
.then(data => {

let rain = data.daily.rain_sum[0];
let temp = data.daily.temperature_2m_max[0];
let wind = data.daily.windspeed_10m_max[0];


// RAIN ALERT
if(rain > 20){
document.getElementById("rainAlert").innerHTML =
"🌧 Heavy rain expected tomorrow";
}
else{
document.getElementById("rainAlert").innerHTML =
"No heavy rain expected";
}


// DROUGHT ALERT
if(rain < 2 && temp > 35){
document.getElementById("droughtAlert").innerHTML =
"☀ Drought risk. Water crops";
}
else{
document.getElementById("droughtAlert").innerHTML =
"No drought risk";
}


// STORM ALERT
if(wind > 40){
document.getElementById("stormAlert").innerHTML =
"⛈ Storm warning. Secure crops";
}
else{
document.getElementById("stormAlert").innerHTML =
"No storm expected";
}

})

.catch(error=>{
console.log(error);
alert("Weather API error");
});

});

}
// ===== MOCK DATA / Replace with AJAX calls to your backend =====
let currentUser = { id: "u1", name: "Sangari", email: "sangari@example.com" };
let friends = [
    {id:"u2", name:"Friend 1", email:"friend1@example.com"},
    {id:"u3", name:"Friend 2", email:"friend2@example.com"}
];
let chatMessages = {}; // store messages by friendId
let posts = [];

// ==== PROFILE ====
document.getElementById("user-name").innerText = currentUser.name;

// ==== FRIENDS LIST ====
function loadFriends() {
    const list = document.getElementById("friends-list");
    list.innerHTML = "";
    friends.forEach(f => {
        const div = document.createElement("div");
        div.className = "friend";
        div.innerText = f.name;
        div.onclick = () => loadChat(f.id);
        list.appendChild(div);
    });
}

// Add a friend
function addFriend() {
    const email = document.getElementById("friend-email").value;
    if(!email) return alert("Enter an email");

    // Simulate backend friend addition
    const newFriend = {id:"u"+(friends.length+2), name: email.split("@")[0], email};
    friends.push(newFriend);
    loadFriends();
    alert("Friend added: "+email);

    document.getElementById("friend-email").value = "";
}

// ==== CHAT ====
let selectedFriend = null;

function loadChat(friendId) {
    selectedFriend = friends.find(f => f.id === friendId);
    const container = document.getElementById("chat-container");
    container.innerHTML = "";
    if(!chatMessages[friendId]) chatMessages[friendId] = [];
    chatMessages[friendId].forEach(msg => {
        const div = document.createElement("div");
        div.className = "chat-message " + (msg.sender===currentUser.id?"self":"other");
        div.innerText = msg.text;
        container.appendChild(div);
    });
    container.scrollTop = container.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById("chat-input");
    const text = input.value;
    if(!text || !selectedFriend) return;

    if(!chatMessages[selectedFriend.id]) chatMessages[selectedFriend.id] = [];
    chatMessages[selectedFriend.id].push({sender: currentUser.id, text});
    loadChat(selectedFriend.id);
    input.value = "";
}

// ==== POSTS / SUGGESTIONS ====
function addPost() {
    const input = document.getElementById("post-input");
    const text = input.value;
    if(!text) return;

    const post = {author: currentUser.name, text, time: new Date().toLocaleString()};
    posts.unshift(post);
    renderPosts();
    document.getElementById("post-input").value = "";
}

function renderPosts() {
    const container = document.getElementById("posts-container");
    container.innerHTML = "";
    posts.forEach(p => {
        const div = document.createElement("div");
        div.className = "post-card";
        div.innerHTML = `<p><strong>${p.author}</strong>: ${p.text}</p><small>${p.time}</small>`;
        container.appendChild(div);
    });
}

// ==== LOGOUT ====
function logout() {
    alert("Logging out...");
    // Replace this with your backend logout
    window.location.href = "login.html";
}

// ==== INITIAL LOAD ====
loadFriends();
renderPosts();