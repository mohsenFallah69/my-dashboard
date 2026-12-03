import { useGetUsers } from "@/api/getUsers";
import { userColumns } from "./userColumns"
import DataTable from "@/components/Table/DataTable"
import ApiLayout from "../Layout/ApiLayout";


interface UsersProps {
    enabled: boolean
}

function Users({ enabled }: UsersProps) {

    const { error, data, isFetching } = useGetUsers({
        enabled
    })

    return (
        <ApiLayout error={error} isLoading={isFetching}>
            {data ? <DataTable data={data} columns={userColumns} /> : ''}
        </ApiLayout>
    )
}

export default Users
