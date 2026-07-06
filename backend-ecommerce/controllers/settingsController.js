const fs = require('fs');
const path = require('path');
const SETTINGS_PATH = path.join(__dirname, '..', 'data', 'settings.json');

function readSettings() {
  if (!fs.existsSync(SETTINGS_PATH)) return {};
  const raw = fs.readFileSync(SETTINGS_PATH, 'utf8');
  return JSON.parse(raw);
}

function writeSettings(obj) {
  fs.writeFileSync(SETTINGS_PATH, JSON.stringify(obj, null, 2), 'utf8');
}

exports.getSettings = (req, res) => {
  try {
    const settings = readSettings();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateSettings = (req, res) => {
  try {
    const settings = readSettings();

    // Accept fields in body (e.g., featuredBanner url) and files in req.files
    if (req.body.featuredBanner) settings.featuredBanner = req.body.featuredBanner;
    if (req.body.categories) {
      try {
        const cats = JSON.parse(req.body.categories);
        settings.categories = Object.assign(settings.categories || {}, cats);
      } catch (e) {
        // ignore
      }
    }

    // If files uploaded via multer (fields), map them into settings
    if (req.files) {
      Object.keys(req.files).forEach(field => {
        const files = req.files[field];
        if (!files || !files.length) return;
        // single file field 'featured'
        if (field === 'featured') {
          settings.featuredBanner = `/uploads/${files[0].filename}`;
        } else if (field.startsWith('cat_')) {
          const key = field.replace('cat_', '');
          settings.categories = settings.categories || {};
          settings.categories[key] = `/uploads/${files[0].filename}`;
        } else if (field === 'categories') {
          // categories[] with objects? ignore for now
        }
      });
    }

    writeSettings(settings);
    res.json({ message: 'Settings updated', settings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
