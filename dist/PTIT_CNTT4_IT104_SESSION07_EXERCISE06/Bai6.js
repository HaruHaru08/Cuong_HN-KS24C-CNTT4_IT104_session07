class _Account {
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
class _userAcc extends _Account {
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
class adminAcc extends _Account {
    constructor(id, name, password, isLogin, role, users) {
        super(id, name, password, isLogin, role);
        this.users = users;
    }
    login() {
        console.log("Dang nhap thanh cong");
    }
    banUser(id) {
        let user = this.users.find(user => user.id === id);
        if (user) {
            console.log("Ban Thanh cong");
            user.status = false;
        }
        else {
            console.log("Khong tim thay user can ban");
        }
    }
}
let new_userAccs = new _userAcc("abc10101", "datdz", "datdz2244@", true, "user", true);
let _new_userAccs = new _userAcc("abc10102", "duy", "duy2588@", true, "user", false);
let new_adminAcc = new adminAcc("admin1001", "admin", "admin123@", true, "admin", [new_userAccs, _new_userAccs]);
new_adminAcc.banUser("abc10101");
new_userAccs.login();
