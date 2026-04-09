// server.js

// === Imports and variables =======================================================
import express from 'express';
import dotenv from 'dotenv';
import {main} from "./main.js";

dotenv.config();

const app = express();

// === Middleware ==================================================================
// Tells Express that our html pages are using ejs and will have .ejs extensions
app.set('view engine', 'ejs');
// Tells Express to look in the 'public' folder for things like images and css
app.use(express.static('public'));
// Tells Express we want to send and receive jsons
app.use(express.json());
// For using url form data
app.use(express.urlencoded({extended: false}));

// === Routes ======================================================================
// Root router - Returns the main HTML page
app.get('/', (req, res) => {
    console.log('here');
    res.render("index");
})

// API router - if /api/analyze is triggered (called by fetch), this rout is activated and kicks off the 
// main() function in main.js
app.post('/api/analyze', async (req, res) => {
    try {
        // console.log('running');
        const {url, prompt} = req.body;
        // console.log('before await')
        const pipelineResult = await main(url, prompt);

        if (pipelineResult.result === "failed"){
            res.json({status: "failed", result: pipelineResult.payload})
        } else {
            // console.log('received');
            res.json({status: "received", result: pipelineResult});
        }
    } catch(err){
        console.error(err);
        res.json({status: "failed", result: "An unexpected error occured."})
    }
});

// Sets the port on which to run your app
app.listen(3000);

