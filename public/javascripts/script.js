function toggleAnswer(button) {
    let answer = button.previousElementSibling;

    if (answer.style.display === "none") {
        answer.style.display = "block";
        button.innerHTML = "Hide Answer";
    } else {
        answer.style.display = "none";
        button.innerHTML = "Show Answer";
    }
}
let category = document.getElementById('category')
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
// 2. Create variables for each interactive DOM element
const addItemButton = document.getElementById('add-item-button');
// add more variables below
const list = document.getElementById('list');
const sortDateBtn = document.getElementById('sort_date');
const punBtn = document.getElementById('pun_filter')
const riddleBtn = document.getElementById('riddle_filter')
const clrBtn = document.getElementById('clear_filter')

////////////////////////////////////////////////////////////////
// 1. Start with an array of strings (ex: "grapes", "bread", "tea")*
let jokesList = [];
let filteredList = [];
async function getJokes() {
    const response = await fetch('/jokes');
    const jokes = await response.json();

    jokesList = jokes;
    filteredList = jokes
    console.log(jokesList);
    updateList();
}

getJokes();
// 3. Write a function to display all items in the #list element*
function updateList() {
    list.innerHTML = '';

    for (let i = 0; i < filteredList.length; i++) {
        const jokeElement = document.createElement('h2');
        const ansElement = document.createElement('h3');
        const authElement = document.createElement('p');
        const timeElement = document.createElement('p');
        const liElement = document.createElement('li');
        const buttonElement = document.createElement('button');

        liElement.setAttribute('id', filteredList[i]._id);

        jokeElement.innerText = filteredList[i].riddle;
        ansElement.innerText = filteredList[i].answer;
        ansElement.style.display = 'none';
        authElement.innerText = "- " + filteredList[i].name;
        timeElement.innerText = "( " + new Date(filteredList[i].createdAt).toLocaleDateString() + " )";

        buttonElement.innerText = "Show Answer";
        buttonElement.addEventListener('click', function () {
            toggleAnswer(buttonElement);
        });

        liElement.appendChild(jokeElement);
        liElement.appendChild(authElement);
        liElement.appendChild(timeElement);
        liElement.appendChild(ansElement);
        liElement.appendChild(buttonElement);

        list.appendChild(liElement);
    }
}
let sorted = false;
// 5. Sort items alphabetically when sortBtn is clicked
sortDateBtn.addEventListener("click", () => {
    // add your code here
    // 1. sort the list
    if (!sorted) {
        filteredList.sort(function (a, b) {

            return new Date(b.createdAt) - new Date(a.createdAt);

        });
        sortDateBtn.innerText = "Sort by Dates ↓"
        sorted = !sorted
    }
    else {
        filteredList.sort(function (a, b) {

            return new Date(a.createdAt) - new Date(b.createdAt);

        });
        sortDateBtn.innerText = "Sort by Dates ↑ "
        sorted = !sorted
    }

    // 2. update the list
    updateList();
});
punBtn.addEventListener("click", () => {
    filteredList = jokesList.filter(function (joke) {
        category.innerText = "Puns";
        return joke.jokeType === "Pun";
    });

    updateList();
})
riddleBtn.addEventListener("click", () => {
    filteredList = jokesList.filter(function (joke) {
        category.innerText = "Riddles";
        return joke.jokeType === "Riddle";
    });

    updateList();
})
clrBtn.addEventListener('click', () => {
    category.innerText = "ALL";
    filteredList = jokesList;
    updateList()
})
///////////////////////////
///////Other
//////////////////////////
















