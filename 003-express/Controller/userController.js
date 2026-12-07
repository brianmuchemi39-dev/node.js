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
    const usersByRole = users.filter((u) => u.role === role)
    return res.json(usersByRole)
}
//add new user
export const addUser = (req, res) =>{
    const {fullname, email, role, is_active} = req.body;
    if(!fullname || !email || !role || !is_active){
        return res.status(400).json({error: "all the fields are required!!"})
    }

    const newUser = {
        id: users.length + 1,
        fullname,
        role,
        is_active

    }

    user.push(newUser);

    return res.status(201).json({
        message: "user was added successfully"
    })
}
// update a user
export const updateUser = (req, res) => {
    const { id } = req.params
    const { newfullname, newemail, newrole,  is_active} = req.body
    const user = users.find((u) => u.id === Number(id))

    if(newfullname) {
        user.fullname = newfullname
    
    }
    if(newemail){
        user.email = newemail
    }
    if( newrole) {
        userRole = newrole
    }

    if(is_active){
        user.is_active = is_active
    }

    return res.json(users)

}

//delete user

export const deleteUser  = (req, res) => {
    //userid from the request parameters

    const userid = req.params.id

    const userIndex = users.findIndex((user) => user.id === Number(userid)) //returns the index of the user
const deletedUser = users.splice(userIndex, 1)

return res.json({ 
    message : "user deleted successfully",
    user: deletedUser[0]
})

}