// Helper functions

// json cleaner
function jsonCleaner(dirtyJson){

    // trimming white space at the beginning and the end
    try{
        let cleanJson = dirtyJson.trim();

        // trimm any backticks at the beginning or end
        if (cleanJson.startsWith("```json")){
            cleanJson = cleanJson.slice(7);
        }
        if (cleanJson.startsWith("```")){
            cleanJson = cleanJson.slice(3);
        }
        if (cleanJson.endsWith("```")){
            cleanJson = cleanJson.slice(0,-3)
        }

        cleanJson = cleanJson.trim();
        const parsedJson = JSON.parse(cleanJson);

        return {result: "success", payload: parsedJson};
    } catch (error) {
        console.error(error);
        return { result: "failed", payload: "Failed to parse AI response."}
    }
}

export {jsonCleaner}