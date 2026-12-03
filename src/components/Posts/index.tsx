import { useGetPosts } from "@/api/getPosts";
import { postColumns } from "./postColumns"
import DataTable from "@/components/Table/DataTable"
import ApiLayout from "@/components/Layout/ApiLayout";


interface PostsProps {
    enabled: boolean
}

function Posts({ enabled }: PostsProps) {

    const { error, data, isFetching } = useGetPosts({ enabled })

    return (
        <ApiLayout error={error} isLoading={isFetching}>
                {data ? <DataTable data={data} columns={postColumns} /> : ''}
        </ApiLayout>
    )
}

export default Posts
