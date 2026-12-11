import { Suspense } from "react";
import createUser from "@/lib/user/create-user";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default function Page() {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-dvh items-center justify-center bg-[#001215] text-sm text-mist-200/70">
                    <div className="flex items-center gap-3" role="status">
                        <span
                            aria-hidden="true"
                            className="h-4 w-4 animate-spin rounded-full border-2 border-teal-300/30 border-t-teal-300"
                        />
                        Setting up your account...
                    </div>
                </main>
            }
        >
            <CreateUserAndRedirect />
        </Suspense>
    );
}

async function CreateUserAndRedirect() {
    const clerkUser = await currentUser();

    if (!clerkUser) {
        redirect("/login");
    }

    const email = clerkUser.emailAddresses[0]?.emailAddress;

    await createUser({
        name: clerkUser.fullName,
        email,
        clerkId : clerkUser.id
    });

    redirect("/dashboard");
    return null;
}