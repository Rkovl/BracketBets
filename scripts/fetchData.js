let tournamentName = null;
let eventName = null;
let playersArray = null;

fetch("../../data/data.json")
.then(response => response.json())
.then(data =>{

    tournamentName = data.tournament.tournamentName;
    eventName = data.tournament.eventName;

    playersArray = data.entrants;

    dataLoaded();
    
    // dataArray = data;
    // data.forEach(element => {
    //     console.log(element.data.tournament.name);
        
    // });
});

function bracketMath(n){
  return Math.floor(Math.log2(n + 1)) + 1;
}

const namingScheme = {
  0: "1st Place",
  1: "2nd Place",
  2: "3rd Place",
  3: "4th Place",
  4: "5th-8th",
  5: "5th-8th",
  6: "5th-8th",
  7: "5th-8th",
};


const dataLoaded = () => {
    document.getElementById("tournamentName").innerHTML = tournamentName;
    document.getElementById("eventName").innerHTML = eventName;
    let tourBody = document.getElementById("tournamentBody")
    let playerList = document.getElementById("playerList");
    let loop = playersArray.length < 8 ? playersArray.length : 8;
    let inputGrid = document.getElementsByClassName("inputGrid");

    for (let i = 0; i < loop; i++) {
      let innerHTMLString = "";
      innerHTMLString += `<div class="inputContainer">
      <h3>${namingScheme[i]}</h3>
      <input id="buttonPlace${i+1}" class="placementSearch" onclick="openOverlay(event)" placeholder="Search player name..."></input>
      </div>`;
      if (i<4) { 
        inputGrid[0].innerHTML += innerHTMLString;
      }
      else {
        inputGrid[1].innerHTML += innerHTMLString;
      }
    }

    let inputContainers = document.getElementsByClassName("inputContainer");
    playersArray.forEach(player => {
        // playerList.innerHTML += `<button>${player.name}</button>`
        inputContainers.forEach(container => {
          container.innerHTML += `<button>${player.name}</button>`
        })
    });
}

function openOverlay(event) {
  document.getElementById("overlay").style.display = "flex";
  console.log(event);
  
}

function closeOverlay() {
  document.getElementById("overlay").style.display = "none";
}

function handleOverlayClick(event) {
  const content = document.querySelector(".overlay-content");

  if (!content.contains(event.target)) {
    closeOverlay()
  }
}
