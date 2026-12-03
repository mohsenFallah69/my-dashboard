import { type User } from "@/types/apiTypes";
import api from ".";
import { useQuery } from "@tanstack/react-query";


async function fetchUsers(): Promise<User[] | undefined> {
    const { data } = await api.get<User[]>('/users');
    return data;
}

interface Props {
    enabled: boolean
}
export const useGetUsers = ({ enabled }: Props) => {
    const { error, data, isFetching } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchUsers,
        enabled
    })

    return {
        error,
        data,
        isFetching
    }
}
