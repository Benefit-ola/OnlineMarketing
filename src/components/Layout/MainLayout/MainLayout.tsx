import Navbar from "../../NavBar/Navbar";

type Props = {
  children: React.ReactNode;
};

export default function MainLayout({ children }: Props) {
  return (
    <div className="bg-[#e6d8cc] text-[#3e2f2b]">
      <Navbar/>
      {children}
    </div>
  );
}