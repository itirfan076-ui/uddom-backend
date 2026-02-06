const express = require('express');
const router = express.Router();

// Mock OTP storage (Ekhonkar moto memory-te rakhchi)
let otpStore = {}; 

// @route   POST /api/otp/send
router.post('/send', async (req, res) => {
    try {
        const { phone } = req.body;
        if (!phone) {
            return res.status(400).json({ message: "Phone number is required" });
        }

        // 4 Digiter random OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        
        // OTP-ti phone number-er against-e save kora holo
        otpStore[phone] = otp;

        // Terminal/Console-e OTP-ti dekhabe (Eitai amader SMS ekhon)
        console.log("----------------------------");
        console.log(`NEW OTP FOR ${phone}: ${otp}`);
        console.log("----------------------------");

        res.status(200).json({ message: "OTP sent successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error sending OTP", error: error.message });
    }
});

// @route   POST /api/otp/verify
router.post('/verify', async (req, res) => {
    try {
        const { phone, otp } = req.body;
        if (otpStore[phone] && otpStore[phone] === otp) {
            delete otpStore[phone]; // Verify hole muche fela holo
            res.status(200).json({ success: true, message: "OTP Verified!" });
        } else {
            res.status(400).json({ success: false, message: "Invalid OTP" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error verifying OTP" });
    }
});

module.exports = router;