const Hero = () => {
  return (
    <div className="text-center py-20 bg-[var(--light-gray)]">
      <h1 className="text-5xl font-bold text-[var(--primary-blue)] animate-fade-in-down">
        Welcome to LIC
      </h1>
      <p className="text-xl mt-4 text-[var(--dark-gray)] animate-fade-in-up">
        Your one-stop solution for all your insurance needs.
      </p>
      <button className="mt-8 bg-[var(--primary-blue)] text-white font-bold py-3 px-8 rounded-full hover:bg-[var(--secondary-yellow)] hover:text-[var(--dark-gray)] transition-all duration-300 transform hover:scale-110">
        Get Started
      </button>
    </div>
  );
};

export default Hero;
