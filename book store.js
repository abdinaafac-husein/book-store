// LOGIN FUNCTION
function login(){
  const name = document.getElementById("loginName").value.trim();
  const pass = document.getElementById("loginPassword").value.trim();
  const error = document.getElementById("loginError");

  if(name === "nani" && pass === "1234"){
    document.getElementById("login").style.display = "none";
    document.getElementById("website").style.display = "block";
    showSection("home");
    sessionStorage.setItem("currentUser", name);
  } else {
    error.textContent = "Magac ama Password waa qalad!";
  }
}

// LOGOUT FUNCTION
function logout(){
  document.getElementById("login").style.display = "block";
  document.getElementById("website").style.display = "none";
  document.getElementById("loginName").value = "";
  document.getElementById("loginPassword").value = "";
  document.getElementById("loginError").textContent = "";
  sessionStorage.removeItem("currentUser");
}

// SHOW SECTIONS
function showSection(id){
  ["home","about","story"].forEach(sec=>{
    document.getElementById(sec).style.display = sec===id ? "block":"none";
  });
}

// SHEEKOOYINKA FULL
const stories = {
  1: [
    {title:"Farxada Subax", content:"Buuggan wuxuu ka hadlaa farxada subax kasta iyo qosolkiisa. Waxaa qoray Nani."},
    {title:"Qosolka Carruurta", content:"Carruurta oo qosol badan ayaa muujinaysa farxada nolosha."},
    {title:"Sheeko Guul", content:"Sheeko ku saabsan qof guuleysta kadib dadaal dheer."}
  ],
  2: [
    {title:"Xusuus Hore", content:"Qiso xusuus leh oo taabanaysa nolosha iyo waayihii hore."},
    {title:"Cashar Nolosha", content:"Casharro muhiim ah oo qof walba uu ka faa'iidi karo."},
    {title:"Sheeko Saaxiibtinimo", content:"Sheeko ku saabsan saaxiibtinimada iyo xiriirka wanaagsan."}
  ],
  3: [
    {title:"Waayihii Hore", content:"Taariikh hore oo xiiso leh oo ay akhristuhu jecel yahay."},
    {title:"Dhacdooyinkii Waaweynaa", content:"Dhacdooyin muhiim ah oo dadka saameeyay."},
    {title:"Xikmad Taariikhi", content:"Xikmad iyo cashar laga baran karo taariikhda."}
  ],
  4: [
    {title:"Jacaylka Dhalinyarada", content:"Jacaylka dhalinyarada oo xiiso leh oo ka tarjumaya nolosha."},
    {title:"Sheeko Jacayl", content:"Jacayl iyo dareen dhalinyaro, isku dayga qoys iyo saaxiibtinimo."},
    {title:"Jacayl & Saaxiibtinimo", content:"Qiso muujinaysa sida jacayl iyo saaxiibtinimo isugu xiranyihiin."}
  ],
  5: [
    {title:"Isku-darka Sheekooyin", content:"Waxay isku daraysaa sheekooyin iyo qisoyin kala duwan oo xiiso leh."},
    {title:"Qisooyin Xiiso Leh", content:"Qisooyin xiiso leh oo qof walba uu ka helo madadaalo."},
    {title:"Sheekooyinka Nolol", content:"Sheekooyin taabanaya nolol maalmeedka iyo waayo-aragnimada."}
  ]
};

// OPEN STORY FUNCTION (full sheekooyinka, page view)
function openStory(bookNum){
  const currentUser = sessionStorage.getItem("currentUser") || "Unknown";
  const storySection = document.getElementById("story");
  const storyTitle = document.getElementById("storyTitle");
  const storyAuthor = document.getElementById("storyAuthor");
  const storyContent = document.getElementById("storyContent");

  // Clear previous content
  storyContent.innerHTML = "";

  storyTitle.textContent = `Buugga: ${Object.keys(stories)[bookNum-1]? Object.keys(stories)[bookNum-1] : "Book"}`;
  storyAuthor.textContent = currentUser;

  // Add all stories of this book
  stories[bookNum].forEach(s=>{
    const p = document.createElement("p");
    p.innerHTML = `<b>${s.title}:</b> ${s.content}`;
    storyContent.appendChild(p);
  });

  // Show story section, hide others
  showSection("story");
}

// BACK TO HOME
function backHome(){
  showSection("home");
}