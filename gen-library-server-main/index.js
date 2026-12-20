const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000;
require('dotenv').config();

//middleware
app.use(cors({
  origin:[
    "http://localhost:5173",
    "https://gen-library.web.app",
    "https://gen-library.firebaseapp.com"
  ]
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Gen Library organizer is running');
})

// console.log("USER = ",process.env.DB_USER);
// console.log("PASS = ",process.env.DB_PASS);

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.vis12hn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
console.log(uri);

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

    const allBooksCollection = client.db('genLibraryDB').collection('allBooks');
    const mangaCollection = client.db('genLibraryDB').collection('manga');
    const mysteryCollection = client.db('genLibraryDB').collection('mystery');
    const historyCollection = client.db('genLibraryDB').collection('history');
    const sciFiCollection = client.db('genLibraryDB').collection('sciFi');
    const borrowedCollection = client.db('genLibraryDB').collection('borrowedBooks');

    app.get('/allBooks', async (req, res) => {
      const cursor = allBooksCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.get('/allBooks/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const options = {
        projection: {
          _id: 1,
          name: 1,
          author: 1,
          quantity: 1,
          rating: 1,
          category: 1,
          description: 1,
          image: 1,
          text: 1
        }
      }
      const result = await allBooksCollection.findOne(query, options);
      res.send(result);
    })

    app.get('/manga/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const options = {
        projection: {
          _id: 1,
          name: 1,
          author: 1,
          quantity: 1,
          rating: 1,
          category: 1,
          description: 1,
          image: 1,
          text: 1
        }
      }
      const result = await mangaCollection.findOne(query, options);
      res.send(result);
    })

    app.get('/history/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const options = {
        projection: {
          _id: 1,
          name: 1,
          author: 1,
          quantity: 1,
          rating: 1,
          category: 1,
          description: 1,
          image: 1,
          text: 1
        }
      }
      const result = await historyCollection.findOne(query, options);
      res.send(result);
    })

    app.get('/mystery/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const options = {
        projection: {
          _id: 1,
          name: 1,
          author: 1,
          quantity: 1,
          rating: 1,
          category: 1,
          description: 1,
          image: 1,
          text: 1
        }
      }
      const result = await mysteryCollection.findOne(query, options);
      res.send(result);
    })

    app.get('/sciFi/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const options = {
        projection: {
          _id: 1,
          name: 1,
          author: 1,
          quantity: 1,
          rating: 1,
          category: 1,
          description: 1,
          image: 1,
          text: 1
        }
      }
      const result = await sciFiCollection.findOne(query, options);
      res.send(result);
    })

    app.put('/allBooks/:id', async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updateBook = req.body;

      const book = {
        $set: {
          name: updateBook.name,
          author: updateBook.author,
          quantity: updateBook.quantity,
          rating: updateBook.rating,
          category: updateBook.category,
          description: updateBook.description,
          image: updateBook.image,
          text: updateBook.text
        }
      }

      const result = await allBooksCollection.updateOne(filter, book, options);

      res.send(result);
    })
    app.get('/manga', async (req, res) => {
      const cursor = mangaCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.get('/mystery', async (req, res) => {
      const cursor = mysteryCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.get('/history', async (req, res) => {
      const cursor = historyCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.get('/sciFi', async (req, res) => {
      const cursor = sciFiCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.post('/allBooks', async (req, res) => {
      const addBook = req.body;
      console.log(addBook);
      const result = await allBooksCollection.insertOne(addBook);
      res.send(result);
    });

    app.get('/borrowedBooks', async (req, res) => {
      console.log(req.query.email);
      let query = {};
      if (req.query?.email) {
        query = { email: req.query.email }
      }
      const result = await borrowedCollection.find(query).toArray();
      res.send(result);
    })

    app.post('/borrowedBooks', async (req, res) => {
      const borrowed = req.body;
      console.log(borrowed);
      const result = await borrowedCollection.insertOne(borrowed);
      res.send(result);
    })

    app.delete('/borrowedBooks/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await borrowedCollection.deleteOne(query);
      res.send(result);
    })

    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Gen Library is running on port: ${port}`);
})