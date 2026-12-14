import { addNewUser } from "../repositories/user.repo";
import type { CreateUserDbData } from '../types/user.type';

export const createNewUser = (data:CreateUserDbData) => {
    try {
        const created = addNewUser(data);
        
        if(created) {
            return true;
        }


    
    
    } catch (error) {
        return error;
    }
};