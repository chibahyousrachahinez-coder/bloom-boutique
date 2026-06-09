import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { ProfileForm } from "./profile-form";

export const metadata = { title: "Profile" };

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/profile");

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-bold">My Profile</h1>
      <p className="mt-2 text-muted-foreground">{session.user.email}</p>
      <ProfileForm userId={session.user.id} name={session.user.name ?? ""} />
    </div>
  );
}
