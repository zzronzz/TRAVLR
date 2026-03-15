const travel = (req, res) => {
    res.render('travel', {
        title: "Travel",
        home: "",
        travel: "selected"
    });
};

module.exports = { travel };