// import User from "../models/user.model.js";
// import { errorHandler } from "../utils/error.js";
// import bcryptjs from "bcryptjs";
// import jwt from "jsonwebtoken";

// export const signup = async (req, res, next) => {
//   const { username, email, password } = req.body;

//   const isValidUser = await User.findOne({ email });

//   if (isValidUser) {
//     return next(errorHandler(400, "User already Exist"));
//   }

//   const hashedPassword = bcryptjs.hashSync(password, 10);

//   const newUser = new User({
//     username,
//     email,
//     password: hashedPassword,
//   });

//   try {
//     await newUser.save();

//     res.status(201).json({
//       success: true,
//       message: "User Created Successfully",
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// export const signin = async (req, res, next) => {
//   console.log(req.body);

//   const { email, password } = req.body;

//   try {
//     const validUser = await User.findOne({ email });

//     if (!validUser) {
//       return next(errorHandler(404, "User not found"));
//     }

//     const validPassword = bcryptjs.compareSync(password, validUser.password);

//     if (!validPassword) {
//       return next(errorHandler(401, "Wrong Credentials"));
//     }

//     const token = jwt.sign({ id: validUser._id }, process.env.JWT_SECRET);

//     const { password: pass, ...rest } = validUser._doc;

//     res.cookie("access_token", token, { httpOnly: true }).status(200).json({
//       success: true,
//       message: "Login Successful!",
//       rest,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// export const signout = async (req, res, next) => {
//   try {
//     res.clearCookie("access_token");

//     res.status(200).json({
//       success: true,
//       message: "User logged out successfully",
//     });
//   } catch (error) {
//     next(error);
//   }
// };

import User from "../models/user.model.js";
import { errorHandler } from "../utils/error.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

const signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const isValidUser = await User.findOne({ email });

    if (isValidUser) {
      return next(errorHandler(400, "User with this email already exists"));
    }

    const hashedPassword = bcryptjs.hashSync(password, 10);
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(201).json({
      success: true,
      message: " User Created Successfully !! ",
    });
  } catch (error) {
    next(error);
  }
};

const signin = async (req, res, next) => {
    console.log(req.body);
    
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      // return res
      // .status(400)
      // .json({ success: false, message: "All fields are required" });
      return next(errorHandler(400, "All field are required"));
    }
    const validUser = await User.findOne({ email });
    if (!validUser) {
      return next(errorHandler(404, "user not found"));
    }
    const validPassword = bcryptjs.compareSync(password, validUser.password);
    if (!validPassword) {
      return next(errorHandler(401, "Wrong Credentials !"));
    }

    // const token = jwt.sign({ id: validUser._id }, process.env.SECRET_KEY);
    const token = jwt.sign({ id: validUser._id }, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    const { password: pass, ...rest } = validUser._doc;

    // 1. What is validUser._doc?

    // If you are using Mongoose (MongoDB ODM), when you fetch a document (e.g., validUser),
    // it contains extra Mongoose methods and metadata.
    // . _doc gives you the raw object data from the document (like username, email, password, etc.).

    // Example:

    // validUser._doc = {
    //   _id: "64a1fbb3c7d9f1234567890",
    //   username: "ashish",
    //   email: "ashish@example.com",
    //   password: "hashedPassword123"
    // }

    //{ password: pass, ...rest } means: Take the password field from validUser._doc
    //Store it in a new variable called pass
    //Collect all remaining fields into an object called rest.
    // Normally you don’t want to send the password back to the client (even if it’s hashed).
    // This trick allows you to exclude password easily and still return the rest of the user data.

     res
      .status(200)
      .cookie("access_token", token, {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
        secure: true,
      })
      .json({
        success: true,
        message: `Welcome back ${rest.username}`,
        rest,
      });
  } catch (error) {
    next(error);
  }
};

 const signout = async (req, res, next) => {
  try {
    res.clearCookie("access_token");

    res.status(200).json({
      success: true,
      message: "User logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};

export { signup, signin, signout };
