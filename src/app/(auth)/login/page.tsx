import AuthLayout from "@/features/auth/components/AuthLayout";
import LoginForm from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout
      title={
        <>
          Welcome <span className="text-primary">Back!</span>
        </>
      }
      description="Your learning journey continues here. Sign in and pick up where you left off."
      footerPrompt="Don’t have an account?"
      footerLink="Sign Up"
      footerHref="/signup"
    >
      <LoginForm />
    </AuthLayout>
  );
}
