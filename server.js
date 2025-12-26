const express = require("express");
const app = express();

app.use(express.json());

const productRoute = require("./routes/product");
app.use("/products", productRoute);

app.listen(3000, () => {
  console.log("Server running on port localhost:3000");
});
