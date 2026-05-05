import mongoose, { Schema, Document } from 'mongoose';

export interface ICollection extends Document {
    name: string;
    user_id?: mongoose.Types.ObjectId[];
    items: mongoose.Types.ObjectId[];
    tags: string[];
    createdAt: Date;
}

const CollectionSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        user_id: { type: mongoose.Schema.Types.ObjectId,required:true,ref: 'Customer' },
        items: [{type: mongoose.Schema.Types.ObjectId,required: true,ref: 'Restaurant'}],
        tags: [{ type: String }]
    },
    { timestamps: true }
);

export const CollectionModel = mongoose.model<ICollection>('Collection', CollectionSchema); 