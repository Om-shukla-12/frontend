const MedicalDetailsForm = ({ data, setData }) => {
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-center text-[var(--primary-blue)]">Medical Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="number"
          name="height"
          placeholder="Height (cm)"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="number"
          name="weight"
          placeholder="Weight (kg)"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
      </div>
    </div>
  );
};

export default MedicalDetailsForm;
