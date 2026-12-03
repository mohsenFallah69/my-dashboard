import { Button } from "../ui/button"
import { useNavigate } from "react-router";


const Sidebar = () => {
    const navigate = useNavigate();

    return (
        <div id="hs-sidebar-basic-usage"
            className=
            "hs-overlay [--auto-close:lg] lg:block lg:bottom-0 p-4 inset-s-0 bottom-0 z-60 min-h-full bg-sidebar border-e border-sidebar-line"
            role="dialog" aria-label="Sidebar"
        >
            <nav className="h-full overflow-y-auto w-full flex justify-center">
                <ul className="space-y-1">
                    <li>
                        <Button onClick={() => navigate("/users")}>لیست کاربران</Button>
                    </li>
                    <li>
                        <Button onClick={() => navigate("/posts")}>لیست پست ها</Button>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default Sidebar