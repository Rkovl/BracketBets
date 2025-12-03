let tournamentName = null;
let eventName = null;
let playersArray = [];

// $("#playerList").slideUp();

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
      innerHTMLString += `<div class="inputContainer col-12 col-md-6">
      <h3 class="fw-semibold">${namingScheme[i]}</h3>
      <button id="buttonPlace${i+1}" class="placementSearch" onclick="openOverlay(event)" placeholder="Search player name...">Search player name...</button>
      </div>`;
      if (i<4) { 
        inputGrid[0].innerHTML += innerHTMLString;
      }
      else {
        inputGrid[1].innerHTML += innerHTMLString;
      }
    }

    // let inputContainers = document.getElementsByClassName("inputContainer");
    playersArray.forEach(player => {
        playerList.innerHTML += `<button onclick="selectPlayer('${player.name}')" class="playerButton">${player.name}</button>`
        // inputContainers.forEach(container => {
        //   container.innerHTML += `<button>${player.name}</button>`
        // })
    });
    
    
}

let activePlacementButton = null;

function openOverlay(event) {
  document.getElementById("overlay").style.display = "flex";
  console.log(event);
  activePlacementButton = event.target;
  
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

function selectPlayer(playerName) {
  if (activePlacementButton) {
    activePlacementButton.innerText = playerName;
    console.log("#"+activePlacementButton.id);
    $("#"+activePlacementButton.id).css({
      background: "#FFB800",
      color: "black",
      border: "solid 2px #facf62ff"
    });
  }
}

function positionSearchBox(target) {
  const offset = target.offset();
  const height = target.outerHeight();
 
  
  $("#playerList").css({
    position: 'absolute',
    top: offset.top + height + 'px',
    left: offset.left + 'px'
  });

}

$(document).on('input', '#searchInput', event => {
  const searchTerm = event.target.value.toLowerCase();
  const playerList = document.getElementById("playerList");
  playerList.innerHTML = "";
  playersArray.forEach(player => {
    if (player.name.toLowerCase().includes(searchTerm)) {
      playerList.innerHTML += `<button onclick="selectPlayer('${player.name}')" class="playerButton">${player.name}</button>`;
    }
  });
})
// .on('mouseover', '.placementSearch', event => {
//   positionSearchBox($(event.target));
//   $("#playerList").slideDown();
// })
// .on('mouseleave', '#playerList', event => {
//   $("#playerList").slideUp();
// });
