class MenuItem{
    public id:number;
    public name:string;
    public price:number;
    constructor(id:number,name:string,price:number){
        this.id=id;
        this.name=name;
        this.price=price;
    }
}
class Table{
    public id:number;
    public capacity:number;
    public available:boolean;
    constructor(id:number,capacity:number,available:boolean){
        this.id=id;
        this.capacity=capacity;
        this.available=available;
    }
}
class Reservation{
    public id:number;
    public customerName:string;
    public tableId:number;
    constructor(id:number,customerName:string,tableId:number){
        this.id=id;
        this.customerName=customerName;
        this.tableId=tableId;
    }
}
class Order{
    public id:number;
    public tableId:number;
    public items:MenuItem[];
    constructor(id:number,tableId:number,items:MenuItem[]){
        this.id=id;
        this.tableId=tableId;
        this.items=items;
    }
    getTotal(){
        return this.items.reduce((sum,item)=>sum+item.price,0)
    }
}
class Restaurant{
    public menu:MenuItem[]=[];
    public tables:Table[]=[];
    public reservations:Reservation[]=[];
    public orders:Order[]=[];
    addMenuItem(item:MenuItem):void{
        this.menu.push(item);
        console.log(`Da them mon: ${item.name}`);
    }
    addTable(table:Table):void{
        this.tables.push(table);
        console.log(`Da them ban: ${table.id}`);
    }
    makeReservation(customerName:string,tableId:number):void{
        let table=this.tables.find(table=>table.id===tableId);
        if(!table){
            console.log(`Khong tim thay ban so ${tableId}`);
            return;
        }
        if(!table.available){
            console.log(`Ban so ${tableId} da duoc dat`);
            return;
        }
        let reservation=new Reservation(
            this.reservations.length +1,
            customerName,
            tableId,
        );
        this.reservations.push(reservation);
        table.available=false;
        console.log(`Da dat ban so ${tableId} cho ${customerName}`);
    }
    placeOrder(tableId:number,items:MenuItem[]):void{
         let table=this.tables.find(table=>table.id===tableId);
        if(!table){
            console.log(`Khong tim thay ban so ${tableId}`);
            return;
        }
        if(!table.available){
            console.log(`Ban so ${tableId} chua duoc dat`);
            return;
        }
        let order=new Order(this.orders.length +1,tableId,items);
        this.orders.push(order);
        console.log(`Da dat mon cho ban so ${tableId}`);
    }
    generate(tableId:number):void{
        let tableOrders=this.orders.filter(order => order.tableId===tableId);
        if(tableOrders.length===0){
            console.log(`Khong co don hang cho so ${tableId}`);
            return;
        }
        let total=tableOrders.reduce((sum,order)=>sum+order.getTotal(),0);
        console.log(`Tong so tien ban so ${tableId}: ${total} VND`);
        let table=this.tables.find(table=>table.id===tableId);
        if(table){
            table.available=true;
        }
    }
}
