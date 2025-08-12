class _Accounts {
    constructor(accountNumber, balance, history, status) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = history;
        this.status = status;
    }
    deposit(money) {
        console.log("Nap tien thanh cong");
        this.balance += money;
        this.history.push(`Nap ${money}`);
    }
    withdraw(money) {
        console.log("Rut tien thanh cong");
        this.balance -= money;
        this.history.push(`Rut ${money}`);
    }
    showHistory() {
        console.log(`Lich su giao dich:`);
        for (const history of this.history) {
            console.log(history);
        }
    }
}
class _SavingAccount extends _Accounts {
    constructor(accountNumber, balance, history, status, interestRate) {
        super(accountNumber, balance, history, status);
        this.interestRate = interestRate;
    }
    withdraw(money) {
        if (this.balance <= 0) {
            console.log("Khong the rut tien duoc nua");
        }
        else {
            if (money > this.balance) {
                console.log("So tien trong tai khoan khong du");
            }
            else {
                console.log("Rut tien thanh cong");
                this.balance -= money;
                this.history.push(`Rut ${money}`);
            }
        }
    }
}
class CheckingAccount extends _Accounts {
    constructor(accountNumber, balance, history, status, overdraftLimit) {
        super(accountNumber, balance, history, status);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(money) {
        if (money > this.overdraftLimit) {
            console.log("So tien muon rut vuot qua han muc co the rut");
        }
        else {
            console.log("Rut tien thanh cong");
            this.balance -= money;
            this.history.push(`Rut ${money}`);
        }
    }
}
let _new_savingAcc = new CheckingAccount(10023, 10000000, [], "active", 2000000);
_new_savingAcc.deposit(500000);
_new_savingAcc.withdraw(800000);
_new_savingAcc.withdraw(3000000);
_new_savingAcc.showHistory();
