const mongodb = require('mongodb');
const MongoClient = mongodb.MongoClient;
const ObjectID = mongodb.ObjectId;
let database;

async function getDatabase() {
    if (database) return database;
    try {
        const client = await MongoClient.connect('mongodb://127.0.0.1:27017');
        database = client.db('library');
        return database;
    } catch (err) {
        console.error('Failed to connect to MongoDB:', err);
        throw err;
    }
}

module.exports = { getDatabase,ObjectID };