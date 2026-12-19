import { Router } from 'express'
import { create, list, remove } from '../controllers/document.controller.js'
import { validateDocument, validateId } from '../middleware/validate.js'
const router = Router()
router.get('/', list)
router.post('/', validateDocument, create)
router.delete('/:id', validateId, remove)
export default router
