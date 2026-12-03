const http = require('http');
const { MongoClient } = require('mongodb');

const mongoUrl = process.env.MONGO_URL || 'mongodb://mongo-db:27017';
const client = new MongoClient(mongoUrl);

const server = http.createServer(async (req, res) => {
  try {
    await client.connect();
    const db = client.db('devops_lab');
    const collection = db.collection('visits');

    await collection.insertOne({ time: new Date() });
    const count = await collection.countDocuments();

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <h1>Success! App + MongoDB Database Live Hai!</h1>
      <h2>Total Database Visits Count: ${count}</h2>
      <p>Container restart hone par bhi yeh count delete nahi hoga.</p>
    `);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Database Connection Error: ' + err.message);
  }
});

server.listen(3000, () => console.log('Server running on port 3000'));
