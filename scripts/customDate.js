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

    static compareDateToToday(date) {
        const today = this.getCurrentDate();
        return today === date;
    }

}

module.exports = CustomDate;