import { type ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

interface Props {
    children: ReactNode
}

const Layout = ({ children }: Props) => {

    return (
        <div className="w-full min-h-screen border-b flex flex-col" dir="rtl">
            <Header/>
            {children}
            <Footer />
        </div>
    )
}

export default Layout