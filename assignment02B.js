let pet = {
    name: 'Rex',
    happiness: 50,
    hunger: 50,
    isAwake: true
}

function feed(pet){
    pet.hunger = pet.hunger - 10;
    pet.happiness = pet.happiness + 5;
    console.log(`${pet.name} is eating. Hunger down, happiness up!`);

}


function play(pet){
    pet.happiness = pet.happiness + 10;
    pet.hunger = pet.hunger + 5;
    console.log(`You are playing with ${pet.name}. It seems happy!`);

}

function goToSleep(pet){
    pet.isAwake = 'false';
    console.log(`${pet.name} is now sleeping.`);
}

for(let i = 1; i <= 5;i++){
    console.log(`--- Hour ${i} ---`);
    if(pet.hunger >= 60){
        feed(pet);
        }

        else if(pet.happiness <= 50){
            play(pet);

        }
        pet.happiness = pet.happiness - 2;
        pet.hunger = pet.hunger + 2;
        console.log("Hunger: " +pet.hunger)
        console.log("Happiness: " +pet.happiness)
}

/*let hour = 1;
while(pet.happiness >0 && pet.hunger < 100){
    console.log(`--- Hour ${hour} ---`);
    if(pet.hunger >= 60){
        feed(pet);
        }

        else if(pet.happiness <= 50){
            play(pet);

        }
        pet.happiness = pet.happiness - 2;
        pet.hunger = pet.hunger + 2;
        console.log("Hunger: " +pet.hunger)
        console.log("Happiness: " +pet.happiness)

        hour++;

  // Safety break (optional but good practice)
  if (hour > 20) break;
        
}*/

console.log(`The day is over! ${pet.name}'s final status:`)
console.log("Hunger: " +pet.hunger)
console.log("Happiness: " +pet.happiness)


