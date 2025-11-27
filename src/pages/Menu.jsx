import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShoppingCart, Search, ChefHat, Plus, Check } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Menu = () => {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedItems, setAddedItems] = useState(new Set());

  useEffect(() => {
    fetchCategories();
    fetchMenuItems();
    loadCart();
  }, []);

  useEffect(() => {
    filterItems();
  }, [selectedCategory, searchQuery, menuItems]);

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

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories([{ id: 'all', name: 'All Items', icon: 'all' }, ...response.data.categories]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchMenuItems = async () => {
    try {
      const response = await axios.get(`${API}/menu`);
      setMenuItems(response.data);
      setFilteredItems(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching menu items:', error);
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = menuItems;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.menu_item_id === item.id);
    
    let newCart;
    if (existingItem) {
      newCart = cart.map(cartItem => 
        cartItem.menu_item_id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    } else {
      const cartItem = {
        id: Date.now().toString(),
        menu_item_id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
        image: item.image
      };
      newCart = [...cart, cartItem];
    }
    
    saveCart(newCart);
    
    // Show added animation
    setAddedItems(prev => new Set([...prev, item.id]));
    setTimeout(() => {
      setAddedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(item.id);
        return newSet;
      });
    }, 1000);
    
    toast.success(`${item.name} added to cart!`);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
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
              onClick={() => navigate('/checkout')}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 relative"
              data-testid="nav-cart-btn"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart
              {getCartItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center" data-testid="cart-count">
                  {getCartItemCount()}
                </span>
              )}
            </Button>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="hero-title text-5xl sm:text-6xl text-amber-950 mb-4" data-testid="menu-page-title">
              Our Menu
            </h1>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              Explore our diverse selection of carefully crafted dishes
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8 max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" />
              <Input 
                placeholder="Search for dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg rounded-full border-2 border-amber-200 focus:border-amber-500"
                data-testid="search-input"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-12 overflow-x-auto">
            <div className="flex gap-3 justify-center pb-4 min-w-max px-4">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-full whitespace-nowrap ${
                    selectedCategory === category.id 
                      ? 'bg-amber-600 text-white hover:bg-amber-700' 
                      : 'border-2 border-amber-300 text-amber-800 hover:bg-amber-100'
                  }`}
                  data-testid={`category-${category.id}`}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-96 bg-amber-50 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-20" data-testid="no-items-message">
              <p className="text-xl text-amber-600">No items found matching your search.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="menu-items-grid">
              {filteredItems.map((item) => (
                <div 
                  key={item.id} 
                  className="menu-card group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-amber-100"
                  data-testid={`menu-item-${item.id}`}
                >
                  <div className="image-hover-effect h-48 overflow-hidden relative">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {!item.available && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="text-white font-semibold">Out of Stock</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-semibold text-amber-950 leading-tight" style={{fontFamily: 'Playfair Display, serif'}}>
                        {item.name}
                      </h3>
                      <span className="text-lg font-bold text-amber-600">${item.price}</span>
                    </div>
                    <p className="text-amber-700 text-sm leading-relaxed line-clamp-2">{item.description}</p>
                    <Button 
                      className={`w-full rounded-full mt-2 ${
                        addedItems.has(item.id)
                          ? 'bg-green-600 hover:bg-green-700'
                          : 'bg-amber-600 hover:bg-amber-700'
                      } text-white`}
                      onClick={() => addToCart(item)}
                      disabled={!item.available}
                      data-testid={`add-to-cart-${item.id}`}
                    >
                      {addedItems.has(item.id) ? (
                        <><Check className="w-4 h-4 mr-2" /> Added!</>
                      ) : (
                        <><Plus className="w-4 h-4 mr-2" /> Add to Cart</>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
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

export default Menu;
