import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignInForm from "../../components/auth/SignInForm";

export default function SignIn() {
  return (
    <>
      <PageMeta
        title="Sign In | FMS Ethiopia"
        description="Sign in to your FMS Ethiopia account to access your dashboard and manage your agricultural business"
      />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}
