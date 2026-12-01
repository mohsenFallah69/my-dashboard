import { type Post } from "./types";
import api from ".";
import {isAxiosError} from "axios";


export async function fetchPosts(): Promise<Post[] | undefined> {
    try {
        const { data } = await api.get<Post[]>('/posts');
        return data;
    } catch (error) {
        if (isAxiosError(error)) {
            // error.response?.data is typed as ApiError
            console.error('Failed to fetch posts:', error.response?.status, error.message);
        } else {
            throw error;
        }
    }
}
