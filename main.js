// main.js

// Imports
import { getVideoID, getVideoTitle, getComments } from "./modules/commentScraper.js";
import { askScout } from "./modules/aIConnect.js";
import { jsonCleaner } from "./modules/utilities.js";

/* // For Testing
let videoURL = "https://www.youtube.com/watch?v=ysrrK_R41g8";
let prompt = 1; */

async function main(videoURL,prompt){
    // extracts the video ID
    let vidID = getVideoID(videoURL);
    if (vidID.result === "failed") {
        // console.log("-ID: ",vidID.result);
        return vidID;
    } else {
        console.log("-ID: ",vidID.result);

        // retrieve the video title
        let vidTitle = await getVideoTitle(vidID.payload);
        if (vidTitle.result === "failed"){
            // console.log("-TITLE: ",vidTitle.result);
            return vidTitle;
        } else {
            console.log("-TITLE: ",vidTitle.result);
            let passingComments = await getComments(vidID.payload);
            if (passingComments.result === "failed"){
                // console.log("DEBUG-COMMENTS: ",passingComments.result)
                return passingComments;
            } else {
                console.log("DEBUG-COMMENTS: ",passingComments.payload[1]);
                let scoutAnalysis = await askScout(prompt,passingComments.payload);
                if (scoutAnalysis.result === "failed"){
                    return {result: "failed", payload: "Failed to retrieve video analysis."}
                }
                console.log(scoutAnalysis.payload);
                let cleanedJson = jsonCleaner(scoutAnalysis.payload);
                return {result: "success", analysis: cleanedJson, title: vidTitle.payload};
            }
        }
    }
}

/* // FOR TESTING
main(videoURL).then(reply =>{
    console.log(reply.title, reply.analysis);
}); */
export {main}