// Typing effect
const text = ["BCA Student", "Web Developer", "Tech Enthusiast", "Football Player"];
let index=0, charIndex=0;

function typeEffect(){
  if(charIndex < text[index].length){
    document.getElementById("typing").innerHTML += text[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect(){
  if(charIndex > 0){
    document.getElementById("typing").innerHTML = text[index].substring(0,charIndex-1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index+1)%text.length;
    setTimeout(typeEffect, 200);
  }
}

document.addEventListener("DOMContentLoaded", typeEffect);

// Profile customisation (upload photo)
const fileInput = document.getElementById("file-input");
const profilePhoto = document.getElementById("profile-photo");
document.getElementById("upload-btn").addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = function(e){
      profilePhoto.src = e.target.result;
    }
    reader.readAsDataURL(file);
  }
});
