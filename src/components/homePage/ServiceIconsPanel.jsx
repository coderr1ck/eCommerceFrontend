import { RiTruckLine } from "react-icons/ri";
import { LuUserRoundCheck } from "react-icons/lu";
import { LuShieldCheck } from "react-icons/lu";

const ICON_CONFIG = [
  {
    icon: <RiTruckLine  size={80} className="text-blue-600" />,
    title: 'FAST AND FREE DELIVERY',
    description: 'Free delivery for all orders',
  },
  {
    icon: <LuUserRoundCheck  size={80} className="text-blue-600" />,
    title: '24/7 CUSTOMER SUPPORT',
    description: 'Friendly 24/7 customer support',
  },
  {
    icon: <LuShieldCheck  size={80} className="text-blue-600" />,
    title: 'MONEY BACK GUARANTEE',
    description: 'We return money within 30 days',
  },
];

const ServiceIconsPanel = () => {
  return (
    <section className="h-auto w-screen max-w-screen-xl flex flex-col md:flex-row md:h-48 items-center gap-10 md:justify-evenly scale-[0.90]">
      {ICON_CONFIG.map((item, index) => (
        <IconCard key={index} {...item} />
      ))}
    </section>
  );
};

const IconCard = ({ icon, title, description }) => {
  return (
    <div className="h-48 w-72 flex flex-col items-center justify-evenly">
      {icon}
      <h2 className="text-xl font-semibold font-[Jost]">{title}</h2>
      <p className="text-sm text-gray-500 font-[Jost]">{description}</p>
    </div>
  );
};

export default ServiceIconsPanel;
