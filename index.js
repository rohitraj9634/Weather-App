import express from "express";
import axios from "axios";
import bodyParser from "body-parser";


const API_KEY = "e53e366826600b73858dfe8bb0487b5a";

const app = express();
const port = 3000;

app.set("view engine", "ejs")
app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));

app.get("/", (req,res) => {
    res.render("index",{weather: null, error: null});
} )

app.post("/", async (req,res) =>{
    const city = req.body.city;
    try {
        const result = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        const data = result.data;
        

        const weather = {
            city: data.name,
            temp: data.main.temp,
            description: data.weather[0].description,
            feel:data.main.feels_like,
            max: data.main.temp_max,
            min: data.main.temp_min,
            icon: data.weather[0].icon,
        }
        res.render("index", {weather, error:null});
       
    } catch (error) {
        console.log(`Weather is not recognised for your city ${city}`)
        res.render("index", {weather: null, error: `Weather is not recognised for ${city}`});
    }
})


app.listen(port,(req,res) => {
    console.log(`The server has been started on ${port}`);
})