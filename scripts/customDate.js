const fs = require('fs');
const file = "../data/data.json";

class CustomDate {

    // Formatted like month/day/year
    static getCurrentDate() {
        return new Date().toLocaleDateString("en-US", {timeZone: "America/Los_Angeles"});
    }

    static addDate() {
        const date = this.getCurrentDate();

    }

    static compareDate(date) {
        const today = this.getCurrentDate();
        return today === date;
    }

    static writeDate(date, file) {
        fs.readFile(file, "utf8", (err, data) => {
        })
    }
}

module.exports = CustomDate;