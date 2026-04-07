import request from 'supertest';
import app from '../src/app.js';

test('GET /api/hello should return status 200', async () => {
    const response = await request(app).get('/api/hello');
    expect(response.status).toBe(200);
});