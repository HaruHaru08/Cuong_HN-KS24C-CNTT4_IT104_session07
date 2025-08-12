class Employee{
    public name:string;
    protected company:string;
    private phone:string;
    constructor(name:string,company:string,phone:string){
        this.name=name;
        this.company=company;
        this.phone=phone;
    }
    printInfo():void{
        console.log(`Ten nhan vien: ${this.name},Ten cong ty: ${this.company},So lien he: ${this.phone}`);
    }
    getPhone(){
        return this.phone;
    }
}
class Manager extends Employee{
    teamSize:number;
    constructor(name:string,company:string,phone:string,teamSize:number){
        super(name,company,phone);
        this.teamSize=teamSize;
    }
    printInfo(): void {
         console.log(`Ten nhom: ${this.name},Ten cong ty: ${this.company},So lien he: ${this.getPhone()},So luong nhan vien: ${this.teamSize}`);
    }
}
let new_Employee=new Employee("Pham Thanh Dat","Appzz","0912666888");
new_Employee.printInfo();
let new_Manager=new Manager("Black Cover","Hac Boc Nguu","0966668888",20);
new_Manager.printInfo();