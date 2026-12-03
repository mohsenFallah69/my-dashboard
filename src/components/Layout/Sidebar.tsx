import { Button } from "../ui/button"


interface Props {
    setTableName: React.Dispatch<React.SetStateAction<'users' | 'posts' | ''>>
}

const Sidebar = ({ setTableName}: Props) => {

    const handleClickPosts = () => {
        setTableName('posts');
    };

    const handleClickUsers = () => {
        setTableName('users');
    };

    return (
        <div id="hs-sidebar-basic-usage"
            className=
            "hs-overlay [--auto-close:lg] lg:block lg:bottom-0 p-4 inset-s-0 bottom-0 z-60 min-h-full bg-sidebar border-e border-sidebar-line"
            role="dialog" aria-label="Sidebar"
        >
            <nav className="h-full overflow-y-auto w-full flex justify-center">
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