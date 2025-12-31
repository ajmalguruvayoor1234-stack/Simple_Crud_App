const express = require("express");
const mongoose = require("mongoose");
const product = require("./model/product.model.js");
const productRoute = require("./routes/product.routes.js")
const app = express();

//middleware

app.use(express.json());
app.use(express.urlencoded({extended:false}))

//routes
app.use('/api/products', productRoute)









app.get("/", (req, res) => {
  res.send("Hello From your Api");
});









mongoose
  .connect(
    "mongodb+srv://ajmal2025:QwkladcAGUJK9Zm8@backenddb.iftk8p4.mongodb.net/Node-API=BackendDB"
  )
  .then(() => {
    console.log("connected to database");
    app.listen(5000, () => {
      console.log("server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("connection failed");
  });
