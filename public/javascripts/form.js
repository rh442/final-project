async function createJoke(riddle, answer, jokeType) {
    const body = {
        name: "Anonymous",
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