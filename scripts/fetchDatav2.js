let tournamentName = null;

let playersArray = null;

fetch("../../data/data.json")
.then(response => response.json())
.then(data =>{

    //console.log(data.data.tournament.events[0].entrants.nodes);
    tournamentName = data.tournament.tournamentName;
    eventName = data.tournament.tournamentName;
    playersArray = data.entrants;
    playersArray.forEach(element => {
       console.log("Name: "+element.name+" Placement: "+element.standing.placement);
    });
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
    let tourBody = document.getElementById("tournamentBody")
    let playerList = document.getElementById("playerList");
    playersArray.forEach(player => {
        playerList.innerHTML += `<button>${player.name}</button>`
    });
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
