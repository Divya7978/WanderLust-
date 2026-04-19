const User = require("../models/user");


module.exports.renderSignup = (req,res) => {
    res.render("users/signup.ejs")
}

module.exports.signup = async (req, res) => {
        try{
            let { username, email, password } = req.body;

        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);

        console.log(registeredUser);
        req.login(registeredUser,(err) => {
            if(err){
                return next(err);
        }
        req.flash("success", "Welcome to WanderLust!");
        res.redirect("/listings");
        });
    } catch(e){
           req.flash("error",e.message);
           req.redirect("/signup");
        }
};

module.exports.renderLogin = (req,res) => {
    res.render("users/login.ejs");
};

module.exports.login = async(req,res) => {
   req.flash("success","Welcome to WanderLust! You are logged in.");
   let redirectUrl =  res.locals.redirecturl || "/listings";
   res.redirect(redirectUrl);
};

module.exports.logout = (req,res,next) => {
    req.logout((err) => {
        if(err){
          return next(err)
        }
        req.flash("success","You are logged out!");
        res.redirect("/listings");

    });
};