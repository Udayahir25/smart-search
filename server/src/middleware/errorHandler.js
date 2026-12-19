import ApiError from '../utils/ApiError.js'
export function notFound(req, res, next) {
  next(new ApiError(404, 'Route not found'))
}
export function errorHandler(error, req, res, next) {
  let status = 500
  let message = 'Something went wrong. Please try again.'
  if (error instanceof ApiError) {
    status = error.statusCode
    message = error.message
  } else if (error.type === 'entity.parse.failed') {
    status = 400
    message = 'Invalid JSON body.'
  } else if (error.status === 413) {
    status = 413
    message = 'Request too large.'
  } else if (['ValidationError', 'CastError'].includes(error.name)) {
    status = 400
    message = 'Invalid document data.'
  }
  res.status(status).json({ success: false, message })
}
