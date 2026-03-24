const authBusiness = require('../business/auth/AuthBusiness');

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: 'username y password son requeridos' });

    const result = await authBusiness.login(username, password);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { login };
