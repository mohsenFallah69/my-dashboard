import type { Post } from "@/api/types";
import { postColumns } from "./postColumns"
import DataTable from "@/components/Table/DataTable"

interface TableProps {
    posts: Post[]
}

export function TableOfPosts({ posts }: TableProps) {
    return (
        <DataTable data={posts} columns={postColumns} />
    )
}