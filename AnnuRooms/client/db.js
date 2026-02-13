const mongoose = require('mongoose');

var mongoURL = process.env.MONGODB_URI || 'mongodb+srv://Anushka:annu@cluster0.csjzbky.mongodb.net/mern-rooms?retryWrites=true&w=majority'

mongoose.connect(mongoURL, {
    serverSelectionTimeoutMS: 5000,
}).catch(err => {
    console.log('MongoDB connection error:', err.message);
});

var connection = mongoose.connection;

connection.on('error', (err) => {
    console.log('MongoDB connection Failed:', err.message);
});

connection.on('connected', () => {
    console.log('MongoDB connection Successful');
});


module.exports = mongoose;