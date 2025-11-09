import { insertUser, findUserByEmail } from '../models/user.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { ApiError } from '../helper/ApiError.js'

const signUp = async (req, res, next) => {
  const { user } = req.body
  try {
    if (!user || !user.email || !user.password) {
      return next(new ApiError('Email and password required', 400))
    }

    const hashed = await bcrypt.hash(user.password, 10)
    const result = await insertUser(user.email, hashed)
    res.status(201).json(result.rows[0])
  } catch (err) {
    next(err)
  }
}

const signIn = async (req, res, next) => {
  const { user } = req.body
  try {
    const found = await findUserByEmail(user.email)
    if (found.rowCount === 0) {
      return next(new ApiError('User not found', 404))
    }

    const isMatch = await bcrypt.compare(user.password, found.rows[0].password)
    if (!isMatch) {
      return next(new ApiError('Invalid password', 401))
    }

    const token = jwt.sign(
      { id: found.rows[0].id, email: found.rows[0].email },
      process.env.JWT_SECRET_KEY,
      { expiresIn: '1h' }
    )
    res.status(200).json({ token, email: user.email })
  } catch (err) {
    next(err)
  }
}

export { signUp, signIn }