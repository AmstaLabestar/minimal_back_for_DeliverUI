const jwt = require('jsonwebtoken');
const users = require('../data/users');

exports.login = (req, res) => {
    const { telephone, password } = req.body;

    // Simple vérification des identifiants
    const user = users.find(u => u.telephone === telephone && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Identifiants invalides' });
    }

    // Génération du token JWT
    const token = jwt.sign(
        { id: user.id, telephone: user.telephone },
        process.env.JWT_SECRET || 'secret_dev_key',
        { expiresIn: '24h' }
    );

    // Retourne exactement la structure demandée
    res.json({
        token,
        user: {
            telephone: user.telephone,
            livreur: user.livreur
        }
    });
};
