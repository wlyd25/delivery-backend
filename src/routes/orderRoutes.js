import express from "express";
const router = express.Router();

// بيانات مؤقتة  في الذاكرة (orders)
const orders = [];

// استرجاع كل الطلبات (GET)
router.get("/", (req, res) => {
    res.status(200).json(orders);
});

// (id)  GET استرجاع طلب واحد حسب 
router.get("/:id", (req, res) => {
    const {id} = req.params;
    const order = orders.find(o => o.id === id);
    if (!order) return  res.status(404).json({message:"order not found"}); 
     res.status(200).json(order);
});

// POST - انشاء طلب جديد 
router.post("/", (req, res) => {
    const {id, customer, items, status} = req.body;
    if (!id || !customer || !items){
        return res.status(400).json({message: "missing required fielbs"});
    }
    const newOrder = {id, customer, items ,status: status || "pending"};
    orders.push(newOrder);
    res.status(201).json(newOrder);
});

// PUT - تحديث الطلب
router.put("/id",(req, res) => {
    const {id} = req.params;
    const orderIndex = orders.findIndex((o)=> o.id);
    if (orderIndex === -1) {
        res.status(404).json({message: "order not found"});};
    orders[orderIndex] = {...orders[orderIndex], ...res.body};
     res.status(404).json(orders[orderIndex])
});

// DELETE - حذف الطلب
router.delete("/id",(req, res) => {
    const {id} = req.params;
    const orderIndex = orders.findIndex((o)=> o.id);
    if (orderIndex === -1) {
        res.status(404).json({message: "order not found"});};
    orders.splice(orderIndex,1);
     res.status(404).json({message: "order deleted successfully"});
});

export default router;