const express = require("express");

const router = express.Router();

const {
    getVehicles
} = require(
    "../services/apiService"
);

const vehicleScheduler =
require("../scheduler");

router.get(
    "/schedule",
    async (req, res) => {

        try {

            const vehicleData =
            await getVehicles();

            const vehicles =
            vehicleData.vehicles.map(
                (vehicle) => ({

                    id:
                    vehicle.TaskID,

                    duration:
                    vehicle.duration,

                    score:
                    vehicle.score
                })
            );

            const result =
            vehicleScheduler(
                vehicles,
                8
            );

            res.status(200).json({
                success: true,
                result
            });

        } catch (error) {

            res.status(500).json({
                success: false,
                error:
                error.message
            });
        }
    }
);

module.exports = router;