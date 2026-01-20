const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Database Connection
const MONGO_URI = "mongodb+srv://arbinukheda1234_db_user:yphECDnw0n1S8v91@cluster0.fzgcdsx.mongodb.net/?appName=Cluster0";
mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ Database Connected!"))
    .catch(err => console.log("❌ DB Error:", err));

// Schemas
const projectSchema = new mongoose.Schema({ title: String, category: String, imageURL: String, link: String });
const Project = mongoose.model('Project', projectSchema);

const testimonialSchema = new mongoose.Schema({ clientName: String, city: String, feedback: String, isDemo: { type: Boolean, default: false } });
const Testimonial = mongoose.model('Testimonial', testimonialSchema);

const jobSchema = new mongoose.Schema({ title: String, skills: String, experience: String, location: String, isOpen: { type: Boolean, default: true } });
const Job = mongoose.model('Job', jobSchema);

const contactSchema = new mongoose.Schema({ name: String, email: String, message: String, date: { type: Date, default: Date.now } });
const Contact = mongoose.model('Contact', contactSchema);

// ----------------------------------------------------
// 3. API ROUTES
// ----------------------------------------------------


// Helper function to handle errors
const handleError = (res, err) => res.status(500).json({ success: false, error: err.message });

// Helper function to save data
const saveData = async (Model, data, message, res) => {
    try {
        await new Model(data).save();
        res.json({ success: true, message });
    } catch (err) {
        handleError(res, err);
    }
};

// POST Routes
app.post('/api/add-project', (req, res) => saveData(Project, req.body, 'Project added!', res));
app.post('/api/add-testimonial', (req, res) => saveData(Testimonial, req.body, 'Testimonial added!', res));
app.post('/api/add-job', (req, res) => saveData(Job, req.body, 'Job posted!', res));
app.post('/api/send-message', (req, res) => saveData(Contact, req.body, 'Message received!', res));

// GET Routes
app.get('/api/projects', async (req, res) => res.json(await Project.find()));
app.get('/api/testimonials', async (req, res) => res.json(await Testimonial.find()));
app.get('/api/jobs', async (req, res) => res.json(await Job.find({ isOpen: true })));
app.get('/api/all-jobs', async (req, res) => res.json(await Job.find()));
app.get('/api/messages', async (req, res) => res.json(await Contact.find()));

app.get('/api/stats', async (req, res) => {
    res.json({
        projectCount: await Project.countDocuments(),
        reviewCount: await Testimonial.countDocuments(),
        jobCount: await Job.countDocuments(),
        messageCount: await Contact.countDocuments()
    });
});

// Combined data endpoint
app.get('/api/all-data', async (req, res) => {
    try {
        const projects = await Project.find();
        const testimonials = await Testimonial.find();
        const jobs = await Job.find();
        const messages = await Contact.find();
        res.json({
            projects, testimonials, jobs, messages,
            stats: { totalProjects: projects.length, totalTestimonials: testimonials.length, totalJobs: jobs.length, totalMessages: messages.length }
        });
    } catch (err) {
        handleError(res, err);
    }
});



// Helper to render data pages
const renderDataPage = (title, icon, data, fields) => `
<!DOCTYPE html>
<html>
<head>
    <title>${title}</title>
    <style>
        body { background: #050505; color: white; font-family: Arial; padding: 20px; }
        h1 { color: #00ff88; }
        .item { background: #1a1a1a; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 3px solid #00ff88; }
        a { color: #00ff88; text-decoration: none; }
        a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <h1>${icon} ${title} (${data.length})</h1>
    ${data.length ? data.map(item => `<div class="item">${fields(item)}</div>`).join('') : '<p>No data found</p>'}
    <hr>
    <a href="/data/projects">Projects</a> | <a href="/data/testimonials">Testimonials</a> | <a href="/data/jobs">Jobs</a> | <a href="/data/messages">Messages</a>
</body>
</html>`;

app.get('/data/projects', async (req, res) => {
    try {
        const data = await Project.find();
        res.send(renderDataPage('All Projects', '📂', data, p => `
            <h3>${p.title}</h3>
            <p><strong>Category:</strong> ${p.category}</p>
            <p><strong>Link:</strong> <a href="${p.link}" target="_blank">${p.link}</a></p>
        `));
    } catch (err) {
        res.status(500).send(`<h1>Error: ${err.message}</h1>`);
    }
});

app.get('/data/testimonials', async (req, res) => {
    try {
        const data = await Testimonial.find();
        res.send(renderDataPage('All Testimonials', '💬', data, t => `
            <h3>${t.clientName} - ${t.city}</h3>
            <p><em>"${t.feedback}"</em></p>
            <p><strong>Type:</strong> ${t.isDemo ? 'Demo' : 'Real Client'}</p>
        `));
    } catch (err) {
        res.status(500).send(`<h1>Error: ${err.message}</h1>`);
    }
});

app.get('/data/jobs', async (req, res) => {
    try {
        const data = await Job.find();
        res.send(renderDataPage('All Jobs', '💼', data, j => `
            <h3>${j.title} <span style="color: ${j.isOpen ? '#00ff88' : '#ff6b6b'}">${j.isOpen ? '🟢 OPEN' : '🔴 CLOSED'}</span></h3>
            <p><strong>Skills:</strong> ${j.skills}</p>
            <p><strong>Experience:</strong> ${j.experience}</p>
            <p><strong>Location:</strong> ${j.location}</p>
        `));
    } catch (err) {
        res.status(500).send(`<h1>Error: ${err.message}</h1>`);
    }
});

app.get('/data/messages', async (req, res) => {
    try {
        const data = await Contact.find().sort({ date: -1 });
        res.send(renderDataPage('All Contact Messages', '📧', data, m => `
            <h3>${m.name}</h3>
            <p><strong>Email:</strong> ${m.email}</p>
            <p><strong>Message:</strong> ${m.message}</p>
            <p style="color: #aaa; font-size: 0.9em;"><strong>Date:</strong> ${new Date(m.date).toLocaleString()}</p>
        `));
    } catch (err) {
        res.status(500).send(`<h1>Error: ${err.message}</h1>`);
    }
});

// Serve HTML files
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/admin.html', (req, res) => res.sendFile(path.join(__dirname, 'admin.html')));

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server Running on Port ${PORT}`);
    console.log(`📱 Website: http://localhost:${PORT}`);
    console.log(`⚙️  Admin: http://localhost:${PORT}/admin.html`);
});