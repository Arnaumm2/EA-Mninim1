import express from 'express';
import controller from '../controllers/collection';
import { Schemas, ValidateJoi } from '../middleware/joi';

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Collections
 *     description: Manage user collections with tags and items
 *
 * components:
 *   schemas:
 *     Collection:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789999"
 *         name:
 *           type: string
 *           example: "My favorite restaurants"
 *         user_id:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789010"
 *         items:
 *           type: array
 *           items:
 *             type: string
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *           example: ["italian", "cheap", "barcelona"]
 *         createdAt:
 *           type: string
 *           format: date-time
 *
 *     CollectionCreateUpdate:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *         user_id:
 *           type: string
 *         items:
 *           type: array
 *           items:
 *             type: string
 *         tags:
 *           type: array
 *           items:
 *             type: string
 */

/**
 * @openapi
 * /collections:
 *   post:
 *     summary: Create a new collection
 *     tags: [Collections]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CollectionCreateUpdate'
 *     responses:
 *       201:
 *         description: Collection created
 *       422:
 *         description: Validation error
 */
router.post('/', ValidateJoi(Schemas.collection.create), controller.create);

/**
 * @openapi
 * /collections:
 *   get:
 *     summary: Get all collections (paginated + search + filter by tag)
 *     tags: [Collections]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         example: 10
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         example: "favorite"
 *       - in: query
 *         name: tag
 *         schema:
 *           type: string
 *         example: "italian"
 *     responses:
 *       200:
 *         description: List of collections
 */
router.get('/', controller.readAll);

/**
 * @openapi
 * /collections/{id}:
 *   get:
 *     summary: Get a collection by ID
 *     tags: [Collections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Collection found
 *       404:
 *         description: Not found
 */
router.get('/:id', controller.read);

/**
 * @openapi
 * /collections/{id}:
 *   put:
 *     summary: Update a collection
 *     tags: [Collections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CollectionCreateUpdate'
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not found
 */
router.put('/:id', ValidateJoi(Schemas.collection.update), controller.update);

/**
 * @openapi
 * /collections/{id}:
 *   delete:
 *     summary: Delete a collection
 *     tags: [Collections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Deleted
 *       404:
 *         description: Not found
 */
router.delete('/:id', controller.remove);

/**
 * @openapi
 * /collections/user/{userId}:
 *   get:
 *     summary: Get all collections by user ID
 *     tags: [Collections]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: The user's ObjectId
 *     responses:
 *       200:
 *         description: Collections found
 *       404:
 *         description: No collections found
 */
router.get('/user/:userId', controller.readByUser);

/**
 * @openapi
 * /collections/{id}/add-item:
 *   post:
 *     summary: Add a restaurant item to an existing collection
 *     tags: [Collections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Collection ObjectId
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AddItemToCollection'
 *     responses:
 *       200:
 *         description: Item added to collection
 *       404:
 *         description: Collection not found
 *       422:
 *         description: Validation error
 */
router.post('/:id/add-item', controller.addItemToCollection);

export default router;