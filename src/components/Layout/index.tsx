import { type ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { cn } from "@/lib/utils"
import { useTheme } from '@/store/useTheme';

interface Props {
    children: ReactNode
}

const Layout = ({ children }: Props) => {
    const theme = useTheme();


    return (
        <div className={cn(
            "w-full min-h-screen border-b transition-colors",
            theme === 'dark' ? "border-stone-800 bg-stone-950 text-white" : "border-stone-200 bg-stone-50"
        )}
            dir="rtl"
        >
            <Header/>
            {children}
            <Footer />
        </div>
    )
}

export default Layout