import { users } from "@/data/users"

export const loginUser = (email:string, password: string) =>{
const user= users.find(
    (user)=> user.email.toLowerCase() === email.toLocaleLowerCase() && user.password ===password);

    if(!user){
        return null;
    }
    return user
}