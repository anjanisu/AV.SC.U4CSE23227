const express = require("express");

const app = express();

const schedulerRoutes =
require("./routes/schedulerRoutes");

app.use(express.json());

app.use("/api", schedulerRoutes);

const PORT = 4000;

app.listen(PORT, () => {

    console.log(
        `Server running on ${PORT}`
    );
});