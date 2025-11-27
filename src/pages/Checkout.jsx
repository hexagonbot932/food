import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChefHat, Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  };

  const saveCart = (newCart) => {
    localStorage.setItem('cart', JSON.stringify(newCart));
    setCart(newCart);
  };

  const updateQuantity = (itemId, delta) => {
    const newCart = cart.map(item => {
      if (item.menu_item_id === itemId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    saveCart(newCart);
  };

  const removeItem = (itemId) => {
    const newCart = cart.filter(item => item.menu_item_id !== itemId);
    saveCart(newCart);
    toast.success('Item removed from cart');
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }

    if (!customerName || !customerEmail || !customerPhone || !deliveryAddress) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderData = {
        items: cart,
        total: parseFloat(getTotal()),
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        delivery_address: deliveryAddress
      };

      const response = await axios.post(`${API}/orders`, orderData);
      
      toast.success('Order placed successfully! 🎉');
      
      // Clear cart
      localStorage.removeItem('cart');
      setCart([]);
      
      // Reset form
      setCustomerName('');
      setCustomerEmail('');
      setCustomerPhone('');
      setDeliveryAddress('');
      
      setTimeout(() => {
        navigate('/');
      }, 2000);
      
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      {/* Navbar */}
      <nav className="glass fixed top-0 left-0 right-0 z-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <ChefHat className="w-8 h-8 text-amber-600" />
            <h1 className="text-2xl font-bold text-amber-900" style={{fontFamily: 'Playfair Display, serif'}}>Food Gallery</h1>
          </div>
          <div className="flex gap-4 items-center">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="text-amber-900 hover:text-amber-700 hover:bg-amber-100"
              data-testid="nav-home-btn"
            >
              Home
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/menu')}
              className="text-amber-900 hover:text-amber-700 hover:bg-amber-100"
              data-testid="nav-menu-btn"
            >
              Menu
            </Button>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <Button
            variant="ghost"
            onClick={() => navigate('/menu')}
            className="mb-6 text-amber-700 hover:text-amber-900"
            data-testid="back-to-menu-btn"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Menu
          </Button>

          <div className="text-center mb-12">
            <h1 className="hero-title text-5xl sm:text-6xl text-amber-950 mb-4" data-testid="checkout-title">
              Checkout
            </h1>
            <p className="text-lg text-amber-700">Complete your order</p>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-20" data-testid="empty-cart-message">
              <ShoppingBag className="w-24 h-24 text-amber-300 mx-auto mb-6" />
              <h2 className="text-3xl font-semibold text-amber-900 mb-4" style={{fontFamily: 'Playfair Display, serif'}}>Your cart is empty</h2>
              <p className="text-amber-700 mb-8">Add some delicious items from our menu!</p>
              <Button 
                size="lg"
                onClick={() => navigate('/menu')}
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 rounded-full"
                data-testid="browse-menu-btn"
              >
                Browse Menu
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Cart Items */}
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-amber-950" style={{fontFamily: 'Playfair Display, serif'}}>Your Order</h2>
                <div className="space-y-4" data-testid="cart-items">
                  {cart.map((item) => (
                    <div key={item.menu_item_id} className="bg-white rounded-2xl p-4 shadow-md border border-amber-100" data-testid={`cart-item-${item.menu_item_id}`}>
                      <div className="flex gap-4">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-xl"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-amber-950 mb-1">{item.name}</h3>
                          <p className="text-amber-600 font-bold mb-3">${item.price}</p>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-amber-100 rounded-full px-3 py-1">
                              <Button 
                                size="sm"
                                variant="ghost"
                                onClick={() => updateQuantity(item.menu_item_id, -1)}
                                className="h-6 w-6 p-0 hover:bg-amber-200 rounded-full"
                                data-testid={`decrease-qty-${item.menu_item_id}`}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="font-semibold text-amber-900 w-6 text-center" data-testid={`item-quantity-${item.menu_item_id}`}>{item.quantity}</span>
                              <Button 
                                size="sm"
                                variant="ghost"
                                onClick={() => updateQuantity(item.menu_item_id, 1)}
                                className="h-6 w-6 p-0 hover:bg-amber-200 rounded-full"
                                data-testid={`increase-qty-${item.menu_item_id}`}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                            <Button 
                              size="sm"
                              variant="ghost"
                              onClick={() => removeItem(item.menu_item_id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              data-testid={`remove-item-${item.menu_item_id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-amber-900">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="bg-amber-900 text-white rounded-2xl p-6">
                  <div className="flex justify-between items-center text-xl">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold text-2xl" data-testid="order-total">${getTotal()}</span>
                  </div>
                </div>
              </div>

              {/* Customer Info Form */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100">
                <h2 className="text-2xl font-semibold text-amber-950 mb-6" style={{fontFamily: 'Playfair Display, serif'}}>Delivery Information</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-amber-900">Full Name</Label>
                    <Input 
                      id="name"
                      placeholder="John Doe"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="border-2 border-amber-200 focus:border-amber-500 rounded-xl"
                      required
                      data-testid="customer-name-input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-amber-900">Email</Label>
                    <Input 
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="border-2 border-amber-200 focus:border-amber-500 rounded-xl"
                      required
                      data-testid="customer-email-input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-amber-900">Phone Number</Label>
                    <Input 
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="border-2 border-amber-200 focus:border-amber-500 rounded-xl"
                      required
                      data-testid="customer-phone-input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-amber-900">Delivery Address</Label>
                    <Input 
                      id="address"
                      placeholder="123 Main St, City, State 12345"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="border-2 border-amber-200 focus:border-amber-500 rounded-xl"
                      required
                      data-testid="delivery-address-input"
                    />
                  </div>

                  <Button 
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white text-lg py-6 rounded-full"
                    data-testid="place-order-btn"
                  >
                    {isSubmitting ? 'Placing Order...' : `Place Order - $${getTotal()}`}
                  </Button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-100 py-8 px-6 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-amber-300">© 2025 Food Gallery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Checkout;
