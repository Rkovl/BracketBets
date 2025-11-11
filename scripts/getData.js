const fs = require('fs');
const cd = require("./customDate.js");

const API_URL = "https://api.start.gg/gql/alpha";
const OUTPUT_FILE = "../data/data.json";

const headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer 2a1b0d42f83925b5059df670f93a3497"
};

const queries = {
    entrants: `
        query EntrantsByVideogameInTournament($entrantsSlug: String, $page: Int!) {
          tournament(slug: $entrantsSlug) {
            id
            name
            endAt
            events(limit: 1) {
              id
              name
              entrants(query: { perPage: 512, page: $page}) {
                nodes{
                  id
                  name
                  standing {
                    placement
                  }
                }
              }
            }
          }
        }`,
    tournaments: `
        query CompletedTournaments($page: Int!, $perPage: Int!) {
            tournaments(query: {
            perPage: $perPage,
            page: $page,
            filter: {
              past: true
            }
            }) {
            nodes {
              slug
            }
            pageInfo {
              page
              totalPages
            }
          }
        }`
};

const entrantsVariables = {
    entrantsSlug: ""
};

const tournamentVariables = {
    tournamentSlug: "theodasium-2025-ssbu"
}

/**
 * Queries the start.gg API, and writes the results to the output file
 * @returns {Promise<void>}
 */
async function writeEntrantsData() {
    let allEntrants = [];
    let tournamentInfo = null;
    let currentPage = 1;
    let hasMorePages = true;

    while (hasMorePages) {
        console.log(`Fetching page #${currentPage} of entrants`);

        const response = await fetch(API_URL, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                query: queries.entrants,
                variables: { ...entrantsVariables, page: currentPage }
            })
        });

        const data = await response.json();
        const tournament = data.data?.tournament;
        const event = tournament?.events?.[0];
        let entrants = event?.entrants?.nodes;

        if (currentPage === 1) {
            tournamentInfo = {
                tournamentName: tournament?.name,
                tournamentId: tournament?.id,
                endAt: tournament?.endAt,
                eventId: event?.id,
                eventName: event?.name,
                dateRetrieved: cd.getCurrentDate(),
            };
        }

        console.log(`Received ${entrants.length} entrants`);
        entrants = filterTop16(entrants);
        allEntrants.push(...entrants);

        if (entrants.length < 512) {
            hasMorePages = false;
        } else {
            currentPage++;
        }
    }

    const outputData = {
        tournament: tournamentInfo,
        entrants: allEntrants
    };

    fs.writeFile(OUTPUT_FILE, JSON.stringify(outputData, null, 2), (err) => {
        if (err) console.log(err);
        else console.log(`File successfully written with ${allEntrants.length} entrants`);
    });
}

function filterTop16(entrants) {
    return entrants.filter(entrant => entrant.standing?.placement <= 16)
}

function ifNewDay() {
    fs.readFile(OUTPUT_FILE, (err, data) => {
        const time = data.tournament?.dateRetrieved;
        if(cd.compareDateToToday(time)) {
            console.log("yes")
        } else {
            console.log("no")
        }
    })
}

async function getNewTournament() {
    let tournaments = [];
    let currentPage = 1;
    let perPage = 128;
    let pageLimit = 15;
    let hasMorePages = true;

    while(hasMorePages && currentPage <= pageLimit) {
        console.log(`Fetching page #${currentPage} of tournaments`);

        const response = await fetch(API_URL, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                query: queries.tournaments,
                variables: {page: currentPage, perPage}
            })
        });

        const json = await response.json();

        if (!json.data || !json.data.tournaments) {
            console.warn("No tournaments found or reached end of pages:", JSON.stringify(json.errors || json, null, 2));
            break;
        }

        tournaments.push(...json.data.tournaments.nodes);

        const {page, totalPages} = json.data.tournaments.pageInfo;
        hasMorePages = page < totalPages;
        currentPage++;
    }

    const randomSlug = tournaments[Math.floor(Math.random() * tournaments.length)];
    console.log(randomSlug);
}

// async function main() {
//     entrantsVariables.entrantsSlug = await getTournament();
//     await writeEntrantsData();
// }
//
// main();

getNewTournament();