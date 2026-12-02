import Posts from "@/components/Posts";
import Users from "@/components/Users";
import Layout from "@/components/Layout";
import { useState } from "react";
import Sidebar from "@/components/Layout/Sidebar";



function Home() {
    const [showPosts, setShowPosts] = useState(false)
    const [showUsers, setShowUsers] = useState(false)

    return (
        <Layout>
            <Sidebar setShowPosts={setShowPosts} setShowUsers={setShowUsers}/>
            <div>
                <Posts enabled={showPosts} />
                <Users enabled={showUsers} />
            </div>
        </Layout>
    )
}

export default Home
