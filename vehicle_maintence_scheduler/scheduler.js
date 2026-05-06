function vehicleScheduler(
    vehicles,
    maxHours
) {

    const n = vehicles.length;

    const dp = Array(n + 1)
    .fill()
    .map(() =>
        Array(maxHours + 1).fill(0)
    );

    for (let i = 1; i <= n; i++) {

        const vehicle =
        vehicles[i - 1];

        for (
            let h = 0;
            h <= maxHours;
            h++
        ) {

            if (
                vehicle.duration <= h
            ) {

                dp[i][h] =
                Math.max(

                    vehicle.score +

                    dp[
                        i - 1
                    ][
                        h -
                        vehicle.duration
                    ],

                    dp[i - 1][h]
                );

            } else {

                dp[i][h] =
                dp[i - 1][h];
            }
        }
    }

    return {
        maximumScore:
        dp[n][maxHours]
    };
}

module.exports =
vehicleScheduler;