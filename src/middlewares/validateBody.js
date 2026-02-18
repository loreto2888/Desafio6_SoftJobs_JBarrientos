const validateBody = (requiredFields = []) => (req, res, next) => {
  const missing = requiredFields.filter((field) => {
    const value = req.body?.[field];
    if (value === undefined || value === null) return true;
    if (typeof value === 'string' && value.trim() === '') return true;
    return false;
  });

  if (missing.length) {
    return res.status(400).json({ error: `Faltan campos obligatorios: ${missing.join(', ')}` });
  }

  next();
};

module.exports = validateBody;
