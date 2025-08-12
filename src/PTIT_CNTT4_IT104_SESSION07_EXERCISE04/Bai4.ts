abstract class Person{
    name:string;
    constructor(name:string){
        this.name=name;
    }
    abstract displayInfo():void;
}
class student extends Person{
    id:number;
    constructor(id:number,name:string){
        super(name);
        this.id=id;
    }
    displayInfo(): void {
        console.log(`Ma Sinh Vien: ${this.id},Ten Sinh Vien: ${this.name}`);
    }
}
class teacher extends Person{
    subject:string;
    constructor(name:string,subject:string){
        super(name);
        this.subject=subject;
    }
    displayInfo(): void {
        console.log(`Ten Thay/Co giao: ${this.name},Mon Hoc: ${this.subject}`);
    }
}
let new_student=new student(1010,"Pham Thanh Dat")
new_student.displayInfo();
let new_teacher=new teacher("Tran Quang Duy","Toan Hoc");
new_teacher.displayInfo();