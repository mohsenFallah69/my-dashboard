import { useTheme } from '@/store/useTheme';
import { useEffect } from 'react';


interface Props {
    children: React.ReactNode
}
const RootLayout = ({ children }: Props) => {
    const theme = useTheme();
    const isDarkMode = theme === 'dark'

    useEffect(() => {
        const html = document.documentElement;
        if (isDarkMode) {
            html.classList.add("dark");
        } else {
            html.classList.remove("dark");
        }
    }, [isDarkMode])

    return (
        <>
            {children}
        </>
    )
}

export default RootLayout