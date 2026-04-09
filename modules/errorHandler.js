function throwError(errorPrefix, error){
    console.error(errorPrefix, error);

    return {result: "failed", text: errorPrefix};
};

export { throwError };