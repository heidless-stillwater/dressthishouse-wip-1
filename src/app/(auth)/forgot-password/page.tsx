import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Forgot Password?</CardTitle>
        <CardDescription>Enter your email and we&apos;ll send you a link to reset your password.</CardDescription>
      </CardHeader>
      <CardContent>
        <ForgotPasswordForm />
      </CardContent>
      <CardFooter className="flex justify-center text-sm">
        <Link href="/signin" className="flex items-center font-semibold text-primary hover:underline">
          <ChevronLeft className="w-4 h-4 mr-1"/>
          Back to Sign In
        </Link>
      </CardFooter>
    </Card>
  );
}
