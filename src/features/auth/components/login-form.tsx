"use client"

// Imports needed for this component go here

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { 
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { 
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

// Define the schema for form validation using Zod
const loginSchema = z.object({
    email: z.email( "Email is required"),
    password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

// Main Login component
export const LoginForm = () => {
    const router = useRouter();
    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });
    const onSubmit = async (data: LoginFormValues) => {
        // Handle form submission logic here
       await authClient.signIn.email({
        email: data.email,
        password: data.password,
        callbackURL: "/",
       },
       {
        onSuccess: () => {
            router.push("/");
        },
        onError: (ctx) => {
            toast.error(ctx.error.message);
        }
       }
    )
        // Example: await authClient.login(data);
        // router.push("/dashboard"); // Redirect after successful login

    }

    const isPending = form.formState.isSubmitting;
    
    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader className="text-center">
                
                    <CardTitle>Welcome Back</CardTitle>
                    <CardDescription>
                        Login To Continue.
                    </CardDescription>
                    <CardContent>
                     <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                            <div className="grid gap-6">
                                <div className="flex flex-col gap-4">
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                        type="button"
                                        disabled={isPending}
                                    
                                    >
                                    Continue with Github
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                        type="button"
                                        disabled={isPending}
                                    
                                    >
                                    Continue with Google
                                    </Button>
                                </div>

                                <div className="grid gap-6">
                                    <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Email</FormLabel>
                                                <FormControl>
                                                    <Input 
                                                    type="email" 
                                                    placeholder="creatifield@gmail.com"
                                                    {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                    
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="password"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Password</FormLabel>
                                                <FormControl>
                                                    <Input 
                                                    type="password" 
                                                    placeholder="********"
                                                    {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                    
                                        )}
                                    />
                                    <Button
                                        type="submit"
                                        className="w-full"
                                        disabled={isPending}
                                    >
                                        Login
                                    </Button>
                                </div>
                                <div className="text-center text-sm">
                                    Don't have an account?{" "}
                                    <Link
                                        href="/signup"
                                        className="underline underline-offset-4"
                                        >
                                        Sign Up
                                    </Link>
                                    
                                </div>
                            </div>
    
                        </form>
                        
                     </Form>
                    </CardContent>
                </CardHeader>
            </Card>
        </div>
    )
}   

