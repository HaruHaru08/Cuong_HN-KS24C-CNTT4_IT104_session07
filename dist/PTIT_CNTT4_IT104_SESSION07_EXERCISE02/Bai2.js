class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown() {
        if (this.speed <= 0) {
            return console.log("Khong the giam toc do duoc nua");
        }
        return this.speed -= 5;
    }
    speedUp() {
        if (this.speed >= 150) {
            return console.log("Khong the tang toc do duoc nua");
        }
        return this.speed += 5;
    }
    showSpeed() {
        console.log(`Toc Do hien tai la: ${this.speed}`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Ten xe: ${this.name},Toc Do: ${this.speed},Ma xe: ${this.id},So banh rang: ${this.gear}`);
    }
}
let new_bicycle = new Bicycle("Xe dap dua", 30, 1101, 25);
new_bicycle.speedUp();
new_bicycle.showSpeed();
new_bicycle.slowDown();
new_bicycle.showSpeed();
new_bicycle.showInfo();
