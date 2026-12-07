import createUser from "@/lib/user/create-user";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Page() {
    const clerkUser = await currentUser();

    if (!clerkUser) {
        redirect("/login");
    }

    const email = clerkUser.emailAddresses[0]?.emailAddress;

    const user = await createUser({
        name: clerkUser.fullName,
        email,
        clerk_id : clerkUser.id
    });

    redirect("/dashboard");
}