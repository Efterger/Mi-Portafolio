import { Schema, model } from "mongoose";

const commentSchema = new Schema({
    autor: {
      type: Schema.Types.ObjectId,
      require: true,
    },
    description: {
      type: String,
      require: [true, 'no se puede hacer un comentario vacio']
    }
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
  }
)

const comment = model('Comment', commentSchema)
export default comment