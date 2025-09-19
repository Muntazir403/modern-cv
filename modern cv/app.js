let my_picture = document.getElementById("my_pic")
let showImage_btn = document.getElementById("showImage_btn")
function showImage() {
    if (showImage_btn.innerText === "Show Image") {
        my_pic.style.display = "block";
        showImage_btn.innerText = "Hide Image";
    } else {
        my_pic.style.display = "none";
        showImage_btn.innerText = "Show Image";
    }
}
let my_skills = document.getElementById("my_skills")
let showSkills_btn = document.getElementById("showSkills_btn")
function showSkills() {
  if (showSkills_btn.innerText === "Show Skills") {
    my_skills.style.display = "block";
    showSkills_btn.innerText = "Hide Skills";
  } else {
    my_skills.style.display = "none";
    showSkills_btn.innerText = "Show Skills";
  }
}
let show_About = document.getElementById("show_About")
let About_btn = document.getElementById("About_btn")
function showAbout() {
  if (About_btn.innerText === "Show About") {
    show_About.style.display = "block";
    About_btn.innerText = "Hide About";
  } else {
    show_About.style.display = "none";
    About_btn.innerText = "Show About";
  }
}

let profile_para = document.getElementById("profile_para")
let profile_btn = document.getElementById("profile_btn")
function showProfile() {
  if (profile_btn.innerText === "Show Profile") {
    profile_para.style.display = "block";
    profile_btn.innerText = "Hide Profile";
  } else {
    profile_para.style.display = "none";
    profile_btn.innerText = "Show Profile";
  } 
}
let form = document.getElementById("form");
let form_btn = document.getElementById("form_btn");

form.style.display = "none";

function showForm() {
  if (form_btn.innerText === "Show Form") {
    form.style.display = "block";
    form_btn.innerText = "Hide Form";
  } else {
    form.style.display = "none";
    form_btn.innerText = "Show Form";
  }
}

function checkForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let msg = document.getElementById("msg").value;

  if (name === "" || email === "" || msg === "") {
    alert("please fill all input fields");
  } else {
    alert("Thank you for contacting us");
  }
}