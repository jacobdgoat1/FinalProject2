function randomGeneration(){

    const generations = [
        "Generation 1 - Kanto",
        "Generation 2 - Johto",
        "Generation 3 - Hoenn",
        "Generation 4 - Sinnoh",
        "Generation 5 - Unova"
    ];

    const random =
        generations[Math.floor(Math.random() * generations.length)];

    document.getElementById("randomResult").innerHTML =
        "Random Region: " + random;
}
