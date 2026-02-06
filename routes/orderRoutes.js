const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const axios = require('axios');

// 1. Create New Order
router.post('/', async (req, res) => {
    try {
        const { orderItems, shippingAddress, paymentMethod, totalPrice, user } = req.body;
        if (!orderItems || orderItems.length === 0) {
            return res.status(400).json({ message: 'No order items' });
        }
        const order = new Order({
            user: user && user !== "Guest" ? user : null,
            orderItems,
            shippingAddress,
            paymentMethod,
            totalPrice
        });
        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// 2. Admin: Get All Orders
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find({}).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders" });
    }
});

// 3. Admin: Update Order Status Manual
router.put('/:id/status', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (order) {
            order.status = req.body.status || order.status;
            if (req.body.status === 'Delivered') {
                order.isPaid = true;
                order.paidAt = Date.now();
            }
            const updatedOrder = await order.save();
            res.json(updatedOrder);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 4. Admin: Send Order to Steadfast Courier
router.post('/:id/send-steadfast', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });

        // Data Formatting according to Documentation
        const cleanPhone = order.shippingAddress.phone.replace(/\D/g, "").slice(-11);
        
        const steadFastData = {
            invoice: order._id.toString().slice(-8), // Mongo ID-r sesh 8 digit (Documentation-e invoice string)
            recipient_name: order.shippingAddress.name,
            recipient_phone: cleanPhone,
            recipient_address: `${order.shippingAddress.address}, ${order.shippingAddress.city}`,
            cod_amount: Math.round(order.isPaid ? 0 : order.totalPrice), // Strictly Integer
            note: "UDDOM Order - Handle with care"
        };

        const response = await axios.post('https://portal.steadfast.com.bd/api/v1/create_order', steadFastData, {
            headers: {
                'Api-Key': 'cxlejkvtrrvx7y7mfmnrmyzq',
                'Secret-Key': 'vq4swufgmirdt3uqjofeeyn7zjgmwmaw',
                'Content-Type': 'application/json'
            }
        });

        // 200 status asle order success
        if (response.data.status === 200) {
            order.status = 'Processing';
            await order.save();
            res.status(200).json({ 
                success: true, 
                message: "Sent to Steadfast Successfully!", 
                data: response.data 
            });
        } else {
            // Steadfast error message console-e dekhbo
            console.error("Steadfast API Response Error:", response.data);
            res.status(400).json({ 
                success: false, 
                message: "Courier API Error", 
                details: response.data.errors 
            });
        }
    } catch (error) {
        // Axios Error Details
        if (error.response) {
            console.error("STEADFAST SERVER ERROR:", error.response.data);
            res.status(500).json({ message: "Steadfast Server Error", detail: error.response.data });
        } else {
            console.error("Network Error:", error.message);
            res.status(500).json({ message: "Courier Connection Failed" });
        }
    }
});

module.exports = router;