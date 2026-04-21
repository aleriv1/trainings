// #region beast feast

function feast(beast, dish) {
  //your function here
  if (
    beast[0] === dish[0] &&
    beast[beast.length - 1] === dish[dish.length - 1]
  ) {
    return true;
  }
  return false;
}

// const result = feast("tiger", "tor");
const result = feast("great blue heron", "garlic naan");

// console.log(result);

// #region another

function feast(beast, dish) {
  return beast.first() + beast.last() == dish.first() + dish.last();
}

String.prototype.first = function () {
  return this[0];
};

String.prototype.last = function () {
  return this[this.length - 1];
};
//

function feast(beast, dish) {
  return dish.startsWith(beast[0]) && dish.endsWith(beast[beast.length - 1]);
}

function feast(beast, dish) {
  return beast[0] === dish[0] && beast.slice(-1) === dish.slice(-1);
}

function feast(beast, dish) {
  return beast.at(0) == dish.at(0) && beast.at(-1) == dish.at(-1);
}

// #endregion another

// #endregion beast feast

// #region Witcher's Contract: The Bestiary

/* Lore
Geralt has taken on a new contract, but the peasants, as usual, didn't understand much. They cannot describe the creature itself, but they managed to tell him what it fears and hides from. You need to help Geralt check his Bestiary and accurately identify what he is hunting, so the witcher can properly prepare his oils and potions.

Your Task
Write a function identifyMonster(weaknesses, bestiary) that matches the monster's fears from the peasants' tales with the knowledge from the Bestiary. The function must return the name of the monster whose vulnerabilities include all the weaknesses listed by the peasants.

Input
weaknesses (Array of Strings): A list of weaknesses noticed by the peasants. For example: ["Igni", "Silver"].

bestiary (Object): A reference guide where the key is the monster's name and the value is an array of its known vulnerabilities.

Output
monster_name (String): The name of the identified monster.

If no creature from the Bestiary fits the description, the function should return the string "Unknown monster". */

const bestiaryW = {
  Griffin: ["Grapeshot", "Hybrid Oil", "Aard"],
  Noonwraith: ["Yrden", "Moon Dust", "Specter Oil"],
  Drowner: ["Igni", "Necrophage Oil"],
};

const peasantsData = ["Igni", "Necrophage Oil"];

function identifyMonster(observedWeaknesses, bestiary) {
  // Write your code here, before the darkness consumes you...
  let monster = "Unknown monster";
  const bestiaryData = Object.entries(bestiary);

  bestiaryData.forEach((bData) => {
    const sumWeak = [];
    observedWeaknesses.forEach((obsWeak) => {
      if (bData[1].includes(obsWeak)) {
        sumWeak.push(true);
      }
    });
    if (sumWeak.length === observedWeaknesses.length) {
      monster = bData[0];
      return;
    }
  });

  return monster;
}

const resB = identifyMonster(peasantsData, bestiaryW);
console.log(resB);

/* 
В одном из тестов на codewars сообщается

Random Tests
Should pass 50 random test cases
Failed testing for weaknesses: [Black Blood]: expected 'Unknown monster' to equal 'Bruxa'

В чём может быть косяк
 */

function identifyMonster(observedWeaknesses, bestiary) {
  for (const [monseter, weakness] of Object.entries(bestiary)) {
    if (observedWeaknesses.every((w) => weakness.includes(w))) {
      return monseter;
    }
  }
  return "Uknown monster";
}

// #endregion Witcher's Contract: The Bestiary

// #endregion Witcher's Contract: The Bestiary
