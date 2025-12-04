const fs = require('fs');
const cd = require("./customDate.js");

const API_URL = "https://api.start.gg/gql/alpha";
const OUTPUT_FILE = "../data/data.json";
const TOURNAMENTS_FILE = "../data/tournaments.json";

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

/**
 * Queries the start.gg API, if data hasn't been updated today, gets a new top-16 list of entrants, if it has,
 * @returns {Promise<{tournament: null, entrants: *[]}>}
 */
async function getEntrants(slug) {
    try {
        const raw = await new Promise((resolve, reject) => {
            fs.readFile(OUTPUT_FILE, 'utf8', (err, data) => {
                if (err) return reject(err);
                resolve(data);
            });
        });

        const savedData = JSON.parse(raw);

        if (savedData.tournament?.dateRetrieved && cd.compareDateToToday(savedData.tournament.dateRetrieved)) {
            console.log("Entrants data is up-to-date. Returning today's data.");
            return savedData;
        } else {
            console.log("Entrants data is outdated. Fetching new data...");
        }
    } catch (err) {
        console.log("No existing entrants file or invalid JSON. Fetching new data...");
    }

    let allEntrants = [];
    let tournamentInfo = null;
    let currentPage = 1;
    let hasMorePages = true;

    while (hasMorePages) {
        console.log(`Fetching page #${currentPage} of entrants for tournament: ${slug}`);

        const response = await fetch(API_URL, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                query: queries.entrants,
                variables: { entrantsSlug: slug, page: currentPage }
            })
        });

        const data = await response.json();
        const tournament = data.data?.tournament;
        const event = tournament?.events?.[0];
        const entrants = event?.entrants?.nodes;

        if (!event || !entrants) {
            console.log("No entrants found for: ", slug);
            break;
        }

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

        console.log(`Received ${entrants.length} entrants on page ${currentPage}`);
        const filteredEntrants = filterTop16(entrants);
        allEntrants.push(...filteredEntrants);

        hasMorePages = entrants.length === 512;
        currentPage++;
    }

    return {
        tournament: tournamentInfo,
        entrants: allEntrants
    };
}

async function writeEntrantsData(outputData) {
    return new Promise((resolve, reject) => {
        fs.writeFile(OUTPUT_FILE, JSON.stringify(outputData, null, 2), (err) => {
            if (err) reject(err);
            else console.log(`File successfully written with ${outputData.entrants.length} entrants`);
            resolve();
        });
    });
}

function filterTop16(entrants) {
    return entrants.filter(entrant => entrant.standing?.placement <= 16)
}

// async function ifNewDay() {
//     try {
//         const raw = await new Promise((resolve, reject) => {
//             fs.readFile(OUTPUT_FILE, 'utf8', (err, data) => {
//                 if (err) return reject(err);
//                 resolve(data);
//             });
//         });
//
//         const json = JSON.parse(raw);
//         const lastDate = json.tournament?.dateRetrieved;
//
//         return !cd.compareDateToToday(lastDate);
//     } catch (err) {
//         return true;
//     }
// }

async function getNewTournament() {
    try {
        const raw = await new Promise((resolve, reject) => {
            fs.readFile(TOURNAMENTS_FILE, 'utf8', (err, data) => {
                if (err) return reject(err);
                resolve(data);
            });
        });
        let data = JSON.parse(raw);


        if (data.dateRetrieved && cd.compareDateToToday(data.dateRetrieved)) {
            console.log("Tournaments list not out of date, returning random tournament");
            const tournaments = data.tournaments;
            return tournaments[Math.floor(Math.random() * tournaments.length)].slug;
        }
    } catch (err) {
        console.log(err);
        console.log("No tournaments file found or invalid, fetching new list...");
    }

    let tournaments = [];
    let currentPage = 1;
    const perPage = 128;
    const pageLimit = 15;
    let hasMorePages = true;

    while(hasMorePages && currentPage <= pageLimit) {
        console.log(`Fetching page #${currentPage} of tournaments`);

        const response = await fetch(API_URL, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                query: queries.tournaments,
                variables: { page: currentPage, perPage }
            })
        });

        const json = await response.json();

        if (!json.data || !json.data.tournaments) {
            console.warn("No tournaments found or reached end of pages:", JSON.stringify(json.errors || json, null, 2));
            break;
        }

        tournaments.push(...json.data.tournaments.nodes);

        const { page, totalPages } = json.data.tournaments.pageInfo;
        hasMorePages = page < totalPages;
        currentPage++;
    }

    const outputData = {
        dateRetrieved: cd.getCurrentDate(),
        tournaments: tournaments
    };

    try {
        await writeFile(TOURNAMENTS_FILE, outputData);
    } catch (err) {
        console.log(err);
        return;
    }

    return tournaments[Math.floor(Math.random() * tournaments.length)].slug;
}

async function writeFile(file, data) {
    return new Promise((resolve, reject) => {
        fs.writeFile(file, JSON.stringify(data, null, 2), (err) => {
            if (err) reject(err);
            else console.log(`File ${file} successfully written`);
            resolve();
        });
    });
}

async function main() {
    let data;
    let tournamentSlug;
    do{
        console.log("Fetching tournament slug...")
        tournamentSlug = await getNewTournament();
        data = await getEntrants(tournamentSlug);
    } while(data.entrants.length !== 16);
    await writeEntrantsData(data);
}
main();