class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Ten nhan vien: ${this.name},Ten cong ty: ${this.company},So lien he: ${this.phone}`);
    }
    getPhone() {
        return this.phone;
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        console.log(`Ten nhom: ${this.name},Ten cong ty: ${this.company},So lien he: ${this.getPhone()},So luong nhan vien: ${this.teamSize}`);
    }
}
let new_Employee = new Employee("Pham Thanh Dat", "Appzz", "0912666888");
new_Employee.printInfo();
let new_Manager = new Manager("Black Cover", "Hac Boc Nguu", "0966668888", 20);
new_Manager.printInfo();
