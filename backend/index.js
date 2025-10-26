const express = require("express");
const app = express();
const cors = require("cors");
const rootrouter = require("./routes/index.js");
app.use(cors());
app.use(express.json());
app.use("/api/v1" , rootrouter);


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

