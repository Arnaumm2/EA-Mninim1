import { CollectionModel, ICollection } from '../models/collection';
import mongoose from 'mongoose';

const createCollection = async (data: Partial<ICollection>) => {
    const collection = new CollectionModel({
        _id: new mongoose.Types.ObjectId(),
        ...data
    });

    return await collection.save();
};

const getCollection = async (id: string) => {
    return await CollectionModel.findById(id).populate('items', 'profile.name');
};

const getCollectionsByUser = async (userId: string) => {
    return await CollectionModel.find({ user_id: userId })
        .populate('items', 'profile.name');
};

const getAllCollections = async (page = 1, limit = 10, search?: string) => {
    const skip = (page - 1) * limit;

    const query = search
        ? { name: { $regex: search, $options: 'i' } }
        : {};

    return await CollectionModel.find(query).populate('items', 'profile.name').skip(skip).limit(limit);
};

const updateCollection = async (id: string, data: Partial<ICollection>) => {
    const collection = await CollectionModel.findById(id);

    if (!collection) return null;

    collection.set(data);
    return await collection.save();
};

const deleteCollection = async (id: string) => {
    return await CollectionModel.findByIdAndDelete(id);
};

const addItemToCollection = async (collectionId: string, itemId: string) => {
    if (!mongoose.Types.ObjectId.isValid(collectionId) || !mongoose.Types.ObjectId.isValid(itemId)) {
        throw new Error('Invalid ObjectId');
    }
    const collection = await CollectionModel.findById(collectionId);
    if (!collection) return null;
    const itemObjectId = new mongoose.Types.ObjectId(itemId);
    const exists = collection.items.some(
        (item) => item.toString() === itemId
    );
    if (!exists) {
        collection.items.push(itemObjectId);
        await collection.save();
    }
    return await collection.populate('items', 'profile.name');
};

export default {
    createCollection,
    getCollection,
    getAllCollections,
    updateCollection,
    deleteCollection,
    addItemToCollection,
    getCollectionsByUser
};
