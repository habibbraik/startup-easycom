import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const domain = process.env.NEXT_PUBLIC_APP_URL

export const sendTwoFactorTokenEmail = async (email: string,token: string) => {
    const emaill = await resend.emails.send({
        from: "habibbraik78@resend.dev",
        to: email,
        subject: "2FA Code",
        html: `<p>Your 2FA code: ${token}</p>`
    })
    console.log(emaill,'email')
}

export const sendPasswordResetEmail = async(email: string,token: string) => {
    const resetLink = `${domain}/auth/new-password?token=${token}`

    await resend.emails.send({
        from: "habibbraik78@resend.dev",
        to: email,
        subject: "Reset your password",
        html:`<p>Click <a href="${resetLink}">to reset email.</a></p>`
    })
}


export const sendVerificationEmail = async (email: string, token: string) => {
    const confirmLink = `${domain}/auth/new-verification?token=${token}`;

    const response= await resend.emails.send({
        from :"habibbraik78@resend.dev",
        to:email,
        subject: "Confirm your email",
        html:`<p>Click <a href="${confirmLink}">to confirm email.</a></p>`
    });

    console.log(response)

};


export const sendInviteEmail = async (email: string, token: string) => {
  // الرابط الخاص بالدعوة
  const inviteLink = `${domain}/home/invite/${token}`;

  try {
    const response = await resend.emails.send({
      from: "habibbraik78@resend.dev", // تأكد من صحة البريد وإعداده في Resend
      to: email,
      subject: "You're Invited to Join Our Team",
      html: `<p>Click <a href="${inviteLink}">here</a> to accept your invitation and join our team.</p>`,
    });
    console.log("Invite email response:", response);
  } catch (error) {
    console.error("Error sending invite email:", error);
    throw error;
  }
};
