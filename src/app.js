import express from 'express';

const app = express();

app.get('/api/hello', (req, res) => {
    res.status(200).json({
        message: 'Hello from CI/CD pipeline!',
    });
});

export default app;