const movieInfo = {
    heroName: "Vijay",
    vilanName: "DevdasShetty",
    movie_details: function () {
        return this.heroName + " " + this.vilanName;
    }
}
const bahubali = {
    heroName: "Prabhas",
    vilanName: "Rana" 
}
const movieResult = movieInfo.movie_details.bind(bahubali);
console.log(movieInfo.movie_details());
console.log(movieResult());