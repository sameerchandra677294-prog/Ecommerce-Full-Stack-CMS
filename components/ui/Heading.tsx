
interface HeadingProps{
    title : string,
    description : string
}

export default function Heading({title,description}: HeadingProps){
    return(
        <div>
            <h2 className="text-3xl font-bold tracking-tight">
                {title}
                <p className="text-sm text-muted-foreground">
                    {description}
                </p>
            </h2>
        </div>
    )
}