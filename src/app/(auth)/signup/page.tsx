import AuthLayout from "@/features/auth/components/AuthLayout";
import SignupForm from "@/features/auth/components/SignupForm";

export default function SignupPage() {
  return (
    <AuthLayout
      title={
        <>
          Create Your <span className="text-primary">Account</span>
        </>
      }
      description={
        <>
          Start your learning journey today and
          <br className="hidden sm:block" />
          reach your goals with StudyGate.
        </>
      }
      footerPrompt="Already have an account?"
      footerLink="Log in"
      footerHref="/login"
    >
      <SignupForm />
    </AuthLayout>
  );
}
