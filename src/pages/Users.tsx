import Users from "@/components/Users";
import Layout from "@/components/Layout";



function UsersPage() {
    return (
        <Layout>
            <div className="flex flex-1 flex-col md:flex-row">
                <div className="w-full p-10" dir="ltr">
                    <Users enabled={true} />
                </div>
            </div>
        </Layout>
    )
}

export default UsersPage
