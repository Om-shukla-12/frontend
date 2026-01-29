const CustomerDetailsForm = ({ data, setData }) => {
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="animate-fade-in ">
      <h2 className="text-2xl font-bold mb-6 text-center text-[var(--primary-blue)]">Customer Details</h2>
      <div className="grid grid-cols-1 bg-white p-6 rounded-lg shadow-md bg-yellow-50 md:grid-cols-2 gap-6">
        <input
          type="text"
          name="customer_name"
          placeholder="Customer Name"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="father_name"
          placeholder="Father's Name"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="mother_name"
          placeholder="Mother's Name"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="spouse_name"
          placeholder="Spouse's Name"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="village"
          placeholder="Village"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          maxLength="6"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="mobile_number"
          placeholder="Mobile Number"
          maxLength="10"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
        <input
          type="text"
          name="aadhaar_number"
          placeholder="Aadhaar Number"
          maxLength="12"
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-blue)] focus:border-transparent transition"
        />
      </div>
    </div>
  );
};

export default CustomerDetailsForm;
