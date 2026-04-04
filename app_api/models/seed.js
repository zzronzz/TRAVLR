const Mongoose = require('./db');
const Trip = require('./travlr');

var fs = require('fs');
var path = require('path');
var trips = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/trips.json'),'utf8'));

const seedDB = async () => {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
}

seedDB().then(async () => {
    await Mongoose.connection.close();
    process.exit(0);
});