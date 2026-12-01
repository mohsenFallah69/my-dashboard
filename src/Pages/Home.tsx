import Posts from "@/components/ui/Posts";
import Users from "@/components/ui/Users";
import { useState } from "react";


function Home() {
    const [enabledPosts, setEnabledPosts] = useState(false)
    const [enabledUsers, setEnabledUsers] = useState(false)

    const handleClickPosts = () => {
        console.log(enabledPosts)
        setEnabledPosts(true);
    };

     const handleClickUsers = () => {
        console.log(enabledUsers)
        setEnabledUsers(true);
    };


    return (
        <>
            <button onClick={handleClickPosts}>Click for get Posts</button>
            <button onClick={handleClickUsers}>Click for get Users</button>

            <Posts enabled={enabledPosts} />
            <Users enabled={enabledUsers} />
        </>
    )
}

export default Home
