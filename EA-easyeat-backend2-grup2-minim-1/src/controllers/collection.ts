import { Request, Response } from 'express';
import CollectionService from '../services/collection';

const create = async (req: Request, res: Response) => {
    const data = await CollectionService.createCollection(req.body);
    return res.status(201).json(data);
};

const read = async (req: Request, res: Response) => {
    const data = await CollectionService.getCollection(req.params.id);
    return data ? res.json(data) : res.status(404).json({ message: 'not found' });
};

const readByUser = async (req: Request, res: Response) => {
    const data = await CollectionService.getCollectionsByUser(req.params.id);
    return data ? res.json(data) : res.status(404).json({ message: 'not found' });
};

const readAll = async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const data = await CollectionService.getAllCollections(page, limit, search);
    return res.json(data);
};

const update = async (req: Request, res: Response) => {
    const data = await CollectionService.updateCollection(req.params.id, req.body);
    return data ? res.json(data) : res.status(404).json({ message: 'not found' });
};

const remove = async (req: Request, res: Response) => {
    const data = await CollectionService.deleteCollection(req.params.id);
    return data ? res.json(data) : res.status(404).json({ message: 'not found' });
};

const addItemToCollection = async (req: Request, res: Response) => {
    try {
        const collectionId = req.params.id;
        const { itemId } = req.body;

        console.log("COLLECTION ID:", collectionId);
        console.log("ITEM ID:", itemId);

        if (!itemId) {
            return res.status(400).json({ message: 'itemId is required' });
        }

        const updated = await CollectionService.addItemToCollection(collectionId, itemId);

        return updated
            ? res.status(200).json(updated)
            : res.status(404).json({ message: 'Collection not found' });

    } catch (error) {
        console.error("ERROR ADD ITEM:", error);
        return res.status(500).json({ message: 'Error adding item to collection' });
    }
};

export default {
    create,
    read,
    readAll,
    update,
    remove,
    readByUser,
    addItemToCollection
};