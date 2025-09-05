

const express = require("express")
const hbs = require('hbs')
const path = require('path')
const app =express()
const weatherData = require('./weather')
const { title } = require("process")
const publicpath = path.join(__dirname,'./public')
// const publicpath = path.join(__dirname,'./public')
const viwespath = path.join(__dirname,'./templates/views')
const partialpath = path.join(__dirname,'./templates/partials')
app.set("view engine","hbs")
app.set('views',viwespath)
hbs.registerPartials(partialpath)
app.use(express.static(publicpath))
app.get('/login',(req,res)=>{
    res.render("index",{title:"Weather App"})
    
})
app.get("/weather", (req, res) => {
  if (!req.query.address) {
    return res.send("Address is required");
  }
  weatherData(req.query.address, (error, result) => {
    if (error) {
      return res.send(error);
    }

    res.send(result);
  });
});

// Place this AFTER all other routes
app.use((req, res) => {
  res.status(404).render("404", { title: "Page not found" });
});

// app.get("*", (req, res) => {
//   res.render("404", { title: "Page not found" });
// });
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});