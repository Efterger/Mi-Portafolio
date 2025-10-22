import {model, Schema} from "mongoose";

const postSchema = new Schema(
  {
  autor: {
    type: Schema.Types.ObjectId,
    require: true
  },
  typePost: {
    type: String,
    enum: ['Public', 'Private', 'except'],
    default: 'Public'
  },
  content: {
    type: String,
    require: true
  },
  imagen: {
    type: String,
    require: false
  },
  like: [{
    type: Schema.Types.ObjectId,
  }],
  comments: [{
    type: Schema.Types.ObjectId,
  }]
}, {
    timestamps: true, 
    toJSON: {
      transform: function (doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.password;
      }, 
    } 
  }
)

const Post = model("Post", postSchema);
export default Post;