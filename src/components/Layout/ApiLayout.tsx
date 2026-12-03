import { Spinner } from "@/components/ui/spinner"

interface Props {
    children: React.ReactNode
    isLoading: boolean
    error: Error | null;
}
const ApiLayout = ({ children, isLoading, error }: Props) => {

    if (isLoading) return <Spinner className="m-auto" />

    if (error) return 'An error has occurred: ' + error.message

    return (
        <div>
            {children}
        </div>
    )
}

export default ApiLayout