import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, TrendingUp, ChefHat } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const navigate = useNavigate();
  const [featuredItems, setFeaturedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedItems();
  }, []);

  const fetchFeaturedItems = async () => {
    try {
      const response = await axios.get(`${API}/menu/featured`);
      setFeaturedItems(response.data.slice(0, 6));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching featured items:', error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      {/* Navbar */}
      <nav className="glass fixed top-0 left-0 right-0 z-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ChefHat className="w-8 h-8 text-amber-600" />
            <h1 className="text-2xl font-bold text-amber-900" style={{fontFamily: 'Playfair Display, serif'}}>Food Gallery</h1>
          </div>
          <div className="flex gap-4 items-center">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/menu')}
              className="text-amber-900 hover:text-amber-700 hover:bg-amber-100"
              data-testid="nav-menu-btn"
            >
              Menu
            </Button>
            <Button 
              onClick={() => navigate('/checkout')}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6"
              data-testid="nav-cart-btn"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium">
                <Star className="w-4 h-4 fill-amber-600 text-amber-600" />
                Rated 4.9/5 by 2000+ customers
              </div>
              <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl text-amber-950" data-testid="hero-title">
                Savor Every
                <span className="block text-amber-600">Moment</span>
              </h1>
              <p className="text-lg text-amber-800 leading-relaxed max-w-xl">
                Discover an exquisite collection of handcrafted dishes from around the world. Fresh ingredients, bold flavors, delivered to your door.
              </p>
              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  onClick={() => navigate('/menu')}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl"
                  data-testid="hero-explore-btn"
                >
                  Explore Menu
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-amber-600 text-amber-700 hover:bg-amber-50 px-8 py-6 text-lg rounded-full"
                  data-testid="hero-featured-btn"
                >
                  View Featured
                </Button>
              </div>
            </div>
            <div className="relative lg:h-[600px] h-[400px]">
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-200 rounded-full blur-3xl opacity-30"></div>
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-200 rounded-full blur-3xl opacity-30"></div>
              <div className="relative h-full grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="image-hover-effect rounded-2xl overflow-hidden shadow-xl h-64">
                    <img 
                      src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5" 
                      alt="Gourmet Burger"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="image-hover-effect rounded-2xl overflow-hidden shadow-xl h-48">
                    <img 
                      src="https://images.unsplash.com/photo-1730325559618-940c72290ef0" 
                      alt="Sushi Platter"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="space-y-4 mt-12">
                  <div className="image-hover-effect rounded-2xl overflow-hidden shadow-xl h-48">
                    <img 
                      src="https://images.unsplash.com/photo-1691982801133-a3cccc047ded" 
                      alt="Pizza"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="image-hover-effect rounded-2xl overflow-hidden shadow-xl h-64">
                    <img 
                      src="https://images.unsplash.com/photo-1508615263227-c5d58c1e5821" 
                      alt="Grilled Steak"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              Most Popular
            </div>
            <h2 className="section-title text-4xl sm:text-5xl text-amber-950 mb-4" data-testid="featured-section-title">
              Customer Favorites
            </h2>
            <p className="text-amber-700 text-lg max-w-2xl mx-auto">
              Our most loved dishes, handpicked by food enthusiasts like you
            </p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-96 bg-amber-50 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="featured-items-grid">
              {featuredItems.map((item) => (
                <div 
                  key={item.id} 
                  className="menu-card group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-amber-100"
                  data-testid={`featured-item-${item.id}`}
                >
                  <div className="image-hover-effect h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-semibold text-amber-950" style={{fontFamily: 'Playfair Display, serif'}}>
                        {item.name}
                      </h3>
                      <span className="text-xl font-bold text-amber-600">${item.price}</span>
                    </div>
                    <p className="text-amber-700 text-sm leading-relaxed">{item.description}</p>
                    <Button 
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-full mt-4"
                      onClick={() => navigate('/menu')}
                      data-testid={`order-btn-${item.id}`}
                    >
                      Order Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Button 
              size="lg"
              onClick={() => navigate('/menu')}
              className="bg-amber-950 hover:bg-amber-900 text-white px-10 py-6 text-lg rounded-full"
              data-testid="view-full-menu-btn"
            >
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-amber-900 to-amber-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title text-4xl sm:text-5xl mb-4">Why Choose Us</h2>
            <p className="text-amber-100 text-lg max-w-2xl mx-auto">
              Experience the difference with our commitment to quality and service
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-8 bg-white/10 backdrop-blur-sm rounded-2xl">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto">
                <ChefHat className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold" style={{fontFamily: 'Playfair Display, serif'}}>Chef Crafted</h3>
              <p className="text-amber-100">Every dish prepared by experienced culinary artists with passion and precision</p>
            </div>
            <div className="text-center space-y-4 p-8 bg-white/10 backdrop-blur-sm rounded-2xl">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold" style={{fontFamily: 'Playfair Display, serif'}}>Premium Quality</h3>
              <p className="text-amber-100">We source only the finest, freshest ingredients for exceptional taste</p>
            </div>
            <div className="text-center space-y-4 p-8 bg-white/10 backdrop-blur-sm rounded-2xl">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto">
                <ShoppingCart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold" style={{fontFamily: 'Playfair Display, serif'}}>Fast Delivery</h3>
              <p className="text-amber-100">Hot and fresh meals delivered to your doorstep in 30 minutes or less</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-100 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ChefHat className="w-6 h-6" />
            <h3 className="text-2xl font-bold" style={{fontFamily: 'Playfair Display, serif'}}>Food Gallery</h3>
          </div>
          <p className="mb-4">Bringing culinary excellence to your table</p>
          <p className="text-sm text-amber-300">© 2025 Food Gallery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
