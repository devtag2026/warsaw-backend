// Adjust these paths based on your project structure
const db = require('../models'); // or require('../../models') depending on your structure
const Product = db.product;
const sequelize = db.sequelize;

const sampleProducts = [
	{
		name: 'MacBook Pro 16"',
		description: 'Apple M3 Max chip with 16-core CPU and 40-core GPU, 48GB unified memory, 1TB SSD storage',
		price: 3499.99,
		category: 'Electronics',
		stock: 25,
		sku: 'MBP-M3-16-001',
		thumbnail: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
		images: [
			'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
			'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800',
			'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800',
		],
		is_active: true,
	},
	{
		name: 'Sony WH-1000XM5 Headphones',
		description: 'Industry-leading noise canceling wireless headphones with premium sound quality',
		price: 399.99,
		category: 'Electronics',
		stock: 50,
		sku: 'SONY-WH1000XM5',
		thumbnail: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=400',
		images: [
			'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800',
			'https://images.unsplash.com/photo-1577174881658-0f30157d97fc?w=800',
		],
		is_active: true,
	},
	{
		name: 'Samsung 65" QLED 4K Smart TV',
		description: 'Quantum HDR 32X, Neural Quantum Processor 4K, Dolby Atmos, Object Tracking Sound',
		price: 1799.99,
		category: 'Electronics',
		stock: 15,
		sku: 'SAM-QLED-65-001',
		thumbnail: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400',
		images: [
			'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
			'https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=800',
		],
		is_active: true,
	},
	{
		name: 'Ergonomic Office Chair',
		description: 'Premium mesh back office chair with lumbar support and adjustable armrests',
		price: 449.99,
		category: 'Furniture',
		stock: 30,
		sku: 'CHAIR-ERG-001',
		thumbnail: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400',
		images: [
			'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800',
			'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800',
		],
		is_active: true,
	},
	{
		name: 'Standing Desk Pro',
		description: 'Electric height-adjustable standing desk with memory presets, 60x30 inches',
		price: 699.99,
		category: 'Furniture',
		stock: 20,
		sku: 'DESK-STAND-PRO',
		thumbnail: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400',
		images: [
			'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800',
			'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800',
		],
		is_active: true,
	},
	{
		name: 'Leather Sofa - 3 Seater',
		description: 'Genuine Italian leather sofa with hardwood frame, modern design',
		price: 2199.99,
		category: 'Furniture',
		stock: 8,
		sku: 'SOFA-LEATH-3S',
		thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
		images: [
			'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
			'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
		],
		is_active: true,
	},
	{
		name: 'Nike Air Zoom Pegasus 40',
		description: 'Responsive cushioning running shoes with breathable mesh upper',
		price: 139.99,
		category: 'Sports',
		stock: 100,
		sku: 'NIKE-PEG40-001',
		thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
		images: [
			'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
			'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
		],
		is_active: true,
	},
	{
		name: 'Yoga Mat Premium',
		description: 'Extra thick 6mm non-slip yoga mat with carrying strap, eco-friendly material',
		price: 49.99,
		category: 'Sports',
		stock: 75,
		sku: 'YOGA-MAT-PREM',
		thumbnail: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400',
		images: [
			'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800',
		],
		is_active: true,
	},
	{
		name: 'Adjustable Dumbbell Set',
		description: '52.5 lbs adjustable dumbbells, space-saving design, quick weight change',
		price: 299.99,
		category: 'Sports',
		stock: 40,
		sku: 'DUMB-ADJ-52',
		thumbnail: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400',
		images: [
			'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800',
			'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
		],
		is_active: true,
	},
	{
		name: 'Organic Cotton T-Shirt',
		description: '100% organic cotton, soft and breathable, available in multiple colors',
		price: 29.99,
		category: 'Clothing',
		stock: 200,
		sku: 'TSHIRT-ORG-001',
		thumbnail: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
		images: [
			'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
			'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800',
		],
		is_active: true,
	},
	{
		name: 'Slim Fit Jeans',
		description: 'Premium denim jeans with stretch fabric, comfortable slim fit',
		price: 79.99,
		category: 'Clothing',
		stock: 150,
		sku: 'JEANS-SLIM-001',
		thumbnail: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
		images: [
			'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
		],
		is_active: true,
	},
	{
		name: 'Winter Down Jacket',
		description: 'Insulated down jacket with water-resistant outer shell, hood included',
		price: 249.99,
		category: 'Clothing',
		stock: 60,
		sku: 'JACKET-DOWN-W',
		thumbnail: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
		images: [
			'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
			'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800',
		],
		is_active: true,
	},
	{
		name: 'Stainless Steel Water Bottle',
		description: 'Insulated 32oz water bottle keeps drinks cold for 24hrs, leak-proof lid',
		price: 34.99,
		category: 'Home',
		stock: 120,
		sku: 'BOTTLE-SS-32',
		thumbnail: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
		images: [
			'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800',
		],
		is_active: true,
	},
	{
		name: 'Air Purifier HEPA Filter',
		description: 'Smart air purifier with True HEPA filter, covers up to 500 sq ft',
		price: 199.99,
		category: 'Home',
		stock: 35,
		sku: 'PURIFIER-HEPA',
		thumbnail: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400',
		images: [
			'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800',
		],
		is_active: true,
	},
	{
		name: 'Robot Vacuum Cleaner',
		description: 'Smart robot vacuum with mapping technology, app control, self-charging',
		price: 399.99,
		category: 'Home',
		stock: 25,
		sku: 'VACUUM-ROBOT-01',
		thumbnail: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400',
		images: [
			'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800',
		],
		is_active: true,
	},
	{
		name: 'Espresso Machine Pro',
		description: 'Professional espresso maker with built-in grinder and milk frother',
		price: 899.99,
		category: 'Home',
		stock: 18,
		sku: 'ESPRESSO-PRO',
		thumbnail: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400',
		images: [
			'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800',
			'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
		],
		is_active: true,
	},
	{
		name: 'Wireless Gaming Mouse',
		description: 'RGB gaming mouse with 16000 DPI sensor, programmable buttons, 80hr battery',
		price: 79.99,
		category: 'Electronics',
		stock: 85,
		sku: 'MOUSE-GAME-WL',
		thumbnail: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
		images: [
			'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800',
		],
		is_active: true,
	},
	{
		name: 'Mechanical Keyboard RGB',
		description: 'Mechanical gaming keyboard with Cherry MX switches, customizable RGB lighting',
		price: 149.99,
		category: 'Electronics',
		stock: 65,
		sku: 'KEYB-MECH-RGB',
		thumbnail: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400',
		images: [
			'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800',
			'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
		],
		is_active: true,
	},
	{
		name: 'Portable SSD 2TB',
		description: 'Ultra-fast external SSD with USB-C, read speeds up to 1050MB/s',
		price: 249.99,
		category: 'Electronics',
		stock: 45,
		sku: 'SSD-PORT-2TB',
		thumbnail: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
		images: [
			'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800',
		],
		is_active: true,
	},
	{
		name: 'Smart Watch Pro',
		description: 'Fitness tracker with heart rate monitor, GPS, sleep tracking, 7-day battery',
		price: 349.99,
		category: 'Electronics',
		stock: 55,
		sku: 'WATCH-SMART-PRO',
		thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
		images: [
			'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
			'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800',
		],
		is_active: true,
	},
	{
		name: 'Protein Powder Vanilla',
		description: 'Whey protein isolate, 25g protein per serving, great taste, 2lb container',
		price: 39.99,
		category: 'Sports',
		stock: 90,
		sku: 'PROTEIN-VAN-2LB',
		thumbnail: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=400',
		images: [
			'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=800',
		],
		is_active: true,
	},
	{
		name: 'Resistance Bands Set',
		description: 'Set of 5 resistance bands with different resistance levels, includes handles and door anchor',
		price: 29.99,
		category: 'Sports',
		stock: 110,
		sku: 'RESIST-BAND-SET',
		thumbnail: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400',
		images: [
			'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=800',
		],
		is_active: true,
	},
	{
		name: 'LED Desk Lamp',
		description: 'Adjustable LED desk lamp with touch control, USB charging port, eye-care technology',
		price: 44.99,
		category: 'Home',
		stock: 70,
		sku: 'LAMP-DESK-LED',
		thumbnail: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
		images: [
			'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
		],
		is_active: true,
	},
	{
		name: 'Canvas Wall Art Set',
		description: 'Modern abstract canvas wall art, set of 3 panels, ready to hang',
		price: 89.99,
		category: 'Home',
		stock: 40,
		sku: 'ART-CANVAS-3P',
		thumbnail: 'https://images.unsplash.com/photo-1582561424760-0321c4d09dfd?w=400',
		images: [
			'https://images.unsplash.com/photo-1582561424760-0321c4d09dfd?w=800',
		],
		is_active: true,
	},
	{
		name: 'Bookshelf 5-Tier',
		description: 'Industrial bookshelf with metal frame and wood shelves, 70" tall',
		price: 159.99,
		category: 'Furniture',
		stock: 22,
		sku: 'SHELF-BOOK-5T',
		thumbnail: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400',
		images: [
			'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800',
		],
		is_active: true,
	},
];

