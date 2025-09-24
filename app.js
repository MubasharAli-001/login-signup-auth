
 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
  import { getFirestore,collection, addDoc,getDocs} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
  import { getAuth ,createUserWithEmailAndPassword,signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
  
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDI8VHYlQAqgRUgaiIK1GSFiq1q6OALGJ8",
    authDomain: "web-development-2-e36da.firebaseapp.com",
    projectId: "web-development-2-e36da",
    storageBucket: "web-development-2-e36da.firebasestorage.app",
    messagingSenderId: "936298044531",
    appId: "1:936298044531:web:fb244141936eceba021e06"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app)
  const auth =getAuth(app)
//   checking page
const addUser = async (name, email,pass ) => {
  try {
    const userObj = {
      name,
      email,
      pass,
    };
    const addUserDoc = await addDoc(collection(db, "users"), userObj);
    console.log("addUserDoc", addUserDoc);
  } catch (error) {
    console.log("error", error);
  }
};

const signupFunc = async (ele) => {
  try {
    ele.preventDefault();

    const signupName = document.getElementById("signupusername").value;
    const signupEmail = document.getElementById("signupuseremail").value;
    const signupPassword = document.getElementById("signupuserpass").value;
    const confirmPassword = document.getElementById("signupconfpass").value;

    if (signupPassword !== confirmPassword) {
      alert("Password and Confirm Password doesn't match...!");
      return;
    }
    const signupUser = await createUserWithEmailAndPassword(
      auth,
      signupEmail,
      signupPassword
    );

    if (signupUser) {
      await addUser(signupName, signupEmail, signupPassword);
    }

    alert("you are Successfully Signed up");
     window.location.href = "index.html";
  } catch (error) {
    console.log("error", error.code);
  }
};
const signupbtn = document.getElementById("signup");
if (signupbtn) {
  signupbtn.addEventListener("click",signupFunc);
}


 


export{addDoc,auth,collection,db,signInWithEmailAndPassword}



