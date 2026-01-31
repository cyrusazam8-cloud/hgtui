import { useState } from 'react';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

const WHATSAPP_LINK = 'https://wa.me/971522763941?text=' + encodeURIComponent('Hello! I would like to make a reservation at Sargon Restaurant.');

interface MenuItem {
  name: string;
  nameAr?: string;
  description: string;
  price: string;
  tag?: string;
}

interface MenuCategory {
  name: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    name: 'Soups',
    items: [
      { name: 'Lentil Soup', nameAr: 'شوربة عدس', description: 'Traditional red lentil soup with cumin and lemon, served with crispy Arabic bread', price: '28' },
      { name: 'Chicken Soup', nameAr: 'شوربة دجاج', description: 'Homemade chicken broth with vegetables, vermicelli, and aromatic spices', price: '32' },
      { name: 'Lamb Shorba', nameAr: 'شوربة لحم', description: 'Rich lamb broth with chickpeas, herbs, and warm Middle Eastern spices', price: '38' },
      { name: 'Cream of Mushroom', description: 'Velvety mushroom soup with truffle oil and fresh herbs', price: '35' },
    ]
  },
  {
    name: 'Cold Mezze',
    items: [
      { name: 'Hummus', nameAr: 'حمص', description: 'Creamy chickpea dip with tahini, olive oil, and paprika', price: '26' },
      { name: 'Mutabal', nameAr: 'متبل', description: 'Smoky grilled eggplant blended with tahini, garlic, and pomegranate', price: '28' },
      { name: 'Labneh', nameAr: 'لبنة', description: 'Strained yogurt with olive oil, dried mint, and za\'atar', price: '24' },
      { name: 'Fattoush Salad', nameAr: 'فتوش', description: 'Fresh garden salad with sumac, pomegranate, and crispy pita', price: '32' },
      { name: 'Tabbouleh', nameAr: 'تبولة', description: 'Finely chopped parsley, bulgur, tomatoes, and fresh lemon', price: '28' },
      { name: 'Warak Enab', nameAr: 'ورق عنب', description: 'Tender grape leaves stuffed with spiced rice and herbs', price: '34' },
      { name: 'Muhammara', nameAr: 'محمرة', description: 'Red pepper and walnut dip with pomegranate molasses', price: '30' },
      { name: 'Mezze Platter', description: 'Selection of hummus, mutabal, labneh, and tabbouleh', price: '85', tag: 'Popular' },
    ]
  },
  {
    name: 'Hot Mezze',
    items: [
      { name: 'Cheese Sambousek', nameAr: 'سمبوسك جبنة', description: 'Crispy pastry filled with mixed cheese and fresh mint', price: '32' },
      { name: 'Meat Sambousek', nameAr: 'سمبوسك لحم', description: 'Golden fried pastry with spiced minced lamb and pine nuts', price: '35' },
      { name: 'Falafel', nameAr: 'فلافل', description: 'Crispy herb-spiced chickpea fritters with tahini sauce', price: '28' },
      { name: 'Kibbeh', nameAr: 'كبة', description: 'Fried lamb and bulgur croquettes with pine nuts', price: '38', tag: 'Chef\'s Pick' },
      { name: 'Halloumi Cheese', nameAr: 'حلوم مشوي', description: 'Grilled Cyprus cheese with fresh mint and honey drizzle', price: '42' },
      { name: 'Sujuk Skillet', nameAr: 'سجق', description: 'Spicy lamb sausage pan-fried with tomatoes and eggs', price: '45' },
      { name: 'Fried Cauliflower', nameAr: 'قرنبيط مقلي', description: 'Crispy cauliflower florets with tahini and lemon', price: '30' },
      { name: 'Liver Beiruti', nameAr: 'كبدة', description: 'Sautéed lamb liver with pomegranate and fresh herbs', price: '48' },
    ]
  },
  {
    name: 'Main Course',
    items: [
      { name: 'Lamb Ouzi', nameAr: 'اوزي', description: 'Slow-roasted whole lamb shoulder on spiced rice with nuts', price: '220', tag: 'Signature' },
      { name: 'Chicken Musakhan', nameAr: 'مسخن', description: 'Roasted chicken on taboon bread with sumac onions and pine nuts', price: '95' },
      { name: 'Lamb Mansaf', nameAr: 'منسف', description: 'Traditional Jordanian lamb in jameed sauce over rice', price: '145', tag: 'Traditional' },
      { name: 'Beef Kebab Karaz', nameAr: 'كباب كرز', description: 'Grilled beef kebab in sour cherry sauce', price: '115' },
      { name: 'Stuffed Lamb Chops', description: 'Premium lamb chops stuffed with cheese and herbs', price: '165' },
      { name: 'Chicken Fatteh', nameAr: 'فتة دجاج', description: 'Shredded chicken over crispy bread, yogurt, and pine nuts', price: '78' },
      { name: 'Lamb Shank', nameAr: 'موزة ضاني', description: 'Slow-braised lamb shank with saffron rice', price: '135', tag: 'Popular' },
      { name: 'Vegetable Moussaka', nameAr: 'مسقعة', description: 'Layered eggplant, potato, and tomato with spiced meat', price: '85' },
    ]
  },
  {
    name: 'Seafood',
    items: [
      { name: 'Grilled Hammour', nameAr: 'هامور مشوي', description: 'Fresh local hammour grilled with herbs and lemon', price: '165', tag: 'Chef\'s Pick' },
      { name: 'Sayadieh', nameAr: 'صيادية', description: 'Traditional fish with caramelized onion rice and tahini', price: '125' },
      { name: 'Grilled Prawns', nameAr: 'روبيان مشوي', description: 'Jumbo prawns grilled with garlic butter and herbs', price: '145' },
      { name: 'Fried Calamari', nameAr: 'كالاماري', description: 'Crispy fried squid rings with tartar sauce', price: '85' },
      { name: 'Mixed Seafood Grill', description: 'Hammour, prawns, and calamari with lemon butter', price: '195', tag: 'Signature' },
      { name: 'Salmon Fillet', description: 'Pan-seared Atlantic salmon with saffron sauce', price: '155' },
    ]
  },
  {
    name: 'Charcoal Grill',
    items: [
      { name: 'Mixed Grill Royal', description: 'Lamb chops, chicken tikka, beef kofta, and shish tawook', price: '185', tag: 'Signature' },
      { name: 'Shish Tawook', nameAr: 'شيش طاووق', description: 'Marinated chicken breast skewers grilled to perfection', price: '75' },
      { name: 'Lamb Tikka', nameAr: 'تكا ضاني', description: 'Tender lamb cubes marinated in yogurt spices', price: '95' },
      { name: 'Beef Kofta', nameAr: 'كفتة', description: 'Minced beef skewers with parsley and onions', price: '85' },
      { name: 'Chicken Kofta', description: 'Minced chicken skewers with herbs and spices', price: '75' },
      { name: 'Lamb Chops', nameAr: 'ريش ضاني', description: 'Premium lamb chops marinated and char-grilled', price: '145', tag: 'Premium' },
      { name: 'Beef Ribeye', description: '300g premium ribeye steak grilled to your liking', price: '175' },
      { name: 'Grilled Chicken', nameAr: 'دجاج مشوي', description: 'Half chicken marinated and grilled over charcoal', price: '85' },
      { name: 'Lamb Kebab', nameAr: 'كباب', description: 'Traditional ground lamb kebab with spices', price: '95' },
    ]
  },
  {
    name: 'Breakfast',
    items: [
      { name: 'Sargon Breakfast', description: 'Full spread: eggs, labneh, cheese, olives, vegetables, and fresh bread', price: '95', tag: 'Popular' },
      { name: 'Shakshuka', nameAr: 'شكشوكة', description: 'Poached eggs in spiced tomato sauce with warm bread', price: '48' },
      { name: 'Foul Mudammas', nameAr: 'فول', description: 'Slow-cooked fava beans with olive oil, garlic, and lemon', price: '38' },
      { name: 'Eggs & Sujuk', description: 'Scrambled eggs with spicy lamb sausage', price: '52' },
      { name: 'Cheese Manakish', nameAr: 'مناقيش جبنة', description: 'Freshly baked flatbread with melted cheese blend', price: '32' },
      { name: 'Za\'atar Manakish', nameAr: 'مناقيش زعتر', description: 'Traditional flatbread with za\'atar and olive oil', price: '28' },
      { name: 'Omelette', description: 'Three-egg omelette with your choice of fillings', price: '42' },
      { name: 'Halloumi & Eggs', description: 'Grilled halloumi with fried eggs and vegetables', price: '55' },
    ]
  },
];

