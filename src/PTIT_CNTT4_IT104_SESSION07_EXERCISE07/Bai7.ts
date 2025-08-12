class Accounts{
    accountNumber:number;
    protected balance:number;
    protected history:string[];
    protected status:string;
    constructor(accountNumber:number,balance:number,history:string[],status:string){
        this.accountNumber=accountNumber;
        this.balance=balance;
        this.history=history;
        this.status=status;
    }
    deposit(money:number):void{
        console.log("Nap tien thanh cong");
        this.balance+=money;
        this.history.push(`Nap ${money}`);
    }
    withdraw(money:number):void{
        console.log("Rut tien thanh cong");
        this.balance-=money;
        this.history.push(`Rut ${money}`);
    }
    showHistory():void{
         console.log(`Lich su giao dich:`);
        for (const history of this.history) {
            console.log(history);
        }
    }
}
class SavingAccount extends Accounts{
    interestRate:number;
    constructor(accountNumber:number,banance:number,history:string[],status:string,interestRate:number){
        super(accountNumber,banance,history,status);
        this.interestRate=interestRate;
    }
    withdraw(money: number): void {
        if(this.balance<=0){
            console.log("Khong the rut tien duoc nua");
        }else{
            if(money>this.balance){
                console.log("So tien trong tai khoan khong du");
            }else{
                console.log("Rut tien thanh cong");
                this.balance-=money
                this.history.push(`Rut ${money}`);
            }
        }
    }
}
let new_savingAcc=new SavingAccount(10023,10000000,[],"active",0.04);
new_savingAcc.deposit(50000);
new_savingAcc.withdraw(500000);
new_savingAcc.withdraw(12000000);
new_savingAcc.withdraw(9550000);
new_savingAcc.withdraw(10000);
new_savingAcc.showHistory();
