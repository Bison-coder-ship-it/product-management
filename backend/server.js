const express = require("express");
const mongooose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const productRoutes = require("./routes/productRoutes");

const app = express();


app.use(cors());
app.use(express.json());

mongooose.connect(process.env.MONGO_URI)
    .then(() => console.log("db connected"))
    .catch((err) => console.log("err"));

app.get("/", (req, res) => {
    req.send("api working");
});

app.use("/api/products", productRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

