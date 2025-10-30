let tournamentName = null;
let eventName = null;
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
  0: "First Place!",
  1: "Second Place!",
  2: "Third Place!",
  3: "Fourth Place!",
  4: "5th-8th",
  5: "5th-8th",
  6: "5th-8th",
  7: "5th-8th",
  8: "9th-16th",
  9: "9th-16th",
  10: "9th-16th",
  11: "9th-16th",
  12: "9th-16th",
  13: "9th-16th",
  14: "9th-16th",
  15: "9th-16th"
};


const dataLoaded = () => {
    document.getElementById("tournamentName").innerHTML = tournamentName;
    document.getElementById("eventName").innerHTML = eventName;
    let tourBody = document.getElementById("tournamentBody")
    let playerList = document.getElementById("playerList");
    playersArray.forEach(player => {
        playerList.innerHTML += `<button>${player.name}</button>`
    });
    let loop;
    if(playersArray.length > 100){
        loop = 16;
    }
    else{
        loop = 8;
    }
    let innerHTMLString = "";
    for (let i = -1; i < loop-1; i++) {
      const group = bracketMath(i);           
      const nextGroup = bracketMath(i + 1);   
      console.log(`i: ${i+1}, group: ${group}, nextGroup: ${nextGroup}`);

      if (bracketMath(i - 1) !== group) {
        innerHTMLString += `<div class="hbox">`;
      }


      innerHTMLString += `<button id='buttonPlace${i+1}' onclick="openOverlay(event)">${namingScheme[i+1]}</button>`;


      if (nextGroup !== group) {
        innerHTMLString += `</div>`;
      }
      
      if(i == -1 || i==0 || i == 2 || i == 6 || i == 14){
        innerHTMLString += `<div class="edgePadding"></div>`;
      }
    }
    tourBody.innerHTML += innerHTMLString;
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
