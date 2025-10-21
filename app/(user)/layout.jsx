import Navigation from "@/components/Navigation";

const RootLayout = ({children}) => {
    return (
        <>
            <Navigation />
            {children}
        </>
    )
}

export default RootLayout