const seedProducts = async () => {
	try {
		// Test database connection
		await sequelize.authenticate();
		console.log('✅ Database connection established successfully.');

		// Debug: Check if Product model is loaded
		if (!Product) {
			console.error('❌ Product model not found!');
			console.log('Available models:', Object.keys(db));
			process.exit(1);
		}

		console.log('✅ Product model loaded successfully.');

		// Clear existing products (optional - comment out if you want to keep existing products)
		try {
			const deleteCount = await Product.destroy({ 
				where: {}, 
				truncate: true 
			});
			console.log(`🗑️  Cleared ${deleteCount} existing products.`);
		} catch (error) {
			console.log('⚠️  Could not clear products (table might be empty):', error.message);
		}

		// Insert products
		console.log('🌱 Seeding products with images...');
		const createdProducts = await Product.bulkCreate(sampleProducts);
		
		console.log(`✅ Successfully created ${createdProducts.length} products!`);
		console.log('\n📊 Product Summary by Category:');
		
		// Group by category
		const categories = {};
		createdProducts.forEach(product => {
			if (!categories[product.category]) {
				categories[product.category] = 0;
			}
			categories[product.category]++;
		});

		Object.entries(categories).forEach(([category, count]) => {
			console.log(`   ${category}: ${count} products`);
		});

		console.log('\n💰 Price Range:');
		const prices = createdProducts.map(p => parseFloat(p.price));
		console.log(`   Min: $${Math.min(...prices).toFixed(2)}`);
		console.log(`   Max: $${Math.max(...prices).toFixed(2)}`);
		console.log(`   Avg: $${(prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2)}`);

		console.log('\n📦 Total Stock:', createdProducts.reduce((sum, p) => sum + p.stock, 0), 'units');
		
		console.log('\n📸 Images:');
		const totalImages = createdProducts.reduce((sum, p) => sum + (p.images ? p.images.length : 0), 0);
		console.log(`   Total images: ${totalImages}`);
		console.log(`   Products with thumbnails: ${createdProducts.filter(p => p.thumbnail).length}`);

	} catch (error) {
		console.error('❌ Error seeding products:', error);
		throw error;
	} finally {
		await sequelize.close();
		console.log('\n👋 Database connection closed.');
		process.exit(0);
	}
};

// Run the seed function
seedProducts();