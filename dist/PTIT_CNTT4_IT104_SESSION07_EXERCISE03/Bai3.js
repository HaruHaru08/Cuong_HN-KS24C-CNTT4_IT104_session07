class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Ten Dong Vat: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        return `meo meo`;
    }
}
class Dog extends Animal {
    makeNoise() {
        return `gau gau`;
    }
}
let new_Cat = new Cat("meo xiem");
new_Cat.printName();
console.log(new_Cat.makeNoise());
let new_Dog = new Dog("Cho Ngao");
new_Dog.printName();
console.log(new_Dog.makeNoise());
