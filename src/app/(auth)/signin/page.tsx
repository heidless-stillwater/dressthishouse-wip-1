import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { SignInForm } from "@/components/auth/signin-form";
import Link from "next/link";

export default function SignInPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Welcome Back</CardTitle>
        <CardDescription>Sign in to continue to dressThisHouse</CardDescription>
      </CardHeader>
      <CardContent>
        <SignInForm />
      </CardContent>
      <CardFooter className="flex justify-center text-sm">
        <p>Don&apos;t have an account? <Link href="/signup" className="font-semibold text-primary hover:underline">Sign Up</Link></p>
      </CardFooter>
    </Card>
  );
}
