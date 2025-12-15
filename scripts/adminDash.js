let tournamentName = null;
let eventName = null;
let playersArray = [];
let playerDictionary = {};

//fectching data from JSON
fetch("../../data/data.json")
.then(response => response.json())
.then(data =>{

    tournamentName = data.tournament.tournamentName;
    eventName = data.tournament.eventName;

    playersArray = data.entrants;

    
});


// Overlay functionality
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

// Selecting a player from the Modal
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

// Search functionality in Modal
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

// Points functionality and cookies
$('#customAddBtn').on('click', () => {
    const customPoints = parseInt($('#customAdd').val());
    $('#customAdd').val('');
    if (!isNaN(customPoints)) {
        savePoints(customPoints);
    }
});

function resetPoints() {
  setCookie("tournamentPoints", 0);
  updatePointsDisplay();
}

function savePoints(points) {
  const currPoints = getCookie("tournamentPoints") || 0;
  setCookie("tournamentPoints", parseInt(points)+parseInt(currPoints));
  updatePointsDisplay();
}

function setCookie(name, value) {
  document.cookie = `${name}=${value}; path=/`;
}

function updatePointsDisplay() {
  const points = getCookie("tournamentPoints") || 0;
  $('.pointsValue').text(points);
  
}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}

updatePointsDisplay();

function resetDaily(){
    setCookie("didDaily", "");
}