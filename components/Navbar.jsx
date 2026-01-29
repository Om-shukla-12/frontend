import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-[var(--primary-blue)] shadow-lg p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white hover:text-[var(--secondary-yellow)] transition-colors duration-300">
          LIC Form
        </Link>
        <Link href="/records" className="text-white hover:text-[var(--secondary-yellow)] transition-colors duration-300 font-semibold">
          All Records
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
