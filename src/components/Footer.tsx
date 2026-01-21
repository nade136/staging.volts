import FooterDesktop from "./FooterDesktop";
import FooterMobile from "./FooterMobile";

const Footer = () => {
  return (
    <>
      <div className="block md:hidden">
        <FooterMobile />
     </div>
      <div className="hidden md:block">
        <FooterDesktop />
      </div>
    </>
  );
};

export default Footer;
