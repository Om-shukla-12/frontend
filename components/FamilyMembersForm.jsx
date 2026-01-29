const FamilyMembersForm = ({ data, setData }) => {
  const handleMemberChange = (index, e) => {
    const newFamilyMembers = [...data];
    newFamilyMembers[index][e.target.name] = e.target.value;
    setData(newFamilyMembers);
  };

  const addMember = () => {
    setData([
      ...data,
      {
        relation: '',
        name: '',
        age: '',
        dob: '',
        is_deceased: false,
        age_at_death: '',
        reason_of_death: '',
      },
    ]);
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-center text-[var(--primary-blue)]">Family Members</h2>
      {data.map((member, index) => (
        <div key={index} className="p-4 border rounded-lg mb-4 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50">
          <input
            type="text"
            name="relation"
            placeholder="Relation"
            value={member.relation}
            onChange={(e) => handleMemberChange(index, e)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
          />
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={member.name}
            onChange={(e) => handleMemberChange(index, e)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={member.age}
            onChange={(e) => handleMemberChange(index, e)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
          />
          <input
            type="date"
            name="dob"
            placeholder="Date of Birth"
            value={member.dob}
            onChange={(e) => handleMemberChange(index, e)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
          />
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="is_deceased"
              checked={member.is_deceased}
              onChange={(e) => {
                const newFamilyMembers = [...data];
                newFamilyMembers[index].is_deceased = e.target.checked;
                setData(newFamilyMembers);
              }}
              className="h-5 w-5 text-[var(--primary-blue)] focus:ring-[var(--primary-blue)] border-gray-300 rounded"
            />
            <span className="text-gray-700">Is Deceased</span>
          </label>
          {member.is_deceased && (
            <>
              <input
                type="number"
                name="age_at_death"
                placeholder="Age at Death"
                value={member.age_at_death}
                onChange={(e) => handleMemberChange(index, e)}
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
              />
              <input
                type="text"
                name="reason_of_death"
                placeholder="Reason of Death"
                value={member.reason_of_death}
                onChange={(e) => handleMemberChange(index, e)}
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
              />
            </>
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={addMember}
        className="w-full bg-[var(--primary-blue)] hover:bg-[var(--secondary-yellow)] hover:text-[var(--dark-gray)] text-black font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
      >
        Add Family Member
      </button>
    </div>
  );
};

export default FamilyMembersForm;
