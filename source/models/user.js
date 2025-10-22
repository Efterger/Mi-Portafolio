import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    userName: {
      type: String,
      required: true,
      unique: true, 
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    accountType: {
      type: String,
      enum: ['Personal','Professional', 'Admin'],
      default: 'Personal'
    },
    profilePictures: {
      type: String,
      require: false,
    },
    password: {
      type: String,
      required: true,
    },
    bio: {
      type: String,
      default: ''
    },
    followers: [{
        type: Schema.Types.ObjectId,
        ref: "user",
      }],
    following: [{
        type: Schema.Types.ObjectId,
        ref: "user",
      }],
    posts: [{
      type: Schema.Types.ObjectId,
      ref: 'post',
      require: true,
      default: [null]
    }],
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.password;
      },
    },
  }
);

const User = model("User", userSchema);
export default User;
