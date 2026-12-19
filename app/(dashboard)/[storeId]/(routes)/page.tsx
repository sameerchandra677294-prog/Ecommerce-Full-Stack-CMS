import prismadb from "@/lib/prismadb"

interface DashboardPageProps{
    params : Promise<{storeId : string}>
}
export default async function DahboardPage({params} : DashboardPageProps){

    const {storeId} = await params;

    const store = await prismadb.store.findFirst({
        where:{
            id : storeId
        }
    });

    
    return(
        <div>
            Active store {store?.name}
        </div>
    )
}