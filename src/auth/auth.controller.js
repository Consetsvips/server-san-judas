import User from '../users/user.models'
import { hash } from 'argon2'

export const register = async (req, res) => {
    try{
        const data = req.body

        let profilePicture = req.fileRelativePath || 'profiles/default-avatar.png'
        const encriptedPassword = await hash(data.password)

        const newUser = await User.create({
            name: data.name,
            surname: data.surname,
            username: data.username,
            email: data.email,
            password: data.password,
            profilePicture
        })
    }catch(error){
        return res.status(500).jason({
            message: 'Error al registrar el usuario',
            err: error.message
        })
    }
}