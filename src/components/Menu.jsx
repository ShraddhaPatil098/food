import React, { useState } from 'react';
import { Star, Clock, Flame } from 'lucide-react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('appetizers');

  const categories = [
    { id: 'appetizers', name: 'Appetizers', icon: '🥗' },
    { id: 'mains', name: 'Main Courses', icon: '🍽️' },
    { id: 'desserts', name: 'Desserts', icon: '🍰' },
    { id: 'beverages', name: 'Beverages', icon: '🥤' }
  ];

  const menuItems = {
    appetizers: [
      {
        id: 1,
        name: 'Crispy Calamari',
        description: 'Fresh squid rings served with marinara sauce and lemon',
        price: 12.99,
        image: 'https://images.pexels.com/photos/4518833/pexels-photo-4518833.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.8,
        cookTime: '10 min',
        spicy: false
      },
      {
        id: 2,
        name: 'Buffalo Wings',
        description: 'Spicy chicken wings with blue cheese dip and celery sticks',
        price: 14.99,
        image: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.9,
        cookTime: '15 min',
        spicy: true
      },
      {
        id: 3,
        name: 'Stuffed Mushrooms',
        description: 'Button mushrooms stuffed with herbs, cheese, and breadcrumbs',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1622268805718-ca073548d4ad?q=80&w=1305&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        rating: 4.7,
        cookTime: '12 min',
        spicy: false
      }
    ],
    mains: [
      {
        id: 4,
        name: 'Grilled Salmon',
        description: 'Atlantic salmon with roasted vegetables and lemon butter sauce',
        price: 26.99,
        image: 'https://images.pexels.com/photos/725992/pexels-photo-725992.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.9,
        cookTime: '20 min',
        spicy: false
      },
      {
        id: 5,
        name: 'Ribeye Steak',
        description: 'Premium cut ribeye with mashed potatoes and seasonal vegetables',
        price: 32.99,
        image: 'https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.8,
        cookTime: '25 min',
        spicy: false
      },
      {
        id: 6,
        name: 'Chicken Parmesan',
        description: 'Breaded chicken breast with marinara sauce and melted mozzarella',
        price: 22.99,
        image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.7,
        cookTime: '18 min',
        spicy: false
      }
    ],
    desserts: [
      {
        id: 7,
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center, served with vanilla ice cream',
        price: 8.99,
        image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.9,
        cookTime: '8 min',
        spicy: false
      },
      {
        id: 8,
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone',
        price: 7.99,
        image: 'https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.8,
        cookTime: '5 min',
        spicy: false
      },
      {
        id: 9,
        name: 'Crème Brûlée',
        description: 'Rich vanilla custard topped with caramelized sugar',
        price: 9.99,
        image: 'https://images.pexels.com/photos/5946906/pexels-photo-5946906.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.7,
        cookTime: '6 min',
        spicy: false
      }
    ],
    beverages: [
      {
        id: 10,
        name: 'Fresh Lemonade',
        description: 'House-made lemonade with fresh mint and lime',
        price: 4.99,
        image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.6,
        cookTime: '2 min',
        spicy: false
      },
      {
        id: 11,
        name: 'Craft Beer Selection',
        description: 'Rotating selection of local craft beers on tap',
        price: 6.99,
        image: 'https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.5,
        cookTime: '1 min',
        spicy: false
      },
      {
        id: 12,
        name: 'Artisan Coffee',
        description: 'Single-origin coffee beans, expertly roasted and brewed',
        price: 3.99,
        image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
        rating: 4.8,
        cookTime: '3 min',
        spicy: false
      }
    ]
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-500">Menu</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our carefully crafted menu featuring fresh ingredients and bold flavors
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all flex items-center space-x-2 ${
                activeCategory === category.id
                  ? 'bg-orange-500 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Menu items */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems[activeCategory].map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{item.rating}</span>
                </div>
                {item.spicy && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white rounded-full p-2">
                    <Flame className="w-4 h-4" />
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                  <span className="text-xl font-bold text-orange-500">${item.price}</span>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-gray-500 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{item.cookTime}</span>
                  </div>

                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full font-medium transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
