import database  from "../../Db/database.js";

const users = database.users

//get all users
export const getAllUsers = (req, res) => {
    return res.json(users)
}

//get user profile
export const getUserProfile = (req, res) =>{
    // user id
    const { id } = req.params
    const user = users.find((p) => p.id  === Number(id))

    if (!user){
        return res.status(404).json({error: "User not found !!"})
    }
    return res.json(user)
}
//get user by role
export const getUsersByRole = (req, res) => {
    const { role } = req.params;
    const usersByRole = users.filter((p) => p.role === role)
    return res.json(usersByRole)
}
//add new user

// update a user
