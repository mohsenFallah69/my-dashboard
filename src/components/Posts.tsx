import { fetchPosts } from "@/api/getPosts";
import { useQuery } from "@tanstack/react-query";

interface Props {
    enabled: boolean
}

function Posts({ enabled }: Props) {

    const { error, data, isFetching } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
        enabled
    })

    if (isFetching) return 'Loading...'

    if (error) return 'An error has occurred: ' + error.message

    return (
        <div>
            {data ? data.map((item, index) => <p key={index}>{item.title}</p>) : ''}
        </div>
    )
}

export default Posts
