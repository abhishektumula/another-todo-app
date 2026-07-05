import { auth } from "@/auth";
import { LogOut } from "@/components/logout-setup";
import { ThemeToggle } from "@/components/theme-toggle";
export default async function Dashboard() {
  const session = await auth();

  if (!session) {
    return (
      <div className="selection:bg-blue-900 font-mono w-full min-h-screen bg-amber-50 dark:bg-black text-black dark:text-white flex items-center justify-center">
        hello welcome to Dashboard page brother! You are not logged in
      </div>
    );
  }
  return (
    <div className="font-mono w-full min-h-screen bg-amber-50 dark:bg-black flex flex-col items-center justify-start text-black dark:text-white">
      <div className="flex items-center justify-end w-full">
        <div className="flex justify-center items-center">
          <LogOut />
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
