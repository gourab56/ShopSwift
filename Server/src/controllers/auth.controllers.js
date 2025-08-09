import asynHandler from "../utils/asynHandler.js";
import ApiError from "../utils/apierror.js";
import { User } from "../models/user.models.js";
import jwt from 'jsonwebtoken';
import Apiresponse from "../utils/Apiresponse.js";

// Helper to generate tokens
const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found while generating tokens");
    }
    if (
      typeof user.generateAccessToken !== "function" ||
      typeof user.generateRefreshToken !== "function"
    ) {
      throw new ApiError(500, "Token generation methods not defined on user model");
    }
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(500, "Failed to generate access and refresh token");
  }
};

// Registration
const registerUser = asynHandler(async (req, res) => {
  const { fullname, email, username, password } = req.body;
  if ([fullname, email, username, password].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "all fields are required");
  }
  const existingUser = await User.findOne({
    $or: [{ username }, { email }]
  });
  if (existingUser) {
    throw new ApiError(409, "User already exist with this username or email");
  }
  const user = await User.create({
    fullname,
    email,
    username: username.toLowerCase(),
    password
  });
  const createdUser = await User.findById(user._id).select("-password -refreshToken");
  return res.status(201).json(
    new Apiresponse(201, createdUser, "user created successfully")
  );
});

// Login
const loginUser = asynHandler(async (req, res) => {
  const { email, username, password } = req.body;
  if (!(username || email)) {
    throw new ApiError(401, "username or email is required");
  }
  const user = await User.findOne({ $or: [{ username }, { email }] });
  if (!user) {
    throw new ApiError(400, "user not exist in database");
  }
  const isPasswordValid = await user.isPasswordCorrect(password);
  if (!isPasswordValid) {
    throw new ApiError(401, "password not correct");
  }
  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id);
  const loggedInUser = await User.findById(user._id).select("-password -refreshToken");
  const options = {
    httpOnly: true,
    secure: true, // ❗ Use false on localhost if needed
    sameSite: "None"
  };
  return res.status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new Apiresponse(200, {
      user: loggedInUser,
      accessToken
    }, "login successfully"));
});

// Logout
const logoutUser = asynHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    $set: { refreshToken: undefined }
  }, {
    new: true
  });
  const options = {
    httpOnly: true,
    secure: true,
    sameSite: "None"
  };
  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(
      new Apiresponse(200, {}, "Logout successful")
    );
});

// Refresh Access Token
const refreshAccessToken = asynHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken;
  if (!incomingRefreshToken) {
    throw new ApiError(401, "Refresh token is required");
  }
  try {
    const decodedToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(decodedToken?._id);
    if (!user) {
      throw new ApiError(404, "User not found");
    }
    if (incomingRefreshToken !== user?.refreshToken) {
      throw new ApiError(401, "Refresh token is expired");
    }
    const options = {
      httpOnly: true,
      secure: true,
      sameSite: "None"
    };
    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id);
    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json(
        new Apiresponse(200, { accessToken, refreshToken },
          "Refresh token generated successfully"
        )
      );
  } catch (error) {
    throw new ApiError(401, "Invalid refresh token");
  }
});

export {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken
};