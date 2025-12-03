const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/admin", express.static("admin"));


// Load existing orders
let orders = [];
const ORDER_FILE = "orders.json";

if (fs.existsSync(ORDER_FILE)) {
    orders = JSON.parse(fs.readFileSync(ORDER_FILE));
}

// Save orders to file
function saveOrders() {
    fs.writeFileSync(ORDER_FILE, JSON.stringify(orders, null, 2));
}


// API to receive orders from user page
app.post("/api/order", (req, res) => {
    const order = req.body;
    order.id = Date.now();
    orders.push(order);
    saveOrders();
    res.json({ success: true, message: "Order stored", orderId: order.id });
});

// API for admin to read all orders
app.get("/api/orders", (req, res) => {
    res.json(orders);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

// DELETE ONE ORDER BY ID
app.delete("/api/order/:id", (req, res) => {
    const orderId = Number(req.params.id);

    // Filter out the order that should be removed
    orders = orders.filter(order => order.id !== orderId);

    // Save remaining orders
    saveOrders();

    res.json({ success: true, message: "Order removed successfully" });
});
