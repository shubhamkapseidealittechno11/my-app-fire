import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import { useContext } from "react";
import { authContext } from "../contexts/userContext.jsx";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useNavigate } from "react-router-dom";
import googleLogin from "../firebase/googleLogin";

const formSchema = z.object({
  email: z.string().email("Invalid email address."),
  username: z.string().min(4, "Username must be at least 2 characters."),
  password: z.string().min(6, "Password must be at least 8 characters."),
})

export default function Signup() {

  const { login } = useContext(authContext);
  const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  })

  function onSubmit(data) {
    toast("You submitted the following values:")
    const url = "http://localhost:5000/api/users/register";
    const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    };
    try {
      fetch(url, requestOptions)
        .then(response => response.json())
        .then(data => {
          console.log('Success:', data);
          toast.success("Registration successful!");
          navigate('/');
        })
        .catch((error) => {
          console.error('Error:', error);
          toast.error("Registration failed!");
        });
    } catch (error) {
      console.error('Error:', error);
      toast.error("Registration failed!");
    }
  }

  // Handle Google Signup
  const handleGoogleSignup = async () => {
    try {
      toast.loading("Signing up with Google...");
      const result = await googleLogin();

      if (result.success) {
        // Send the Google user data to your backend
        const url = "http://localhost:5000/api/users/google-auth";
        const requestOptions = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: result.user.email,
            username: result.user.displayName,
            uid: result.user.uid,
            photoURL: result.user.photoURL,
            idToken: result.user.idToken
          })
        };

        const response = await fetch(url, requestOptions);
        const data = await response.json();

        if (response.ok) {
          toast.dismiss();
          toast.success("Google signup successful!");
          login(data);
          navigate('/home');
        } else {
          toast.dismiss();
          toast.error(data.message || "Google authentication failed!");
        }
      } else {
        toast.dismiss();
        toast.error(result.error || "Google signup failed!");
      }
    } catch (error) {
      toast.dismiss();
      console.error('Google Signup Error:', error);
      toast.error("Failed to sign up with Google!");
    }
  };

  return (<div className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
        <CardDescription>
          Create a new account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>

            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="login-username">Username</FieldLabel>
                  <Input
                    {...field}
                    id="login-username"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="Username"
                    autoComplete="username"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="login-email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="login-email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="login-password">Password</FieldLabel>
                  <Input
                    {...field}
                    id="login-password"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>

        {/* Google Sign Up Button */}
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleGoogleSignup}
        >
          <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
            <path d="M1 1h22v22H1z" fill="none" />
          </svg>
          Sign up with Google
        </Button>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal " className="flex justify-end gap-8">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="login-form">
            Sign Up
          </Button>
        </Field>
      </CardFooter>
    </Card>
  </div>
  )
}
