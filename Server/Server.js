import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors());
app.get('/', (req, res) => {
res.send('Hello World');
});
app.get('/api/message', (req, res) => {
res.json({ message: "Hello from the Express backend!" });
});
app.listen(3000, () => {
console.log('Server is running on http://localhost:3000');
});