import { fetchPosts } from "@/api/getPosts";
import { useQuery } from "@tanstack/react-query";
import { TableOfPosts } from "./PostsTable";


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
            {data ? <TableOfPosts posts={data}/> : ''}
        </div>
    )
}

export default Posts
