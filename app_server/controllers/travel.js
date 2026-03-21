const fs = require('fs');

/* GET Travel page */
const travel = (req, res) => {

const trips = JSON.parse(
fs.readFileSync('./data/trips.json', 'utf8')
);

res.render('travel', {
title: "Travel",
home: "",
travel: "selected",
trips: trips
});
};

module.exports = { travel };