import { Rivet } from "@igosprojects/rivet";

const app = new Rivet;

app.get("/", (req, res) => {
    res.send("Hi! This server is hosted on Rivet, edit src/index.js for more info, and the documentation can be found on the github or NPM page");
})

app.start(8080, () => {
    console.log("Started server! Go to localhost:8080");
})