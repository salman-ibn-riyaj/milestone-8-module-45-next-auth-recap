import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";


const DashboardPage = async() => {

    const session = await auth.api.getSession({
        headers : await headers()
    })
    console.log(session);

    const user = session?.user;

    if(!user){
        redirect('/auth/signin')
        return <div>Please sign in to get access on Dashboard.</div>
    }
    return (
        <div>
            <h2>Welcome to Dashboard!</h2>
        </div>
    );
};

export default DashboardPage;