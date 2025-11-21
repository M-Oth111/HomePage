
import NavBar from "../_Components/NavBar/page";
import Footer from "../_Components/Footer/Page";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div style={{backgroundColor:"#11071F"}}>
      <NavBar />
      {children}
      <Footer />
    </div>
  );
}
