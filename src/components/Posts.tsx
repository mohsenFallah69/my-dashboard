import { fetchPosts } from "@/api/getPosts";
import { useQuery } from "@tanstack/react-query";
import {
    Table,
    TableBody,
    // TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import type { Post } from "@/api/types";

interface TableProps {
    posts: Post[]
}
function TableOfPosts({posts}: TableProps) {
    return (
        <Table dir="ltr">
            {/* <TableCaption>پست ها</TableCaption> */}
            <TableHeader>
                <TableRow>
                    <TableHead className="w-3">userId</TableHead>
                    <TableHead className="w-3">Post Id</TableHead>
                    <TableHead>title</TableHead>
                    <TableHead>body</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {posts.map((post) => (
                    <TableRow key={post.id}>
                        <TableCell className="font-medium">{post.userId}</TableCell>
                        <TableCell className="font-medium">{post.id}</TableCell>
                        <TableCell className="max-w-[50px] text-wrap whitespace-normal">{post.title}</TableCell>
                        <TableCell className="max-w-[100px] text-wrap  whitespace-normal">{post.body}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
            <TableFooter>
                <TableRow>
                    <TableCell colSpan={3}>Total</TableCell>
                    <TableCell >{posts.length}</TableCell>
                </TableRow>
            </TableFooter>
        </Table>
    )
}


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
