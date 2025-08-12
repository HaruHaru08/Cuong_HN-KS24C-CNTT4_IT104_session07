abstract class _Account{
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
class _userAcc extends _Account{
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
class adminAcc extends _Account{
    users:_userAcc[];
    constructor(id:string,name:string,password:string,isLogin:boolean,role:string,users:_userAcc[]){
        super(id,name,password,isLogin,role);
        this.users=users;
    }
    login(): void {
        console.log("Dang nhap thanh cong");
    }
    banUser(id:string):void{
        let user=this.users.find(user=>user.id===id);
        if(user){
            console.log("Ban Thanh cong");
            user.status=false
        }else{
            console.log("Khong tim thay user can ban");
        }
    }
}
let new_userAccs=new _userAcc("abc10101","datdz","datdz2244@",true,"user",true);
let _new_userAccs=new _userAcc("abc10102","duy","duy2588@",true,"user",false);
let new_adminAcc=new adminAcc("admin1001","admin","admin123@",true,"admin",[new_userAccs,_new_userAccs]);
new_adminAcc.banUser("abc10101");
new_userAccs.login();
