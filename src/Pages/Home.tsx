import Posts from "@/components/Posts";
import Users from "@/components/Users";
import Layout from "@/components/Layout";
import { useState } from "react";
import Sidebar from "@/components/Layout/Sidebar";



function Home() {
    const [tableName, setTableName] = useState<'users' | 'posts' | ''>('')
    const showPosts = tableName === 'posts'
    const showUsers = tableName === 'users'

    return (
        <Layout>
            <div className="flex flex-1 flex-col md:flex-row">
                <Sidebar setTableName={setTableName} />
                <div className="w-full p-10" dir="ltr">
                    {tableName && (
                        <>
                            {showPosts ? < Posts enabled={showPosts} />
                                : <Users enabled={showUsers} />}
                        </>
                    )}
                </div>
            </div>
        </Layout>
    )
}

export default Home
