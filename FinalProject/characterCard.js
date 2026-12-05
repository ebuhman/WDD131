import characters from "./character.js";

const characterGrid = document.querySelector("#characters");
const dialog = document.querySelector('#character-dialog');

function fillList(selector, items) {
    const list = dialog.querySelector(selector);
    const listItems = items.map((text) => {
        const item = document.createElement("li");
        item.textContent = text;
        return item;
    });

    list.replaceChildren(...listItems);
}

characters.forEach((character) => {
    const card = document.createElement('button');
    card.type = "button";
    card.className = "character-card";
    card.setAttribute("aria-label", `Choose ${character.name}`);
    card.classList.add("character-card");

    const image = document.createElement('img');
    image.src = character.image;
    image.alt = `${character.name} image`;
    image.classList.add("character-image");

    image.loading = "lazy";
    image.width = 180;
    image.height = 180;

    const characterName = document.createElement('span');
    if (character.name == "Bedman") {
        characterName.textContent = "Bedman?";
    }
    else {
        characterName.textContent = character.name;
    }
    characterName.classList.add("character-name")

    card.append(image, characterName);
    characterGrid.appendChild(card);

    card.addEventListener("click", () => {
        dialog.querySelector("#modal-name").textContent = character.name;
        dialog.querySelector("#modal-type").textContent = character.type;
        dialog.querySelector("#modal-ease").textContent = character.easeOfUse;

        fillList("#modal-pros", character.pros);
        fillList("#modal-cons", character.cons);

        const art = dialog.querySelector("#modal-art");
        art.src = `Assets/Characters/${encodeURIComponent(character.name)}.webp`;


        dialog.showModal();
    });
});
