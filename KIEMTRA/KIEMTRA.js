let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuot không day Logitech", price: 45, category: "Phu kien", inStock: true },
{ id: "P03", name: "Ban phím Cơ Keychron", price: 95, category: "Phụ kien", inStock: false },
{ id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phu kien", inStock: true }
];

function ProductsSorted(products) {
    return products
        .filter(product => product.inStock === true)
        .sort((a, b) => b.price - a.price);
}

function getNames(products) {
    return products
        .filter(product => product.category === "Phụ kiện")
        .map(product => product.name);
}

function TotalValue(products) {
    return products
        .filter(product => product.inStock === true)
        .reduce((total, product) => total + product.price, 0);
}
console.log("Danh sách ưu tiên:");
console.log(ProductsSorted(products));

console.log("Danh sách tên phụ kiện:");
console.log(getNames(products));

console.log("Tổng số tiền hàng:");
console.log(TotalValue(products));