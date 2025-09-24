import{addDoc,auth,collection,db,signInWithEmailAndPassword}from "./app.js"

 /*login  up*/

async function loginUser() {
  let email = document.getElementById("useremail").value;
  let pass  = document.getElementById("userpass").value;

  try {
    const loginUser = await signInWithEmailAndPassword(auth, email, pass);
    if (loginUser) {
      alert("You are Successfully logged in");
      window.location.href = "home.html";
    }
  } catch (error) {
    alert("User not found. Please Sign Up first.");
  }
}


const loginBTN = document.getElementById("loginBTN");
if (loginBTN) {
  loginBTN.addEventListener("click", loginUser);
}