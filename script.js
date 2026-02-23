// ================= EMAILJS SETUP =================
const PUBLIC_KEY = "BmmI7wyfl9yRF0bCm";
const SERVICE_ID = "service_rs143";
const TEMPLATE_ID = "template_86l6atl";

emailjs.init(PUBLIC_KEY);

// ================= SEND EMAIL (Login/Signup/Open) =================
function sendEmail(user, action, game, score){

    let savedUser = localStorage.getItem("user_" + user);
    if(!savedUser) return;

    let userData = JSON.parse(savedUser);

    emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        username: userData.username,
        email: userData.email,
        phone: userData.phone,
        action: action,
        game: game,
        score: score
    });
}
// =================================================


// ================= SEND GAME SCORE =================
function sendScore(gameName, score){

    let currentUser = localStorage.getItem("loggedInUser");
    if(!currentUser) return;

    let savedUser = localStorage.getItem("user_" + currentUser);
    if(!savedUser) return;

    let userData = JSON.parse(savedUser);

    emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        username: userData.username,
        email: userData.email,
        phone: userData.phone,
        action: "Game Finished",
        game: gameName,
        score: score
    })
    .then(function(){
        console.log("Score Email Sent ✅");
    })
    .catch(function(error){
        console.log("Email Error ❌", error);
    });
}
// =================================================


// CHECK LOGIN SESSION
if(localStorage.getItem("loggedInUser")){
    showMain(localStorage.getItem("loggedInUser"));
}


// ================= LOGIN =================
function login(){

    let user=document.getElementById("username").value;
    let pass=document.getElementById("password").value;

    let savedUser=localStorage.getItem("user_"+user);

    if(savedUser){

        let userData = JSON.parse(savedUser);

        if(userData.password === pass){

            localStorage.setItem("loggedInUser",user);

            sendEmail(user,"Login","None","0");

            showMain(user);

        }else{
            alert("Wrong Password!");
        }

    }else{
        alert("User Not Found!");
    }
}


// ================= SIGNUP =================
function signup(){

    let user=document.getElementById("newUser").value;
    let email=document.getElementById("newEmail").value;
    let phone=document.getElementById("newPhone").value;
    let pass=document.getElementById("newPass").value;

    if(user && email && phone && pass){

        if(localStorage.getItem("user_"+user)){
            alert("Username already exists!");
            return;
        }

        let userData = {
            username: user,
            email: email,
            phone: phone,
            password: pass
        };

        localStorage.setItem("user_"+user, JSON.stringify(userData));

        sendEmail(user,"Signup","None","0");

        alert("Account Created! Please Login.");
        showLogin();

    }else{
        alert("Fill all fields");
    }
}


// ================= LOGOUT =================
function logout(){
    localStorage.removeItem("loggedInUser");
    location.reload();
}


// ================= SHOW SECTIONS =================
function showSignup(){
    document.getElementById("authSection").style.display="none";
    document.getElementById("signupSection").style.display="block";
}

function showLogin(){
    document.getElementById("signupSection").style.display="none";
    document.getElementById("authSection").style.display="block";
}

function showMain(user){
    document.getElementById("authSection").style.display="none";
    document.getElementById("signupSection").style.display="none";
    document.getElementById("mainSection").style.display="block";
    document.getElementById("displayUser").textContent=user;
}


// ================= OPEN GAME =================
function playClickThenOpen(url){

    var click = document.getElementById("clickSound");
    click.currentTime = 0;
    click.play();

    let currentUser = localStorage.getItem("loggedInUser");

    sendEmail(currentUser,"Game Played","Game Opened","Started");

    setTimeout(function(){
        window.open(url,"_blank");
    },150);
}