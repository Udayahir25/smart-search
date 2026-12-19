import { Router } from 'express'
import { find } from '../controllers/search.controller.js'
import { validateSearch } from '../middleware/validate.js'
export default Router().post('/', validateSearch, find)
