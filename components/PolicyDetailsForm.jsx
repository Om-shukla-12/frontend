const PolicyDetailsForm = ({ data, setData }) => {
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-center text-[var(--primary-blue)]">Policy Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="number"
          name="insurance_rate"
          placeholder="Insurance Rate"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="insurance_number"
          placeholder="Insurance Number"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="number"
          name="premium_year"
          placeholder="Premium Year"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="date"
          name="maturity_date"
          placeholder="Maturity Date"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="installment_type"
          placeholder="Installment Type"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="number"
          name="installment_price"
          placeholder="Installment Price"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="birth_place"
          placeholder="Birth Place"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
      </div>
    </div>
  );
};

export default PolicyDetailsForm;
