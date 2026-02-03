import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LoginForm } from "@/features/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="absolute top-0 right-0">
        <ThemeToggle size="lg" showLabel = {false} />
      </div>
      <LoginForm />
    </main>
  );
}
