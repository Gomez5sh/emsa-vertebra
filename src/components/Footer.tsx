const year = new Date().getFullYear();

const Footer = () => (
  <footer className="border-t border-slate-200 bg-white/70 px-6 py-3 text-center text-xs text-slate-500">
    {`Vertebra Soluciones © ${year} · EMSA SMART ECO · v2.0.0`}
  </footer>
);

export default Footer;