const categoryTabs = menuData.map(cat => cat.name);

export function Menu() {
  const [activeCategory, setActiveCategory] = useState(categoryTabs[0]);

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold-900/10 via-black to-black" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Culinary Excellence</p>
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6">Our Menu</h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            A symphony of authentic Levantine flavors, crafted with the finest ingredients and generations of culinary wisdom.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-20 z-40 bg-black/95 backdrop-blur-md border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide py-4 gap-2">
            {categoryTabs.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300",
                  activeCategory === cat
                    ? "bg-gradient-to-r from-gold-600 to-gold-500 text-black"
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          {menuData.map((category) => (
            <div
              key={category.name}
              className={cn(
                "transition-all duration-500",
                activeCategory === category.name ? "block" : "hidden"
              )}
            >
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gold-400 mb-10 text-center">
                {category.name}
              </h2>
              
              <div className="grid gap-6">
                {category.items.map((item, index) => (
                  <div
                    key={index}
                    className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-400/30 transition-all duration-300 hover:bg-white/[0.07]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="font-playfair text-xl font-semibold text-white group-hover:text-gold-400 transition-colors">
                            {item.name}
                          </h3>
                          {item.nameAr && (
                            <span className="text-gold-400/60 text-sm">{item.nameAr}</span>
                          )}
                          {item.tag && (
                            <span className="px-2 py-0.5 text-xs font-semibold text-gold-400 border border-gold-400/30 rounded-full">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                      </div>
                      <div className="flex items-center">
                        <p className="font-playfair text-2xl text-gold-400 whitespace-nowrap">
                          <span className="text-sm">AED</span> {item.price}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-t from-gold-900/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience Our Cuisine?
          </h2>
          <p className="text-white/60 mb-8">
            Reserve your table now and embark on a culinary journey through the Levant.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-10 py-4 rounded-full font-semibold text-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Reserve a Table</span>
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
