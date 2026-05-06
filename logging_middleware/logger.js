const axios = require("axios");
require("dotenv").config();

const BASE_URL = "http://20.207.122.201/evaluation-service";
let authToken = null;

const getAuthToken = async () => {
  if (authToken) return authToken;

  const response = await axios.post(`${BASE_URL}/auth`, {
    email: process.env.EMAIL,
    name: process.env.NAME,
    rollNo: process.env.ROLL_NO,
    accessCode: process.env.ACCESS_CODE,
    clientID: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
  });

  authToken = response.data.access_token;
  return authToken;
};

const Log = async (stack, level, pkg, message) => {
  try {
    const token = await getAuthToken();

    const response = await axios.post(
      `${BASE_URL}/logs`,
      { stack, level, package: pkg, message },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    console.log(`[LOG CREATED] ID: ${response.data.logID}`);
  } catch (err) {
    console.error("[LOGGING FAILED]", err.message);
  }
};

module.exports = { Log };