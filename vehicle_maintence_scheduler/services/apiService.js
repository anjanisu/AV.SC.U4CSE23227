const axios = require("axios");

const getVehicles =
async () => {

    return {
        vehicles: [
            {
                TaskID: 1,
                duration: 2,
                score: 50
            },

            {
                TaskID: 2,
                duration: 4,
                score: 70
            },

            {
                TaskID: 3,
                duration: 3,
                score: 60
            }
        ]
    };
};

module.exports = {
    getVehicles
};