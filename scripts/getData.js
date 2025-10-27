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

const variables = {
    tourneySlug: "snk-world-championship-2025"
}

const headers = {
    "Authorization": "Bearer 2a1b0d42f83925b5059df670f93a3497"
}

async function callApi() {

    const response = await fetch(address, {
        method: 'POST',
        headers,
        body: JSON.stringify({query, variables})
    })
    const data = await response.json();

    fs.writeFile("../data/data.json", JSON.stringify(data, null, 2), (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log("File successfully written");
        }
    })
}
callApi();