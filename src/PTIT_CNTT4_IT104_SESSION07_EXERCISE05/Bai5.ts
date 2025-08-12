abstract class Account{
    id:string;
    userName:string;
    private password:string;
    isLogin:boolean;
    role:string;
    constructor(id:string,name:string,password:string,isLogin:boolean,role:string){
        this.id=id;
        this.userName=name;
        this.password=password;
        this.isLogin=isLogin;
        this.role=role;
    }
    abstract login():void;
    logout():void{
        if(this.isLogin===true){
            console.log("Dang xuat thanh cong");
            this.isLogin=false;
        }else{
            console.log();
        }
    }
}
class userAcc extends Account{
    status:boolean;
    constructor(id:string,name:string,password:string,isLogin:boolean,role:string,status:boolean){
        super(id,name,password,isLogin,role);
        this.status=status;
    }
    login(): void {
        if(this.status===true){
            console.log("Dang nhap thanh cong");
            this.isLogin=true;
        }else{
            console.log("Tai khoan da bi khoa");
        }
    }
}
let new_userAcc=new userAcc("abc10101","datdz","datdz2244@",true,"user",true);
let _new_userAcc=new userAcc("abc10101","datdz","datdz2244@",true,"user",false);
new_userAcc.login();
new_userAcc.logout();
_new_userAcc.login();