//Next Steps: find potion from activeIngredientList, find ingredients from activePotionList
// get readIngredientsFromFile() to run once when page is loaded.


const btnElList = document.querySelectorAll('.potion,.ingredient');
const activeIngredientList = [];
const activePotionList = [];
const toGetList = document.getElementById('toGetList');
const toBrewList = document.getElementById('canBrewList');
let ingredients;


// The format for the components is as follows:
// Component Name
// -----------------------------
// Wt=weight each   V=value each
// (Effect 1, Effect 2, Effect 3, Effect 4)
class Ingredient {
    constructor(name, weight, value, effects) {
        this.name = name;
        this.weight = weight;
        this.value = value;
        this.effects = effects;
    }
}


window.onload = function() {
    console.log("window.onload start");
    // Read ingredients from the file and log them to the console
    readIngredientsFromFile().then(results => {
        ingredients = results;
        console.log("loaded: ", ingredients);
    })
};


async function readIngredientsFromFile(path = 'components.txt') {

    const response = await fetch(path);
    const text = await response.text();

    return text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => {
        const [name, weight, value, effects] = line.split(',');
        return {
            name,
            weight: parseFloat(weight),
            value: parseFloat(value),
            effects: effects.split(' - ').map(e => e.trim()),
        };
    });

}

btnElList.forEach((btnEl) => {
    btnEl.addEventListener('click', () => {
        let btnClass = btnEl.classList;
        let ingredientName = btnEl.textContent;

        if (!btnClass.contains('active')) {
            
            if (btnClass.contains('potion')) {
                add2ActivePotionList(ingredientName);
                add2toGetList(ingredientName);
            }else if (btnClass.contains('ingredient')) {
                add2ActiveIngredients(ingredientName);
                add2canBrewList(ingredientName);
            }

        }else if (btnClass.contains('active')) {
            
            if(btnClass.contains('potion')) {
                rmActivePotion(ingredientName);
                rmtoGetList(ingredientName);
            }else if (btnClass.contains('ingredient')) {
                rmActiveIngredient(ingredientName);
                rmcanBrewList(ingredientName);
            }
            
        }
        btnEl.classList.toggle('active');
    });
});


function add2toGetList(ingredientName) {
    const name = ingredientName;
    const nameList = document.getElementById('toGetList');
    const newNameItem = document.createElement('li');
    newNameItem.textContent = name;
    nameList.appendChild(newNameItem);
}

function rmtoGetList(ingredientName) {
    const nameList = document.getElementById('toGetList');
    const nameItems = nameList.getElementsByTagName('li');
    for (let i = 0; i < nameItems.length; i++) {
        if (nameItems[i].textContent === ingredientName) {
            nameList.removeChild(nameItems[i]);
            break;
        }
    }
}
//ToDo: get to postPotion names from activePotionList
function add2canBrewList(potionName) {
    const name = potionName;
    const nameList = document.getElementById('canBrewList');
    const newNameItem = document.createElement('li');
    newNameItem.textContent = name;
    nameList.appendChild(newNameItem);
}

function rmcanBrewList(potionName) {
    const nameList = document.getElementById('canBrewList');
    const nameItems = nameList.getElementsByTagName('li');
    for (let i = 0; i < nameItems.length; i++) {
        if (nameItems[i].textContent === potionName) {
            nameList.removeChild(nameItems[i]);
            break;
        }
    }
}

function add2ActivePotionList(potionName) {
    if (!activePotionList.includes(potionName)) {
        activePotionList.push(potionName);
    }
}

function rmActivePotion(potionName) {
    const index = activePotionList.indexOf(potionName);
    if (index !== -1) {
        activePotionList.splice(index, 1);
    }
}

function add2ActiveIngredients(ingredientName) {
    let ing = findIngredient(ingredientName)
    if (!activeIngredientList.includes(ing)) {
        activeIngredientList.push(ing);
        console.log(activeIngredientList);
    }
}

function rmActiveIngredient(ingredientName) {
    const index = activeIngredientList.findIndex(i => i.name === ingredientName);
    if (index !== -1) {
        activeIngredientList.splice(index, 1);
        console.log(activeIngredientList);
    }
}

function check4Potions(){
    

}

function findIngredient(ingredientName){
    let ing = ingredients.find(i => i.name === ingredientName);

    if(!ing){
        console.warn('Ingredient not found:', ingredientName);
    }else if(!activeIngredientList.includes(ing)){
        return ing;
    }
   
}