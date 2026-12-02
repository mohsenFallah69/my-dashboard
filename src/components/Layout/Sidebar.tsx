import { Button } from "../ui/button"
import { useTheme } from '@/store/useTheme';


interface Props {
    setShowPosts: React.Dispatch<React.SetStateAction<boolean>>
    setShowUsers: React.Dispatch<React.SetStateAction<boolean>>
}

const Sidebar = ({ setShowPosts, setShowUsers }: Props) => {
    const theme = useTheme();
    const dark = theme == 'dark'

    const handleClickPosts = () => {
        setShowPosts(true);
    };

    const handleClickUsers = () => {
        setShowUsers(true);
    };

    return (
        <div id="hs-sidebar-basic-usage"
            className={`hs-overlay [--auto-close:lg] 
            lg:block lg:bottom-0 w-64
            fixed top-[65px] inset-s-0 bottom-0 z-60
            bg-sidebar border-e border-sidebar-line ${dark ? "border-stone-700 bg-stone-800" : "border-stone-300 bg-stone-100"}`}
            role="dialog" aria-label="Sidebar"
        >
            <nav className="h-full overflow-y-auto pt-10 pl-8">
                <ul className="space-y-1">
                    <li>
                        <Button onClick={handleClickUsers}>لیست کاربران</Button>
                    </li>
                    <li>
                        <Button onClick={handleClickPosts}>لیست پست ها</Button>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default Sidebar