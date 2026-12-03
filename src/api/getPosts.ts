import { type Post } from "../types/apiTypes";
import api from ".";
import { useQuery } from "@tanstack/react-query";


async function fetchPosts(): Promise<Post[] | undefined> {
    const { data } = await api.get<Post[]>('/posts');
    return data;
}

interface Props {
    enabled: boolean
}
export const useGetPosts = ({ enabled }: Props) => {
    const { error, data, isFetching } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
        enabled
    })

    return {
        error,
        data,
        isFetching
    }
}
