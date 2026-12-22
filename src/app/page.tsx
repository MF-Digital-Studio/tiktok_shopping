import { redirect } from "next/navigation";

// Asıl site /tasarim-5 altında; ana adres oraya yönlendirir.
export default function Home() {
  redirect("/tasarim-5");
}
