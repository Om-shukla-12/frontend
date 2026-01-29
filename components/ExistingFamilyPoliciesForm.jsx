const ExistingFamilyPoliciesForm = ({ data, setData }) => {
  const handlePolicyChange = (index, e) => {
    const newPolicies = [...data];
    newPolicies[index][e.target.name] = e.target.value;
    setData(newPolicies);
  };

  const addPolicy = () => {
    setData([
      ...data,
      {
        name: '',
        relation: '',
        policy_number: '',
        policy_date: '',
        policy_amount: '',
      },
    ]);
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-center text-[var(--primary-blue)]">Existing Family Policies</h2>
      {data.map((policy, index) => (
        <div key={index} className="p-4 border rounded-lg mb-4 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={policy.name}
            onChange={(e) => handlePolicyChange(index, e)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
          />
          <input
            type="text"
            name="relation"
            placeholder="Relation"
            value={policy.relation}
            onChange={(e) => handlePolicyChange(index, e)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
          />
          <input
            type="text"
            name="policy_number"
            placeholder="Policy Number"
            value={policy.policy_number}
            onChange={(e) => handlePolicyChange(index, e)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
          />
          <input
            type="date"
            name="policy_date"
            placeholder="Policy Date"
            value={policy.policy_date}
            onChange={(e) => handlePolicyChange(index, e)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
          />
          <input
            type="number"
            name="policy_amount"
            placeholder="Policy Amount"
            value={policy.policy_amount}
            onChange={(e) => handlePolicyChange(index, e)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
          />
        </div>
      ))}
      <button
        type="button"
        onClick={addPolicy}
        className="w-full bg-[var(--primary-blue)] hover:bg-[var(--secondary-yellow)] hover:text-[var(--dark-gray)] text-black font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
      >
        Add Existing Policy
      </button>
    </div>
  );
};

export default ExistingFamilyPoliciesForm;
