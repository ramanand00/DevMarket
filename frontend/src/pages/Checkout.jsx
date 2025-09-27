import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { user } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('khalti');
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!user) {
      toast.error('Please login to complete purchase');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      // For demo purposes - implement actual payment integration
      if (paymentMethod === 'khalti') {
        // Simulate Khalti payment
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Process each project in cart
        for (const item of cartItems) {
          await axios.post('/api/payments/process', {
            projectId: item._id,
            amount: item.price,
            paymentMethod: 'khalti'
          });
        }
        
        toast.success('Payment successful!');
        clearCart();
        navigate('/profile?purchases=true');
      } else if (paymentMethod === 'esewa') {
        // Implement eSewa integration
        toast.success('Redirecting to eSewa...');
      }
    } catch (error) {
      toast.error('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Order Summary */}
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            {cartItems.map(item => (
              <div key={item._id} className="flex justify-between items-center py-3 border-b">
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.technologies.join(', ')}</p>
                </div>
                <span className="font-bold">${item.price}</span>
              </div>
            ))}
            <div className="flex justify-between items-center pt-4 font-bold text-lg">
              <span>Total</span>
              <span>${getCartTotal()}</span>
            </div>
          </div>

          {/* Customer Information */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Customer Information</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <p className="mt-1">{user.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <p className="mt-1">{user.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h3 className="text-xl font-bold mb-4">Payment Method</h3>
            
            <div className="space-y-4 mb-6">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="khalti"
                  checked={paymentMethod === 'khalti'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-blue-600"
                />
                <span>Khalti Digital Wallet</span>
                <img src="/khalti-logo.png" alt="Khalti" className="h-6" />
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="esewa"
                  checked={paymentMethod === 'esewa'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-blue-600"
                />
                <span>eSewa</span>
                <img src="/esewa-logo.png" alt="eSewa" className="h-6" />
              </label>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold disabled:opacity-50"
            >
              {loading ? 'Processing...' : `Pay $${getCartTotal()} with ${paymentMethod === 'khalti' ? 'Khalti' : 'eSewa'}`}
            </button>

            <p className="text-sm text-gray-600 mt-4 text-center">
              Your payment is secure and encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Checkout);