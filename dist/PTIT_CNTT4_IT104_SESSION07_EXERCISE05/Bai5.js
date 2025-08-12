class Account {
    constructor(id, name, password, isLogin, role) {
        this.id = id;
        this.userName = name;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    logout() {
        if (this.isLogin === true) {
            console.log("Dang xuat thanh cong");
            this.isLogin = false;
        }
        else {
            console.log();
        }
    }
}
class userAcc extends Account {
    constructor(id, name, password, isLogin, role, status) {
        super(id, name, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status === true) {
            console.log("Dang nhap thanh cong");
            this.isLogin = true;
        }
        else {
            console.log("Tai khoan da bi khoa");
        }
    }
}
let new_userAcc = new userAcc("abc10101", "datdz", "datdz2244@", true, "user", true);
let _new_userAcc = new userAcc("abc10101", "datdz", "datdz2244@", true, "user", false);
new_userAcc.login();
new_userAcc.logout();
_new_userAcc.login();
