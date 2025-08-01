const Agent = require('../models/Agent');
const bcrypt = require('bcrypt');

exports.addAgent = async (req, res) => {
    const { name, email, phone, password } = req.body;
    try {
        const existingAgent = await Agent.findOne({ email });
        if (existingAgent) return res.status(400).json({ message: 'Agent already exists' });

        const hashedPassword = await bcrypt.hash(password, 10); // hash password
        const agent = await Agent.create({ name, email, phone, password: hashedPassword });

        res.status(201).json({ message: 'Agent created successfully', agent: { id: agent._id, name: agent.name, email: agent.email, phone: agent.phone } });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};


// Get all agents
exports.getAgents = async (req, res) => {
    try {
        const agents = await Agent.find().select('-password'); // don’t send password
        res.json(agents);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateAgent = async (req, res) => {
    const { name, email, phone, password } = req.body;
    try {
        const agent = await Agent.findById(req.params.id);
        if (!agent) return res.status(404).json({ message: 'Agent not found' });

        agent.name = name || agent.name;
        agent.email = email || agent.email;
        agent.phone = phone || agent.phone;
        if (password) agent.password = await bcrypt.hash(password, 10);

        await agent.save();
        res.json({ message: 'Agent updated successfully', agent: { id: agent._id, name: agent.name, email: agent.email, phone: agent.phone } });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.deleteAgent = async (req, res) => {
    try {
        const agent = await Agent.findById(req.params.id);
        if (!agent) return res.status(404).json({ message: 'Agent not found' });

        await agent.deleteOne();
        res.json({ message: 'Agent deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};