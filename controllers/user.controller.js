const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendVerificationMail = require("../services/email.service");

const register = async (req, res) => {
    try {
        console.log(req.body);
        const newUser = new User(req.body);
        const result = await newUser.save();
        await sendVerificationMail({
            email: req.body.email,
            name: req.body.firstName,
        });
        // res.status(200).json(result);
        res.send({ message: "User Registered Successfully" });
    } catch (err) {
        res.send({ message: err.message });
    }
};

const login = async (req, res) => {
    try {
        console.log(req.body);
        // console.log
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.send({ message: "user does not exist" });

        const verify = await bcrypt.compare(password, user.password);
        if (!verify) return res.send({ message: "password does not match" });

        const token = jwt.sign({ data: user }, "myvertopsecret", {
            expiresIn: "60s",
        });
        console.log(token);
        res.send({ message: "user logged in successfully", token: token });

        // res.send({ message: "user logged in successfully" });
    } catch (err) {
        console.log(err);
        res.send({ message: err.message });
    }
};
const dashboard = (req, res) => {
    //   console.log(req.headers.authorization);
    const token = req.headers.authorization.split(" ")[1];
    console.log(token);
    const decoded = jwt.verify(token, "myvertopsecret");
    console.log(decoded);
    res.send("dashboard");
};

module.exports = { register, login, dashboard };

// Assignment: create an app with sign-up and sign-in with a secure "enough" dashboard (for fullstack student, use react for your front end, and for backend ony student use HTML and js and css). it goes without saying that a good ui should be provided
// 2. also with what you have know now, try and achive reset password also. give it a try and give it your best. do research to know if you need to, but try and do it yourself.....
// PS. there are documentations for all the packages used, you can always find it out on their websites. okay? Happy coding guys. see you in the next class.