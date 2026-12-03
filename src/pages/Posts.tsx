import Layout from "@/components/Layout";
import Posts from "@/components/Posts";



function PostsPage() {
    return (
        <Layout>
            <div className="flex flex-1 flex-col md:flex-row">
                <div className="w-full p-10" dir="ltr">
                    <Posts enabled={true} />
                </div>
            </div>
        </Layout>
    )
}

export default PostsPage
