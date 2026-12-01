import { fetchUsers } from "@/api/getUsers";
import { useQuery } from "@tanstack/react-query";

interface Props {
    enabled: boolean
}

function Users({ enabled }: Props) {

    const { error, data, isFetching } = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
        enabled
    })

    if (isFetching) return 'Loading...'

    if (error) return 'An error has occurred: ' + error.message

    return (
        <div>
            {data ? data.map((item, index) => <p key={index}>{item.name}</p>) : ''}
        </div>
    )
}

export default Users
