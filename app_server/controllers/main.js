const index = (req, res) => {
    res.render('index', {
        title: "Travlr Getaways",
        home: "selected",
        travel: ""
    });
};

module.exports = { index };