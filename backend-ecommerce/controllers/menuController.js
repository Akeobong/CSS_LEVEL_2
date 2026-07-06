const MenuItem = require('../models/MenuItem');

exports.getAllMenuItems = async (req, res) => {
  try {
    const category = req.query.category;
    const query = category ? { category } : {};
    // By default only return published items to the public
    query.isPublished = true;
    const items = await MenuItem.find(query).populate('seller', 'name email');
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id).populate('seller', 'name email');
    if (!item) {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, available, isPublished, quantity } = req.body;

    // If files were uploaded, set the images array to the served uploads paths
    let images = [];
    if (req.files && req.files.length) {
      images = req.files.map(f => `/uploads/${f.filename}`);
    } else if (req.body.images) {
      // allow comma-separated images passed as text
      images = Array.isArray(req.body.images) ? req.body.images : (req.body.images || '').split(',').map(s=>s.trim()).filter(Boolean);
    }

    const menuItem = new MenuItem({
      name,
      description,
      price,
      category,
      available,
      images,
      isPublished: typeof isPublished !== 'undefined' ? isPublished : true,
      quantity: quantity || 0,
      seller: req.userId
    });

    await menuItem.save();
    res.status(201).json({ message: 'Menu item created', menuItem });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    // Only admin or the seller who owns the item can update
    if (req.userRole !== 'admin' && item.seller && item.seller.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to update this item' });
    }

    // If files were uploaded, update images array
    if (req.files && req.files.length) {
      req.body.images = req.files.map(f => `/uploads/${f.filename}`);
    }

    Object.assign(item, req.body);
    await item.save();
    res.json({ message: 'Menu item updated', item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    // Only admin or the seller who owns the item can delete
    if (req.userRole !== 'admin' && item.seller && item.seller.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to delete this item' });
    }

    await item.remove();
    res.json({ message: 'Menu item deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Seller-specific list
exports.getMyMenuItems = async (req, res) => {
  try {
    const items = await MenuItem.find({ seller: req.userId }).populate('seller', 'name email');
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
