const Agent = require('../models/Agent');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.agentLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        const agent = await Agent.findOne({ email });
        if (!agent) return res.status(400).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, agent.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: agent._id, role: 'agent' }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ token, agent: { id: agent._id, name: agent.name, email: agent.email } });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
