class Person {
    constructor(name) {
        this.name = name;
    }
}
class student extends Person {
    constructor(id, name) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Ma Sinh Vien: ${this.id},Ten Sinh Vien: ${this.name}`);
    }
}
class teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Ten Thay/Co giao: ${this.name},Mon Hoc: ${this.subject}`);
    }
}
let new_student = new student(1010, "Pham Thanh Dat");
new_student.displayInfo();
let new_teacher = new teacher("Tran Quang Duy", "Toan Hoc");
new_teacher.displayInfo();
