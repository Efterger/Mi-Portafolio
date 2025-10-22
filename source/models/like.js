import { Schema } from "mongoose";

const likeSchema = new Schema({
  autor: {
    type: Schema.type.ObjectId,
    ref: 'user',
    require: true
  },
  post:  {
    type: Schema.Types.ObjectId,
    ref: 'post',
    require: true
  },
},{
    timestamps: true,
    toJSON: {
      transform: function (doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.password;
      },
    },
})
const Like = mongoose.model('Like', likeSchema);
export default Like