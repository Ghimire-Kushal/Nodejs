const home = async (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to the home page!',
    });
};

module.exports = {
    home,
};
