abstract class Animal{
    name:string;
    constructor(name:string){
        this.name=name;
    }
    abstract makeNoise():string;
    printName():void{
        console.log(`Ten Dong Vat: ${this.name}`);
    }
}
class Cat extends Animal{
    name:string;
    makeNoise(): string {
        return `meo meo`
    }
}
class Dog extends Animal{
    name:string;
    makeNoise(): string {
        return `gau gau`
    }
}
let new_Cat=new Cat("meo xiem");
new_Cat.printName()
console.log(new_Cat.makeNoise());
let new_Dog=new Dog("Cho Ngao");
new_Dog.printName();
console.log(new_Dog.makeNoise());