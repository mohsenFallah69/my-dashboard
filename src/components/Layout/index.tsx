import { type ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

interface Props {
    children: ReactNode
}

const Layout = ({ children }: Props) => {

    return (
        <div className="w-full min-h-screen border-b flex flex-col" dir="rtl">
            <Header />
            <div className="flex flex-1 flex-col md:flex-row">
                <Sidebar />
                <div className="w-full p-10" dir="ltr">
                    {children}
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Layout