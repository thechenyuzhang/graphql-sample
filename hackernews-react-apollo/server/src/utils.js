const jwt = require('jsonwebtoken')
const APP_SECRET = (process.env.APP_SECRET || '').trim()
if (Buffer.byteLength(APP_SECRET) < 32) {
  throw new Error('Set a private APP_SECRET of at least 32 bytes before starting the server')
}

function getUserId(context) {
  const Authorization = context.request.get('Authorization')
  if (Authorization) {
    const token = Authorization.replace('Bearer ', '')
    const { userId } = jwt.verify(token, APP_SECRET)
    return userId
  }

  throw new Error('Not authenticated')
}

module.exports = {
  APP_SECRET,
  getUserId,
}
