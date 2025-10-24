let dataArray = null;

fetch("../../data/data.json")
.then(response => response.json())
.then(data =>{
    dataArray = data;
    data.forEach(element => {
        console.log(element.data.tournament.name);
        
    });
});

const buttonClicked= (id) => {

}
