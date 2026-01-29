const NomineeDetailsForm = ({ data, setData }) => {
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-center text-[var(--primary-blue)]">Nominee Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="text"
          name="nominee_name"
          placeholder="Nominee Name"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="relation"
          placeholder="Relation"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="pan_number"
          placeholder="PAN Number"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
      </div>
    </div>
  );
};

export default NomineeDetailsForm;
