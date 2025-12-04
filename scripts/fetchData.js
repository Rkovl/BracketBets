let tournamentName = null;
let eventName = null;
let playersArray = [];
let playerDictionary = {};

// $("#playerList").slideUp();

fetch("../../data/data.json")
.then(response => response.json())
.then(data =>{

    tournamentName = data.tournament.tournamentName;
    eventName = data.tournament.eventName;

    playersArray = data.entrants;
    console.log(playersArray);
    dataLoaded();
    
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
      <button id="buttonPlace${i+1}" class="placementSearch btn btn-light " onclick="openOverlay(event)" placeholder="Search player name...">Search player name...</button>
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
        playerDictionary[player.name] = player.standing.placement;
    });
    
    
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
    closeOverlay();
  }
}

// function positionSearchBox(target) {
//   const offset = target.offset();
//   const height = target.outerHeight();
 
  
//   $("#playerList").css({
//     position: 'absolute',
//     top: offset.top + height + 'px',
//     left: offset.left + 'px'
//   });

// }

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
        player.css({
          background: "#4CAF50",
          color: "white",
          border: "solid 2px #81C784"
        });
      } else if (Math.abs(actualPlacement - (i + 1)) <= 2) {
        points += 5;
        player.css({
          background: "#a5af4cff",
          color: "white",
          border: "solid 2px #c6c781ff"
        });
      }
      else{
        player.css({
          background: "#af4c4cff",
          color: "white",
          border: "solid 2px #c78181ff"
        });
      }
    }
    else {
      if (actualPlacement >= 5 && actualPlacement <= 8) {
        points += 10;
        player.css({
          background: "#4CAF50",
          color: "white",
          border: "solid 2px #81C784"
        });
      }
      else{
        player.css({
          background: "#af4c4cff",
          color: "white",
          border: "solid 2px #c78181ff"
        });
      }
    }
  }
  savePoints(points);
  $("#currentWinnings").text(`${points}`);
  $(".dailyOverlay").css("display", "flex");
  didDaily();
  $('#submitButton').prop('disabled', true);
});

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
  $('.pointsValue').text(points);}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}

updatePointsDisplay();

function didDaily(){
  setCookie("didDaily", "1");
  setCookie("dailyDate", new Date().toDateString());
}

function isSameDay(date1, date2) {
  return date1.getFullYear() === date2.getFullYear() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getDate() === date2.getDate();
}

function hasDoneDailyToday() {
  const didDaily = getCookie("didDaily");
  const dailyDate = getCookie("dailyDate");
  if (didDaily && dailyDate) {
    const lastDate = new Date(dailyDate);
    const today = new Date();
    return isSameDay(lastDate, today);
  }
  return false;
}

if (!hasDoneDailyToday()) {
  setCookie("didDaily", "");
} else {
  $('#submitButton').prop('disabled', true);
  $(".dailyOverlay").css("display", "flex");
}