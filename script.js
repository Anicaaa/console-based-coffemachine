// Create a console-based coffee machine

const menu = [
  { name: "Americano", price: 2 },
  { name: "Espresso", price: 3 },
  { name: "Cappuccino", price: 4 },
];

function displayMenu() {
  console.log("Welcome to the Coffee Machine! Here is our menu:");
  for (let i = 0; i < menu.length; i++) {
    console.log(`${menu[i].name} - $${menu[i].price}`);
  }
}

function processOrder(choice, money) {
  const coffeeChoice = menu[choice - 1];
  const change = money - coffeeChoice.price;

  if (!coffeeChoice) {
    console.log("Sorry that's not on the menu.");
    return;
  }

  if (money >= coffeeChoice.price) {
    console.log(`Here is your ${coffeeChoice.name}.`);
    console.log("Enjoy you coffee!");
    if (change > 0) {
      console.log(`And your $${change} change. Enjoy you coffee!`);
    }
  } else {
    console.log(`Sorry, you need $${coffeeChoice.price - money} extra`);
  }
}

displayMenu();
processOrder(3, 1);
