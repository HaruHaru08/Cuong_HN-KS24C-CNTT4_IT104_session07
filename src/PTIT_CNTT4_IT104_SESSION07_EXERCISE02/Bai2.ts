class Vehicle{
    protected name:string;
    protected speed:number;
    protected id:number;
    constructor(name:string,speed:number,id:number){
        this.name=name;
        this.speed=speed;
        this.id=id;
    }
    slowDown():number|void{
         if(this.speed<=0){
            return console.log("Khong the giam toc do duoc nua");
        }
        return this.speed-=5;
    }
    speedUp():number|void{
        if(this.speed>=150){
            return console.log("Khong the tang toc do duoc nua");
        }
        return this.speed+=5;
    }
    showSpeed():void{
        console.log(`Toc Do hien tai la: ${this.speed}`);
    }
}
class Bicycle extends Vehicle{
    private gear:number;
    constructor(name:string,speed:number,id:number,gear:number){
        super(name,speed,id);
        this.gear=gear;
    }
    showInfo():void{
        console.log(`Ten xe: ${this.name},Toc Do: ${this.speed},Ma xe: ${this.id},So banh rang: ${this.gear}`);
    }
}
let new_bicycle=new Bicycle("Xe dap dua",30,1101,25);
new_bicycle.speedUp();
new_bicycle.showSpeed();
new_bicycle.slowDown();
new_bicycle.showSpeed();
new_bicycle.showInfo();