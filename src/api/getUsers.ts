import { type User } from "./types";
import api from ".";
import {isAxiosError} from "axios";


export async function fetchUsers(): Promise<User[] | undefined> {
    try {
        const { data } = await api.get<User[]>('/users');
        return data;
    } catch (error) {
        if (isAxiosError(error)) {
            console.error('Failed to fetch users:', error.response?.status, error.message);
        } else {
            throw error;
        }
    }
}
