import { Button } from "../ui/button"
import { useTheme } from '@/store/useTheme';


interface Props {
    setTableName: React.Dispatch<React.SetStateAction<'users' | 'posts' | ''>>
    classNames?: string
}

const Sidebar = ({ setTableName,  classNames='' }: Props) => {
    const theme = useTheme();
    const dark = theme == 'dark'

    const handleClickPosts = () => {
        setTableName('posts');
    };

    const handleClickUsers = () => {
        setTableName('users');
    };

    return (
        <div id="hs-sidebar-basic-usage"
            className={
            `hs-overlay [--auto-close:lg] 
            lg:block lg:bottom-0 
            p-4
            inset-s-0 bottom-0 z-60
            min-h-full
            bg-sidebar border-e border-sidebar-line 
            ${classNames}
            ${dark ? "border-stone-700 bg-stone-800" : "border-stone-300 bg-stone-100"}`
            }
            role="dialog" aria-label="Sidebar"
        >
            <nav className="h-full overflow-y-auto pt-10 pl-8 w-full">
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