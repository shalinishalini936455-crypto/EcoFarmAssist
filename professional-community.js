// ===== MOCK DATA =====
let currentUser = { id: "u1", name: "Sangari", email: "sangari@example.com" };
let friends = [
    {id:"u2", name:"Friend 1", email:"friend1@example.com"},
    {id:"u3", name:"Friend 2", email:"friend2@example.com"}
];
let chatMessages = {};
let posts = [];

// ===== PROFILE =====
document.getElementById("user-name").innerText = currentUser.name;

// ===== FRIENDS =====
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

function addFriend() {
    const email = document.getElementById("friend-email").value;
    if(!email) return alert("Enter an email");

    const newFriend = {id:"u"+(friends.length+2), name: email.split("@")[0], email};
    friends.push(newFriend);
    loadFriends();
    alert("Friend added: "+email);
    document.getElementById("friend-email").value = "";
}

// ===== CHAT =====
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
    input.value="";
}

// ===== POSTS =====
function addPost() {
    const input = document.getElementById("post-input");
    const text = input.value;
    if(!text) return;

    const post = {author: currentUser.name, text, time: new Date().toLocaleString()};
    posts.unshift(post);
    renderPosts();
    input.value="";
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

// ===== LOGOUT =====
function logout() {
    alert("Logging out...");
    window.location.href="login.html";
}

// ===== INITIAL LOAD =====
loadFriends();
renderPosts();