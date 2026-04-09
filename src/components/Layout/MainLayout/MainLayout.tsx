import Navbar from "../../NavBar/Navbar";

export default function MainLayout({ children }: Props) {
  return (
    <div className="bg-[#f3efe9] text-[#3e2f2b] min-h-screen">
      <Navbar />
      <main className="pt-24">
        {children}
      </main>
    </div>
  );
}