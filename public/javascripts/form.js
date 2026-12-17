const animals = [
    "Camel",
    "Meerkat",
    "Jerboa",
    "Coyote",
    "Scorpion",
    "Tarantula",
    "Roadrunner",
    "Addax",
    "Gazelle",
    "Hyena",
    "Vulture",
    "Eagle",
    "Lizard",
    "Gecko",
    "Snake",
    "Tortoise",
    "Jackal",
    "Hedgehog",
    "Fennec",
    "Kangaroo",
    "Agave",
    "Cactus",
    "Yucca",
    "Aloe",
    "Mesquite",
    "Creosote",
    "Saguaro",
    "Ocotillo",
    "Tamarisk",
    "Acacia",
    "Datepalm",
    "Baobab",
    "Sagebrush",
    "Saltbush",
    "Mojave",
    "Tumbleweed"
];
const colors = [
    "Red",
    "Blue",
    "Green",
    "Yellow",
    "Orange",
    "Purple",
    "Pink",
    "Brown",
    "Black",
    "White",
    "Gray",
    "Cyan",
    "Magenta",
    "Violet",
    "Indigo",
    "Teal",
    "Turquoise",
    "Maroon",
    "Crimson",
    "Scarlet",
    "Coral",
    "Salmon",
    "Peach",
    "Gold",
    "Silver",
    "Bronze",
    "Beige",
    "Ivory",
    "Olive",
    "Lime",
    "Mint",
    "Lavender",
    "Plum",
    "Charcoal",
    "Tan",
    "Khaki",
    "Aqua",
    "Emerald",
    "Ruby",
    "Amber"
];
let randomAnimal = ""
let randomColor = ""
async function createJoke(riddle, answer, jokeType) {
    randomAnimal = animals[Math.floor(Math.random() * animals.length)]
    randomColor = colors[Math.floor(Math.random() * colors.length)]
    const body = {
        name: randomColor + "_" + randomAnimal,
        riddle: riddle,
        answer: answer,
        jokeType: jokeType
    };
    console.log(JSON.stringify(body));
    const response = await fetch('/jokes', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body)
    });
    const data = await response.text();
    jokeForm.reset();
    console.log(data);
}
const jokeForm = document.getElementById('jokeForm');

if (jokeForm) {
    jokeForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        console.log("Submit event fired!");
        const riddle = document.getElementById('riddle').value;
        const answer = document.getElementById('answer').value;
        const jokeType = document.getElementById('jokeType').value;

        await createJoke(riddle, answer, jokeType);
    });
}
let main_button = document.getElementById('Main')


main_button.addEventListener('click', function () {
    window.location.href = '/home';
});

let form_button = document.getElementById('form_button');

form_button.addEventListener('click', function () {
    window.location.href = '/form';
});
let home_button = document.getElementById('Home');

home_button.addEventListener('click', function () {
    window.location.href = '/';
});