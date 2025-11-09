import jwt from 'jsonwebtoken'

const { verify } = jwt

const auth = (req, res, next) => {
  const header = req.headers['authorization']

  if (!header) {
    return res.status(401).json({ message: 'No token provided' })
  }
 
  const token = header.startsWith('Bearer ') ? header.split(' ')[1] : header

  verify(token, process.env.JWT_SECRET_KEY, (err, decoded) => {
    if (err) {
      console.error('JWT verification failed:', err.message)
      return res.status(401).json({ message: 'Failed to authenticate token' })
    }

    req.user = decoded
    next()
  })
}

export { auth }
