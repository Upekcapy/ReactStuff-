import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors({origin: 'http://localhost:3000'}));

app.get('/api/data', (req, res) => {
  res.json({ message: 'Hello from the server!' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
