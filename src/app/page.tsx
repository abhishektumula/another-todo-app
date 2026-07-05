import { LoginSetup } from "@/components/login-setup";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-amber-50 dark:bg-black text-black dark:text-white">
      <div className="w-full bg-violet-400">
        <ThemeToggle />
      </div>
      <LoginSetup />
    </div>
  );
}
