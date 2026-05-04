/**
 * Food Delivery App - Data Store
 * Contains categories, restaurants, and menu items
 */

const DATA = {
    categories: [
        { id: 'cat1', name: 'Pizza', image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat2', name: 'Burgers', image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat3', name: 'Biryani', image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat4', name: 'Chinese', image: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat5', name: 'Desserts', image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat6', name: 'Coffee', image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat7', name: 'Drinks', image: 'https://images.pexels.com/photos/1134000/pexels-photo-1134000.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat8', name: 'Rolls', image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat9', name: 'South Indian', image: 'https://images.pexels.com/photos/1352270/pexels-photo-1352270.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat10', name: 'Sandwich', image: 'https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat11', name: 'Kebabs', image: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat12', name: 'Salad', image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat13', name: 'Noodles', image: 'https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { id: 'cat14', name: 'Ice Cream', image: 'https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=200' }
    ],
    restaurants: [
        {
            id: 'res1',
            name: 'Pizza Hut',
            image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.2,
            deliveryTime: '25-30',
            cuisines: ['Pizza', 'Fast Food', 'Beverages'],
            costForTwo: 500,
            featured: true,
            menu: [
                { id: 'm1', name: 'Margherita Pizza', price: 299, description: 'Classic delight with 100% real mozzarella cheese', image: 'https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true },
                { id: 'm2', name: 'Pepperoni Feast', price: 449, description: 'Loaded with signature pepperoni and extra cheese', image: 'https://images.pexels.com/photos/4109120/pexels-photo-4109120.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false },
                { id: 'm3', name: 'Garlic Breadstix', price: 129, description: 'Freshly baked buttery garlic bread', image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res2',
            name: 'Burger King',
            image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.5,
            deliveryTime: '20-25',
            cuisines: ['Burgers', 'American'],
            costForTwo: 400,
            featured: true,
            menu: [
                { id: 'm4', name: 'Whopper Junior', price: 179, description: 'Flame-grilled beef patty with fresh veggies', image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false },
                { id: 'm5', name: 'Veggie Whopper', price: 159, description: 'Delicious plant-based patty', image: 'https://images.pexels.com/photos/3616956/pexels-photo-3616956.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true },
                { id: 'm6', name: 'French Fries', price: 99, description: 'Crispy golden fries', image: 'https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res3',
            name: 'Behrouz Biryani',
            image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.3,
            deliveryTime: '35-40',
            cuisines: ['Biryani', 'Mughlai', 'Lucknowi'],
            costForTwo: 800,
            featured: false,
            menu: [
                { id: 'm7', name: 'Dum Gosht Biryani', price: 549, description: 'Slow cooked mutton biryani with aromatic spices', image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false },
                { id: 'm8', name: 'Subz-e-Biryani', price: 399, description: 'Exotic vegetable biryani', image: 'https://images.pexels.com/photos/7394819/pexels-photo-7394819.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res4',
            name: 'KFC',
            image: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.1,
            deliveryTime: '15-20',
            cuisines: ['Chicken', 'Fast Food'],
            costForTwo: 600,
            featured: true,
            menu: [
                { id: 'm9', name: '8 pc Hot & Crispy', price: 699, description: 'Classic signature KFC chicken', image: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false },
                { id: 'm10', name: 'Zinger Burger', price: 199, description: 'Crunchy chicken fillet burger', image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false }
            ]
        },
        {
            id: 'res5',
            name: 'Social',
            image: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.4,
            deliveryTime: '30-35',
            cuisines: ['North Indian', 'Continental', 'Bar Food'],
            costForTwo: 1200,
            featured: false,
            menu: [
                { id: 'm11', name: 'Butter Chicken', price: 449, description: 'Creamy tomato based chicken curry', image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false },
                { id: 'm12', name: 'Dal Makhani', price: 349, description: 'Black lentils slow cooked overnight', image: 'https://images.pexels.com/photos/9609848/pexels-photo-9609848.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res6',
            name: 'The Belgian Waffle',
            image: 'https://images.pexels.com/photos/1352271/pexels-photo-1352271.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.6,
            deliveryTime: '20-30',
            cuisines: ['Waffles', 'Desserts', 'Beverages'],
            costForTwo: 300,
            featured: true,
            menu: [
                { id: 'm13', name: 'Nutella Waffle', price: 159, description: 'Classic waffle loaded with Nutella', image: 'https://images.pexels.com/photos/1352271/pexels-photo-1352271.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true },
                { id: 'm14', name: 'Blueberry Waffle', price: 149, description: 'Waffle with blueberry compote', image: 'https://images.pexels.com/photos/1352271/pexels-photo-1352271.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res7',
            name: 'Starbucks',
            image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.7,
            deliveryTime: '15-20',
            cuisines: ['Coffee', 'Beverages', 'Bakery'],
            costForTwo: 700,
            featured: false,
            menu: [
                { id: 'm15', name: 'Java Chip Frappuccino', price: 345, description: 'Tall, creamy coffee blended with chocolate chips', image: 'https://images.pexels.com/photos/2361664/pexels-photo-2361664.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true },
                { id: 'm16', name: 'Caramel Macchiato', price: 315, description: 'Freshly steamed milk with vanilla-flavored syrup', image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res8',
            name: 'Subway',
            image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.0,
            deliveryTime: '25-30',
            cuisines: ['Healthy Food', 'Salads', 'Sandwiches'],
            costForTwo: 450,
            featured: false,
            menu: [
                { id: 'm17', name: 'Roasted Chicken Sub', price: 249, description: 'Tender chicken strips with fresh veggies', image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false },
                { id: 'm18', name: 'Paneer Tikka Sub', price: 229, description: 'Classic Indian paneer tikka in a sub', image: 'https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res9',
            name: 'Paradise Biryani',
            image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.5,
            deliveryTime: '40-45',
            cuisines: ['Biryani', 'Hyderabadi', 'North Indian'],
            costForTwo: 900,
            featured: true,
            menu: [
                { id: 'm19', name: 'Special Chicken Biryani', price: 499, description: 'The legendary Hyderabadi biryani', image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false },
                { id: 'm20', name: 'Mutton Seekh Kebab', price: 349, description: 'Succulent mutton kebabs', image: 'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false }
            ]
        },
        {
            id: 'res10',
            name: 'McDonald\'s',
            image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.3,
            deliveryTime: '15-20',
            cuisines: ['Burgers', 'Fast Food', 'Beverages'],
            costForTwo: 400,
            featured: true,
            menu: [
                { id: 'm21', name: 'McChicken Burger', price: 129, description: 'Classic breaded chicken patty', image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false },
                { id: 'm22', name: 'McVeggie Burger', price: 119, description: 'Potatoes and peas patty', image: 'https://images.pexels.com/photos/3616956/pexels-photo-3616956.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res11',
            name: 'Wow! Momo',
            image: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.1,
            deliveryTime: '20-25',
            cuisines: ['Chinese', 'Momos', 'Fast Food'],
            costForTwo: 350,
            featured: false,
            menu: [
                { id: 'm23', name: 'Steam Chicken Momos', price: 149, description: 'Classic steamed chicken dumplings', image: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=400', veg: false },
                { id: 'm24', name: 'Fried Corn & Cheese Momos', price: 169, description: 'Deep fried cheese momos', image: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res12',
            name: 'Domino\'s Pizza',
            image: 'https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.4,
            deliveryTime: '20-25',
            cuisines: ['Pizza', 'Fast Food', 'Desserts'],
            costForTwo: 500,
            featured: true,
            menu: [
                { id: 'm25', name: 'Farmhouse Pizza', price: 399, description: 'Delightful combination of onion, capsicum, tomato & grilled mushroom', image: 'https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true },
                { id: 'm26', name: 'Peppy Paneer', price: 349, description: 'Chunky paneer with spicy red pepper and capsicum', image: 'https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        },
        {
            id: 'res13',
            name: 'Haldiram\'s',
            image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600',
            rating: 4.6,
            deliveryTime: '30-35',
            cuisines: ['North Indian', 'Sweets', 'Chaats'],
            costForTwo: 400,
            featured: false,
            menu: [
                { id: 'm27', name: 'Chole Bhature', price: 199, description: 'Authentic Punjabi style chole with fluffy bhature', image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true },
                { id: 'm28', name: 'Special North Indian Thali', price: 349, description: 'Complete meal with dal, paneer, roti, rice and sweet', image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400', veg: true }
            ]
        }
    ]
};

// Exporting to window for easy access in our vanilla JS environment
window.DATA = DATA;
