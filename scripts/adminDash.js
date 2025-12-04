let tournamentName = null;
let eventName = null;
let playersArray = [];
let playerDictionary = {};


fetch("../../data/data.json")
.then(response => response.json())
.then(data =>{

    tournamentName = data.tournament.tournamentName;
    eventName = data.tournament.eventName;

    playersArray = data.entrants;
    console.log(playersArray);
    dataLoaded();
    
});



const dataLoaded = () => {

}

let activePlacementButton = null;

function openOverlay(event) {
  document.getElementById("overlay").style.display = "flex";
  activePlacementButton = event.target;
  
}

function closeOverlay() {
  document.getElementById("overlay").style.display = "none";
  $('#searchInput').val('');
  playersArray.forEach(player => {
        playerList.innerHTML += `<button onclick="selectPlayer('${player.name}')" class="playerButton">${player.name}</button>`
    });
}

function handleOverlayClick(event) {
  const content = document.querySelector(".overlayContent");

  if (!content.contains(event.target)) {
    closeOverlay()
  }
}

function selectPlayer(playerName) {
  if (activePlacementButton) {
    activePlacementButton.innerHTML = playerName;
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


$("#submitButton").click(() => {
  let points = 0;
  // console.log($(".placementSearch"));
  for (let i = 0; i < $(".placementSearch").length; i++) {
    let player = $(".placementSearch").eq(i);
    let playerName = player.text();
    console.log(playerName);
    let actualPlacement = playerDictionary[playerName];
    if(i <= 3){
      if (actualPlacement === i + 1) {
        points += 10;
      } else if (Math.abs(actualPlacement - (i + 1)) <= 2) {
        points += 5;
      }
    }
    else {
      if (actualPlacement >= 5 && actualPlacement <= 8) {
        points += 10;
      }
    }
  }
  savePoints(points);
});

function savePoints(points) {
  setCookie("tournamentPoints", points);
  updatePointsDisplay();
}

function setCookie(name, value) {
  document.cookie = `${name}=${value}; path=/`;
}

function updatePointsDisplay() {
  const points = getCookie("tournamentPoints") || 0;
  document.getElementById("pointsDisplay").innerText = `Points: ${points}`;
}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}

updatePointsDisplay();
