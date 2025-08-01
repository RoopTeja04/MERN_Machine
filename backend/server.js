const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const User = require('./models/User');
const bcrypt = require('bcrypt');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("It's Running")
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/agents', require('./routes/agentRoutes'));
app.use('/api/files', require('./routes/fileRoutes'));

(async () => {
    const adminEmail = 'admin@test.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash('Admin@123', 10);
        await User.create({ email: adminEmail, password: hashedPassword });
        console.log('Default Admin Created: Email - admin@test.com | Password - Admin@123');
    }
})();
