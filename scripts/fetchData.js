let tournamentName = null;
let eventName = null;
let playersArray = null;

fetch("../../data/data.json")
.then(response => response.json())
.then(data =>{
    console.log(data.data.tournament.events[0].name);
    //console.log(data.data.tournament.events[0].entrants.nodes);
    tournamentName = data.data.tournament.name;
    eventName = data.data.tournament.events[0].name;
    playersArray = data.data.tournament.events[0].entrants.nodes;
    playersArray.forEach(element => {
       console.log("Name: "+element.name+" PLacement: "+element.standing.placement);
    });
    dataLoaded();
    
    // dataArray = data;
    // data.forEach(element => {
    //     console.log(element.data.tournament.name);
        
    // });
});

const dataLoaded = () => {
    document.getElementById("tournamentName").innerHTML = tournamentName;
    document.getElementById("eventName").innerHTML = eventName;
    let tourBody = document.getElementById("tournamentBody")
    let loop;
    if(playersArray.length > 100){
        loop = 16;
    }
    else{
        loop = 8;
    }
    for (let i = 0; i < loop; i++) {
        tourBody.innerHTML += `<button onclick="openOverlay()">open</button>`;
        
    }
}

function openOverlay() {
  document.getElementById("overlay").style.display = "flex";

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
