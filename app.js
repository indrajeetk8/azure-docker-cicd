
const http = require('http');
const {MongoClient  } = require('mongodb');

const mongourl = process.env.MONGO_URL || 'mongodb://mongo-db:27017;
const client = new MongoClient(mongoUrl);

const server = http.createServer(async (req, res) => {
   try {
    await client.connect();
    const db = client.db('devops_lab');
    const collection = db.collection('visits');


   //har visit ko database mai save kareian 
   await client.insertOne({ time: new Date() });
   const count = await collection.countDocuments();


  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>The Metamorphosis | Franz Kafka</title>

      <style>
        * {
          box-sizing: border-box;
        }

        body {
          background: #151515;
          color: #dedbd5;
          font-family: Georgia, serif;
          margin: 0;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px;
        }

        .container {
          max-width: 750px;
          text-align: center;
        }

        .label {
          color: #a68b66;
          letter-spacing: 5px;
          font-size: 12px;
          text-transform: uppercase;
        }

        h1 {
          font-size: 48px;
          font-weight: normal;
          margin: 35px 0;
        }

        .story {
          font-size: 22px;
          line-height: 1.9;
          color: #bdb8ae;
          font-style: italic;
        }

        .author {
          margin-top: 45px;
          color: #a68b66;
          letter-spacing: 3px;
          font-size: 14px;
        }

        .footer {
          margin-top: 65px;
          font-size: 11px;
          color: #666;
          letter-spacing: 2px;
        }

        @media (max-width: 600px) {
          h1 {
            font-size: 36px;
          }

          .story {
            font-size: 19px;
          }
        }
      </style>
    </head>

    <body>
      <div class="container">

        <div class="label">A Literary Masterpiece · 1915</div>

        <h1>The Metamorphosis</h1>

        <div class="story">
          "One morning, Gregor Samsa awoke from troubled dreams
          and discovered that he had transformed into a gigantic insect."




           written by Indrajeet singh webpage
        </div>

        <div class="author">
          FRANZ KAFKA
        </div>

        <div class="footer">
          ON IDENTITY · EXISTENCE · ALIENATION
        </div>

      </div>
    </body>
    </html>
  `);
});

server.listen(3000, () => {
  console.log('Kafka literary experience running on port 3000');
});



