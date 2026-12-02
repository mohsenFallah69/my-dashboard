import { fetchUsers } from "@/api/getUsers";
import { useQuery } from "@tanstack/react-query";
import { userColumns } from "./userColumns"
import DataTable from "@/components/Table/DataTable"


interface UsersProps {
    enabled: boolean
}

function Users({ enabled }: UsersProps) {

    const { error, data, isFetching } = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
        enabled
    })

    if (isFetching) return 'Loading...'

    if (error) return 'An error has occurred: ' + error.message

    return (
        <div>
            {data ? <DataTable data={data} columns={userColumns} /> : ''}
        </div>
    )
}

export default Users
