"use client";

import { useState, useTransition } from "react";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { RegisterSchema1 } from "@/schemas";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"

import { CardWrapper } from "./card-wrapper"
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { FormError } from "../form-error";
import { FormSuccess } from "../form-success";

import { register } from "@/actions/register";
import { useSearchParams } from "next/navigation";

export const RegisterForm = () => {
        const searchParams = useSearchParams();
        const callbackUrl = searchParams.get("callbackUrl")
        const urlError = searchParams.get("error") === "OAuthAccountNotLinked" ? "Email already in use with different providers!" : "";

    const [showTwoFactor, setShowTwoFactor] = useState(false);
    const [error, setError] = useState<string | undefined>("")
    const [success, setSuccess] = useState<string | undefined>("")
    const [isPending, startTransition] = useTransition()


    const form = useForm<z.infer<typeof RegisterSchema1>>({
        resolver: zodResolver(RegisterSchema1),
        defaultValues: {
            firstname:"",
            lastname:"",
            city:"",
            country:"",
            phone:"",
            email: "",
            password: "",

        },
    });

    const onSubmit = (values: z.infer <typeof RegisterSchema1>) => {
        setSuccess("")
        setError("")
        startTransition(() => {
            register(values,callbackUrl)
            .then((data)=>{
                if(data?.error) {
                    form.reset();
                    setError(data.error);
                }
                // if(data?.success) {
                //     form.reset();
                //     setSuccess(data.success)
                // }
                if(data?.twoFactor) {

                    setShowTwoFactor(true)
                }
            }).catch(() => setError("Something went wrong"));
        })
    }

  return (
    <CardWrapper
    headerLabel="Create an account"
    backButtonLabel="Already have an account?"
    backButtonHref="/auth/login"
    showSocial
    >
        <Form  {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6"
            >
                <div className="space-y-4">
                     {showTwoFactor && (
                                       <FormField
                                       control={form.control}
                                       name="code"
                                       render={({ field }) => (
                                           <FormItem>
                                               <FormLabel>
                                                       Two Factor Code
                                               </FormLabel>
                                               <FormControl>
                                                   <Input
                                                   {...field}
                                                   disabled={isPending}
                                                   placeholder="123456"
                                                   />
                                               </FormControl>
                                               <FormMessage/>
                                           </FormItem>
                                       )}
                                       />
                                   )}
                                   {!showTwoFactor && (
                                       <>
                                                      <>
                                                       <FormField
                        control={form.control}
                        name="firstname"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                        Name
                                </FormLabel>
                                <FormControl>
                                    <Input
                                    {...field}
                                    disabled={isPending}
                                    placeholder="john.deo"
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                        />
                                  <FormField
                        control={form.control}
                        name="lastname"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                        last Name
                                </FormLabel>
                                <FormControl>
                                    <Input
                                    {...field}
                                    disabled={isPending}
                                    placeholder="john.deo"
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                        />

                        </>
                        <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                        Email
                                </FormLabel>
                                <FormControl>
                                    <Input
                                    {...field}
                                    disabled={isPending}
                                    placeholder="john.deo@example.com"
                                    type="email"
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                        />
                          <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    country
                                </FormLabel>
                                <FormControl>
                                    <Input
                                    {...field}
                                    disabled={isPending}
                                    placeholder="country"
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                        />  <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    city
                                </FormLabel>
                                <FormControl>
                                    <Input
                                    {...field}
                                    disabled={isPending}
                                    placeholder="city"
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                        />  <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    phone
                                </FormLabel>
                                <FormControl>
                                    <Input
                                    {...field}
                                    disabled={isPending}
                                    placeholder="phone"
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                        />
                          <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                        Password
                                </FormLabel>
                                <FormControl>
                                    <Input
                                    {...field}
                                    disabled={isPending}
                                    placeholder="••••••"
                                    type="password"
                                    />
                                </FormControl>
                                <FormMessage/>
                            </FormItem>
                        )}
                        />
                        </>
                        )}
                </div>
                 <FormError
                 message={error || urlError}
                />
                 <FormSuccess
                message={success}
                />
                <Button
                disabled={isPending}
                type="submit"
                className="w-full"
                >
                          {showTwoFactor ? "Confirm" : "Create an account"}
                </Button>
            </form>
        </Form>
    </CardWrapper>
  )
}
