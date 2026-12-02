import type { User } from "@/api/types";
import { userColumns } from "./userColumns"
import DataTable from "@/components/Table/DataTable"

interface TableProps {
    users: User[]
}

export function TableOfUsers({ users }: TableProps) {
    return (
        <DataTable data={users} columns={userColumns} />
    )
}