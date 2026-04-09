// commentScraper.js
// Tells the program to include the environemnt file
import 'dotenv/config';
import { google } from 'googleapis';

// Sets up YouTube API authorization
const youtube = google.youtube({
    version: 'v3',
    auth: process.env.YOUTUBE_API_KEY
});

// pulls comments down from the requested video
async function getComments(videoId) {
    let allComments = [];
    let nextPageToken = null;
    let pageCount = 0;
    let maxPages = 100;

    try {
        // While the nextPageToken is not null -OR- pageCount is not 0 -AND- pageCount is less than
        // maxPages.
        while ((nextPageToken || pageCount === 0) && pageCount < maxPages){
            
            // sends the video ID to youtube along with the page token to request comment threads
            const response = await youtube.commentThreads.list({
                part: 'snippet',
                videoId: videoId,
                pageToken: nextPageToken,
            });

            // pulls the text from each comment and saves it to allComments if it is longer than 20
            // characters and has a question mark.
            response.data.items.forEach(item =>{
                let text = item.snippet.topLevelComment.snippet.textDisplay
                if ((text.length >= 20) && (text.includes("?"))){
                    allComments = allComments.concat(item);
                }  
            });

            // updates the page token with the next page token from the API request.
            nextPageToken = response.data.nextPageToken;

            // increments the page count.
            pageCount++
        }
        
        // orders theh comments by like count and saves the 500 top 'liked' comments to the
        // filteredComments variable.
        let filteredComments = allComments.sort((a, b) => b.snippet.topLevelComment.snippet.likeCount - a.snippet.topLevelComment.snippet.likeCount).slice(0,500)
        
        // rempas the filteredComments into the myComments variable so it contains this structure:
        // author name:comment text
        const myComments = filteredComments.map(item => {
            const comment =  item.snippet.topLevelComment.snippet;
            return `${comment.authorDisplayName}: ${comment.textDisplay}`;
        }).join('\n')

        return {result: "success", payload: myComments};
    } catch (error) {
        return {result: "failed", payload: "Failed to retrieve video comments."}
    }
}

// pulls the video title down from YouTube
async function getVideoTitle(videoId) {
    // passes the video ID to the youtube API and receives the video title
    try {
        const response = await youtube.videos.list({
        part: 'snippet',
        id: videoId,
        });

        const video = response.data.items[0];
        const title = video.snippet.title;

        return {result: "success", payload:title};
    } catch (error){
        return {result: "failed", payload: "Failed to retrieve video title."}
    };
}

// extracts the video ID from the URL
function getVideoID(myURL){
    // if the URL is blank, undefined, or null
    if (myURL == "" || myURL == undefined || myURL == null){
        return {result: "failed", payload: "URL is blank."}
    } 
    // if the URL does not contain 'youtube'
    else if (!myURL.includes("youtube")){
        return {result: "failed", payload: "Error, URL is not from youtube."}
    } 
    // try to remove the video URL
    else {
        try {
            const urlObj = new URL(myURL);
            let myVidID = urlObj.searchParams.get("v");
            return {result: "success", payload: myVidID};
        } catch (error) {
            return {result: "failed", payload: "Failure extracting video url."}
        }
    }
}

export { getVideoID, getVideoTitle, getComments};