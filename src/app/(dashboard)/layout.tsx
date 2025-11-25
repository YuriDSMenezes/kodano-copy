import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { auth } from "@clerk/nextjs/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // O middleware já protege esta rota, mas verificamos aqui também para garantir
  const { userId } = await auth();

  if (!userId) {
    // Redirecionamento será feito pelo middleware, mas garantimos que não renderizamos nada
    return null;
  }

  return (
    <div>
      <Header />
      <div className="flex">
      <Sidebar />
      <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
