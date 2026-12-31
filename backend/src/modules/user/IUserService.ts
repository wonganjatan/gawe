import { UserResponse } from "../../types/User";

export interface IUserService {
    findAll(): Promise<UserResponse[]>
    findById(id: number): Promise<UserResponse | null>
    delete(id: number): Promise<void>
}