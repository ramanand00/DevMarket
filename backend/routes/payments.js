const express = require('express');
const axios = require('axios');
const router = express.Router();
const auth = require('../middleware/auth');
const Project = require('../models/Project');
const User = require('../models/User');

// Process payment
router.post('/process', auth, async (req, res) => {
  try {
    const { projectId, amount, paymentMethod } = req.body;
    
    // Verify project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Verify amount
    if (project.price !== amount) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    // Process payment based on method
    let paymentResult;
    if (paymentMethod === 'khalti') {
      paymentResult = await processKhaltiPayment(req.body);
    } else if (paymentMethod === 'esewa') {
      paymentResult = await processEsewaPayment(req.body);
    } else {
      return res.status(400).json({ message: 'Invalid payment method' });
    }

    if (paymentResult.success) {
      // Update project sales
      project.salesCount += 1;
      await project.save();

      // Add to user's purchased projects
      await User.findByIdAndUpdate(req.user.userId, {
        $addToSet: { purchasedProjects: projectId }
      });

      res.json({ 
        success: true, 
        message: 'Payment successful',
        transactionId: paymentResult.transactionId
      });
    } else {
      res.status(400).json({ message: paymentResult.message });
    }
  } catch (error) {
    res.status(500).json({ message: 'Payment processing error' });
  }
});

// Khalti Payment Verification
router.post('/khalti/verify', async (req, res) => {
  try {
    const { token, amount } = req.body;
    
    const response = await axios.post('https://khalti.com/api/v2/payment/verify/', {
      token,
      amount
    }, {
      headers: {
        'Authorization': `Key ${process.env.KHALTI_SECRET_KEY}`
      }
    });

    if (response.data.idx) {
      res.json({ 
        success: true, 
        transactionId: response.data.idx,
        message: 'Payment verified successfully'
      });
    } else {
      res.status(400).json({ success: false, message: 'Payment verification failed' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Payment verification error' });
  }
});

// Mock payment processing functions
async function processKhaltiPayment(paymentData) {
  // Simulate Khalti payment processing
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId: 'khalti_' + Math.random().toString(36).substr(2, 9)
      });
    }, 1000);
  });
}

async function processEsewaPayment(paymentData) {
  // Simulate eSewa payment processing
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId: 'esewa_' + Math.random().toString(36).substr(2, 9)
      });
    }, 1000);
  });
}

module.exports = router;