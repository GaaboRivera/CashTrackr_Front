import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CahsTrackr - Olvidé mi password",
  description:
    "Recupera tu contraseña y accede a tus finanzas de manera segura.",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="font-black text-6xl text-purple-950">
        ¿Olvidaste tu contraseña?
      </h1>
      <p className="text-3xl font-bold">
        aquí puedes <span className="text-amber-500">reestablecerla</span>
      </p>
      <ForgotPasswordForm />
    </>
  );
}
