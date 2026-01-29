'use client';

import { useEffect, useState } from 'react';

export default function RecordsPage() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const response = await fetch('https://lic-backend-2026.onrender.com/api/forms/all-records');
        if (response.ok) {
          const data = await response.json();
          setRecords(data);
        } else {
          setError('Failed to fetch records');
        }
      } catch (error) {
        setError('An error occurred while fetching records');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecords();
  }, []);

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">All Records</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        {isLoading && (
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}
        {error && <p className="text-red-500 text-center text-lg">{error}</p>}
        {!isLoading && !error && (
          <>
            {records.length === 0 ? (
              <p className="text-center text-gray-500">No records found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="py-3 px-6 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer Name</th>
                      <th className="py-3 px-6 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Policy Number</th>
                      <th className="py-3 px-6 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mobile Number</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {records.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50 transition">
                        <td className="py-4 px-6 border-b whitespace-nowrap">{record.customer.customer_name}</td>
                        <td className="py-4 px-6 border-b whitespace-nowrap">{record.policy.insurance_number}</td>
                        <td className="py-4 px-6 border-b whitespace-nowrap">{record.customer.mobile_number}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

