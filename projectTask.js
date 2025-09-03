class Beverage {
   constructor(name, ounces, container = 'Bottle', isCold = false) {
        this.name = name;
        this.ounces = ounces;
        this.container = container;
        this.isCold = isCold;
        this.describe = function(){
        if(isCold === false){
            console.log(`${this.name} is ${this.ounces} ounces and is in a ${this.container} and is hot.`);
            } else {
            console.log(`${this.name} is ${this.ounces} ounces and is in a ${this.container} and is cold.`);
            }
        }
    }
    refrigerate(){
        this.isCold = true;
        console.log(`${this.name} is cold and needs to be refrigerated.`);
    }

}

let coffee = new Beverage('Coffee', 12, 'Cup');
let soda = new Beverage('Dr. Pepper', 16, 'Bottle', true);
let beer = new Beverage('Busch Latte', 16, 'Bottle', true);

console.log(coffee);
coffee.describe();
coffee.refrigerate();
console.log(soda);
soda.describe();
console.log(beer);
beer.describe();