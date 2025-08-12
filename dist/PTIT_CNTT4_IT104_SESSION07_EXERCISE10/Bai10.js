class MenuItem {
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}
class Table {
    constructor(id, capacity, available) {
        this.id = id;
        this.capacity = capacity;
        this.available = available;
    }
}
class Reservation {
    constructor(id, customerName, tableId) {
        this.id = id;
        this.customerName = customerName;
        this.tableId = tableId;
    }
}
class Order {
    constructor(id, tableId, items) {
        this.id = id;
        this.tableId = tableId;
        this.items = items;
    }
    getTotal() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }
}
class Restaurant {
    constructor() {
        this.menu = [];
        this.tables = [];
        this.reservations = [];
        this.orders = [];
    }
    addMenuItem(item) {
        this.menu.push(item);
        console.log(`Da them mon: ${item.name}`);
    }
    addTable(table) {
        this.tables.push(table);
        console.log(`Da them ban: ${table.id}`);
    }
    makeReservation(customerName, tableId) {
        let table = this.tables.find(table => table.id === tableId);
        if (!table) {
            console.log(`Khong tim thay ban so ${tableId}`);
            return;
        }
        if (!table.available) {
            console.log(`Ban so ${tableId} da duoc dat`);
            return;
        }
        let reservation = new Reservation(this.reservations.length + 1, customerName, tableId);
        this.reservations.push(reservation);
        table.available = false;
        console.log(`Da dat ban so ${tableId} cho ${customerName}`);
    }
    placeOrder(tableId, items) {
        let table = this.tables.find(table => table.id === tableId);
        if (!table) {
            console.log(`Khong tim thay ban so ${tableId}`);
            return;
        }
        if (!table.available) {
            console.log(`Ban so ${tableId} chua duoc dat`);
            return;
        }
        let order = new Order(this.orders.length + 1, tableId, items);
        this.orders.push(order);
        console.log(`Da dat mon cho ban so ${tableId}`);
    }
    generate(tableId) {
        let tableOrders = this.orders.filter(order => order.tableId === tableId);
        if (tableOrders.length === 0) {
            console.log(`Khong co don hang cho so ${tableId}`);
            return;
        }
        let total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);
        console.log(`Tong so tien ban so ${tableId}: ${total} VND`);
        let table = this.tables.find(table => table.id === tableId);
        if (table) {
            table.available = true;
        }
    }
}
