//async await logic
//promises demo
const movieResult = () => {
    return new Promise((resolve, reject) => {
        let rating = 3.5;
        if (rating > 4) {
            resolve("Good Movie");
        } else {
            reject("Waste of Our Time");
        }
    });
};

    //calling promise with async await methods
const result = async () => {
    try {
        const res = await movieResult();
        console.log(res);
    }
        catch (error) {
        console.log(error);
    }
};
result();
