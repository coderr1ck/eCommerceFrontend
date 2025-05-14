
// footer.config.js

import { MdOutlineShoppingCart } from "react-icons/md";

const footerConfig = {
  brand: {
    title: 'Clothify',
    icon: <MdOutlineShoppingCart/>,
    tagline: '# Shopping made easy .',
  },
  sections: [
    {
      title: 'Services',
      links: [ 'Design', 'Marketing', 'Advertisement'],
    },
    {
      title: 'Company',
      links: ['About us', 'Contact us'],
    },
    {
      title: 'Legal',
      links: ['Terms of use', 'Privacy policy'],
    },
  ],
};




const Footer = () => {
  return (
      <footer className="footer sm:footer-horizontal p-10  text-base-content bg-emerald-200 md:bg-emerald-300 w-auto h-max  max-w-screen overflow-hidden">
        <aside>
          <h1 className="text-2xl font-semibold font-Poppins pb-6 md:text-3xl">
            {footerConfig?.brand?.icon}
            {footerConfig?.brand?.title}
          </h1>
          <p className="font-semibold text-xl pb-4"># Shopping made easy .</p>
        </aside>
        {footerConfig?.sections?.map((section)=>{
         return <nav>
          <h6 className="footer-title">{section?.title}</h6>
            {section?.links?.map((link)=>
            <a className="link link-hover">{link}</a>
            )}
          </nav>
        })}
      </footer> 
  );
};

export default Footer;