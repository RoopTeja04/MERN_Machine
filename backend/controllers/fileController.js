const csv = require('csv-parser');
const xlsx = require('xlsx');
const stream = require('stream');
const Agent = require('../models/Agent');
const DistributedList = require('../models/DistributedList');

// ===== Upload and distribute =====
exports.uploadFile = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

        const ext = req.file.originalname.split('.').pop();
        let data = [];

        if (ext === 'csv') {
            const bufferStream = new stream.PassThrough();
            bufferStream.end(req.file.buffer);
            bufferStream.pipe(csv())
                .on('data', (row) => data.push(row))
                .on('end', async () => {
                    await processAndSave(data, res);
                });
        } else if (ext === 'xlsx' || ext === 'xls') {
            const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
            const sheetName = workbook.SheetNames[0];
            data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
            await processAndSave(data, res);
        } else {
            return res.status(400).json({ message: 'Invalid file type' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

async function processAndSave(data, res) {
    const isValid = data.every(row => row.FirstName && row.Phone && row.Notes);
    if (!isValid) {
        return res.status(400).json({ message: 'Invalid file format. Required: FirstName, Phone, Notes' });
    }

    const agents = await Agent.find();
    if (agents.length < 1) return res.status(400).json({ message: 'No agents available' });

    // Clear old records before inserting new
    await DistributedList.deleteMany({});

    let distributedRecords = [];
    for (let i = 0; i < data.length; i++) {
        const agent = agents[i % agents.length];
        distributedRecords.push({
            agentId: agent._id,
            FirstName: data[i].FirstName,
            Phone: data[i].Phone,
            Notes: data[i].Notes
        });
    }

    await DistributedList.insertMany(distributedRecords);
    res.json({ message: 'Previous records cleared. New data distributed and saved successfully', count: distributedRecords.length });
}


// ===== Agent-specific list =====
exports.getAgentData = async (req, res) => {
    try {
        const data = await DistributedList.find({ agentId: req.user.id });
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

// ===== Admin view all distributed data =====
exports.getAllDistributedData = async (req, res) => {
    try {
        const data = await DistributedList.find().populate('agentId', 'name email');
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
