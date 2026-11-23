// API calls are asynchronous
async function getCatFact() {
    const url = "https://catfact.ninja/fact";

    const response = await fetch(url);
    console.log(response);
    const data = await response.json()

}

const button = document.querySelector('button');
button.addEventListener("click", () => {
    getCatFact();
});

function displayfact(fact)