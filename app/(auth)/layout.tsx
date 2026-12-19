export default function AuthLayout({children}: {children : React.ReactNode}){
    return(
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-purple-100 via-white to-indigo-100 p-4">
            <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-purple-300/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />
            <div className="relative z-10">
                {children}
            </div>
        </div>
    )
}