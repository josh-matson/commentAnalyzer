// aIConnect.js
// importing environment, Google AI, and fs
import 'dotenv/config';
import { GoogleGenAI } from "@google/genai";

// set AI variable
const ai = new GoogleGenAI({});    

// ask 'scout' (gemini) a question
async function askScout(promptIndex,comments) {
    if ((promptIndex == 0 || promptIndex == 1) && comments != ""){
        try{
            // setup prompt array
            const promptArray = [
                "These are comments from a competitor's video.",
                "These are comments from my own video."
            ];
            
            // construct new prompt
            let fullPrompt = `Your name is Scout. You are a market research expert.
            ${promptArray[promptIndex]}
            Analyze them, think analytically about it, and based on this feedback, what is their 
            audience wanting to know next? Based on this information, come up with three to six video 
            ideas that I can do to fill this audience's desire. Keep your response brief: a two sentence 
            title and no more than three bullet points for elaboration. Please output using the following json formatting,
            [
                {
                    "title": "<video title idea here>",
                    "bullets": [
                        "<first point>",
                        "<second point>"
                    ]
                }
            ]
            Remember, we need no preamble, nor do we need any backticks. The straight JSON is perferred.
            ${comments}`;

            /* let fullPrompt = "Your name is Scout. You are a market research expert. " + promptArray[promptIndex] + 
            " Analyze them, think analytically about it, and based on this feedback, what is their " +
            "audience wanting to know next? Based on this information, come up with three to six video " +
            "ideas that I can do to fill this audience's desire. Keep your response brief: a two sentence " +
            "title and no more than three bullet points for elaboration. Please output using the following json formating," +
            "  \n" +
            comments; */

            // sends the full prompt to the AI model
            const response = await ai.models.generateContent({
                model: "gemini-3-flash-preview",
                contents: fullPrompt,
            });  
            return {result: "success", payload:response.text};
        }
        catch (error){
            console.error(error);
            return {result: "failed", payload: "Failed to prompt Scout. "};
        }
    } else {
        return {result: "failed", payload: "Failed to connect to Scout."};
    };
}

export { askScout };