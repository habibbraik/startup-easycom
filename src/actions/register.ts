"use server";
import * as z from "zod";
import bcrypt from "bcrypt"
import { db } from "@/lib/db";
import { RegisterSchema, RegisterSchema1 } from "@/schemas";
import { getUserByEmail } from "@/data/user";
import { generateTwoFactorToken, generateVerificationToken } from "@/lib/tokens";
import { sendTwoFactorTokenEmail, sendVerificationEmail } from "@/lib/mail";
import { getTwoFactorConfirmationByUserId } from "@/data/two-factor-confirmation";
import { getTwoFactorTokenByEmail } from "@/data/two-factor-token";
import { signIn } from "@/auth"
import { DEFAULT_LOGIN_REDIRECT } from "@/routes";
import { AuthError } from "next-auth";


export const register = async(values: z.infer<typeof RegisterSchema1>,callbackUrl?: string) => {

    const validateFields = RegisterSchema1.safeParse(values);

    if(!validateFields.success) {
        return { error: "Invalid fields!" }
    }
    const { email, password, lastname,firstname,city,country,phone, code } = validateFields.data;
    const hashedPassword = await bcrypt.hash(password, 10);

    let existingUser = await getUserByEmail(email)



  // If no two-factor code is provided, treat this as the first submission.
  if (!code && existingUser) {
    // User already exists and this is not a 2FA follow-up.
    return { error: "Email already in use!" };
  }

  // If the user does not exist, create it.
  if (!existingUser) {



    existingUser = await db.user.create({
      data: {
        firstname,
        lastname,
        email,
        city,
        country,
        phone,
        password: hashedPassword,
      },
    });
  }


    //     if(!existingUser.emailVerified) {
    //     const verificationToken = await generateVerificationToken(email);
    //     console.log(verificationToken,"verificationToken")
    //     await sendVerificationEmail(verificationToken.email, verificationToken.token);

    //     return { success: "Confirmation email sent!" };
    // }
    if (existingUser.isTwoFactorEnabled && existingUser.email) {
        if (code) {
            const twoFactorToken = await getTwoFactorTokenByEmail(existingUser.email);

            if (!twoFactorToken) {
                return { error: "Invalid code!" }
            }

            if (twoFactorToken.token !== code) {
                return { error: "Invalid code!" };
            }

            const hasExpired = new Date(twoFactorToken.expires) < new Date();

            if (hasExpired) {
                return { error: "Code expired" }
            }

            await db.twoFactorToken.delete({
                where: { id: twoFactorToken.id }
            });

            const existingConfirmation = await getTwoFactorConfirmationByUserId(existingUser.id);

            if (existingConfirmation) {
                await db.twoFactorConfirmation.delete({
                    where: { id: existingConfirmation.id }
                });
            }

            await db.twoFactorConfirmation.create({
                data: {
                    userId: existingUser.id,
                }
            });
        } else {
            const twoFactorToken = await generateTwoFactorToken(existingUser.email);
            console.log(twoFactorToken,'twoFactorToken')
            const twofactor = await sendTwoFactorTokenEmail(twoFactorToken.email, twoFactorToken.token);
            console.log(twofactor)
            return { twoFactor: true };
        }
    }

    // Now start the try block properly on a new line.
    try {
        await signIn("credentials", {
            email,
            password,
            redirectTo: callbackUrl || DEFAULT_LOGIN_REDIRECT,
        });
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return { error: "Invalid credentials!" }
                default:
                    return { error: "Something went wrong!" }
            }
        }
        throw error;
    }

}