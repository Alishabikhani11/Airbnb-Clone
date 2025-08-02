// const express=require("express");
// const app=express();
// const users=require("./routes/user.js");
// const posts=require("./routes/post.js");
// const session=require("express-session");
// const sessionOptions={secret:"mySecret",
// resave:false,
// saveUninitialized :true};
// const flash=require("connect-flash");

// app.use(session(sessionOptions));
// app.use(flash());

// const path = require('path');

// app.set("view engine","ejs");
// app.set("views",path.join(__dirname,"views"));

// app.use((req,res,next)=>{
//     res.locals.successMessage = req.flash("success");
//     res.locals.errorMessage = req.flash("error");
//     next();
// });

// app.get("/register",(req,res)=>{
//     let{name="anonymous"}=req.query;
//     req.session.name=name;

//     if(name==="anonymous"){
//         req.flash("error","user not registered!");
//     }
//     else{
//         req.flash("success","user registered successfully!");
//     }
    
//     res.redirect("/hello");
// });

// app.get("/hello",(req,res)=>{
//     res.render("page.ejs",{name:req.session.name});
// });


// // app.get("/reqCount",(req,res)=>{
// //     if(req.session.count){
// //         req.session.count++;
// //     }
// //     else{
// //     req.session.count=1;
// //     }
    
// //     res.send(`you sent a request ${req.session.count} times`);
// // });

// app.listen("9000",()=>{
// console.log("server is listening to port 9000")
// });

const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

// Session Configuration
const sessionOptions = {
    secret: "mySecret",
    resave: false,
    saveUninitialized: true
};

app.use(session(sessionOptions));
app.use(flash());

// Set View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware to Set Flash Messages in Locals
app.use((req, res, next) => {
    res.locals.successMessage = req.flash("success");
    res.locals.errorMessage = req.flash("error");
    next();
});

// Route to Register User
app.get("/register", (req, res) => {
    let { name = "anonymous" } = req.query;
    req.session.name = name;

    if (name === "anonymous") {
        req.flash("error", "User not registered!");
    } else {
        req.flash("success", "User registered successfully!");
    }

    res.redirect("/hello");
});

// Route to Render Map Page
app.get("/hello", (req, res) => {
    res.render("page", { name: req.session.name });
});

// Start Server
app.listen(9000, () => {
    console.log("Server is listening on port 9000");
});
