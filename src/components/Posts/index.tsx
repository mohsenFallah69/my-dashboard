import { fetchPosts } from "@/api/getPosts";
import { useQuery } from "@tanstack/react-query";
import { postColumns } from "./postColumns"
import DataTable from "@/components/Table/DataTable"


interface PostsProps {
    enabled: boolean
}

function Posts({ enabled }: PostsProps) {

    const { error, data, isFetching } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
        enabled
    })

    if (isFetching) return 'Loading...'

    if (error) return 'An error has occurred: ' + error.message

    return (
        <div>
            {data ? <DataTable data={data} columns={postColumns} /> : ''}
        </div>
    )
}

export default Posts
