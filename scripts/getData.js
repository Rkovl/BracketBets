const fs = require('fs');

const address = "https://api.start.gg/gql/alpha";
const query = `
query EntrantsByVideogameInTournament($tourneySlug: String) {
  tournament(slug: $tourneySlug) {
    id
    name
    endAt
    events {
      id
      name
      entrants(query: { perPage: 512, page: 1 }) {
        nodes {
          id
          name
          skill
          seeds {
            seedNum
          }
        }
      }
    }
  }
}
`

const tourneyIds = {
    "1": "snk-world-championship-2025",
    "2": "port-priority-9-10",
    "3": "frosty-faustings-xviii-2026",
    "4": "tekken-world-tour-2025-global-finals",
    "5": "genesis-x3",
    "6": "takedown-2025",
}

const variables = {
    tourneySlug: ""
}

const headers = {
    "Authorization": "Bearer 2a1b0d42f83925b5059df670f93a3497"
}

async function callApi() {
    const combinedResponses = {}

    for (const id of Object.values(tourneyIds)) {
        variables.tourneySlug = id;

        fetch(address, {
            method: 'POST',
            body: JSON.stringify({query, variables}),
            headers: headers
        })
            .then(res => res.json())
            .then(data => {
                combinedResponses[id] = data;
            })
            .catch(err => console.log(err));

        await sleep(1000);
    }

    fs.writeFile("tournamentEventPlayers.json", JSON.stringify(combinedResponses, null, 2), (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log("File successfully written");
        }
    })
}
callApi()

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}