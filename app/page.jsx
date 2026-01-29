'use client';

import { useState } from 'react';
import CustomerDetailsForm from '@/components/CustomerDetailsForm';
import NomineeDetailsForm from '@/components/NomineeDetailsForm';
import JobBusinessDetailsForm from '@/components/JobBusinessDetailsForm';
import MedicalDetailsForm from '@/components/MedicalDetailsForm';
import FamilyMembersForm from '@/components/FamilyMembersForm';
import PolicyDetailsForm from '@/components/PolicyDetailsForm';
import ExistingFamilyPoliciesForm from '@/components/ExistingFamilyPoliciesForm';
import Hero from '@/components/Hero';

const steps = [
  'Customer Details',
  'Nominee Details',
  'Job / Business Details',
  'Medical Details',
  'Family Members',
  'Policy Details',
  'Existing Family Policies',
];

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const [formData, setFormData] = useState({
    customer: {},
    nominee: {},
    job_business: {},
    medical: {},
    family_members: [],
    policy: {},
    existing_family_policies: [],
  });

  const StepComponent = [
    <CustomerDetailsForm
      data={formData.customer}
      setData={(data) => setFormData({ ...formData, customer: data })}
    />,
    <NomineeDetailsForm
      data={formData.nominee}
      setData={(data) => setFormData({ ...formData, nominee: data })}
    />,
    <JobBusinessDetailsForm
      data={formData.job_business}
      setData={(data) => setFormData({ ...formData, job_business: data })}
    />,
    <MedicalDetailsForm
      data={formData.medical}
      setData={(data) => setFormData({ ...formData, medical: data })}
    />,
    <FamilyMembersForm
      data={formData.family_members}
      setData={(data) =>
        setFormData({ ...formData, family_members: data })
      }
    />,
    <PolicyDetailsForm
      data={formData.policy}
      setData={(data) => setFormData({ ...formData, policy: data })}
    />,
    <ExistingFamilyPoliciesForm
      data={formData.existing_family_policies}
      setData={(data) =>
        setFormData({ ...formData, existing_family_policies: data })
      }
    />,
  ][currentStep];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await fetch(
        'https://lic-backend-2026.onrender.com/api/forms/register-customer',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setSubmissionStatus('success');
        setCurrentStep(0);
        setFormData({
          customer: {},
          nominee: {},
          job_business: {},
          medical: {},
          family_members: [],
          policy: {},
          existing_family_policies: [],
        });
      } else {
        setSubmissionStatus('error');
      }
    } catch (error) {
      setSubmissionStatus('error');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100">
      <Hero />

      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-700">
          LIC Customer Registration
        </h1>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-300 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-500"
              style={{
                width: `${((currentStep + 1) / steps.length) * 100}%`,
              }}
            />
          </div>
          <p className="text-center mt-3 font-semibold text-gray-700">
            {steps[currentStep]}
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg space-y-8"
        >
          {StepComponent}

          {/* Buttons */}
          <div className="flex justify-between pt-6">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={prevStep}
                className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-6 rounded-full transition transform hover:scale-105"
              >
                Previous
              </button>
            )}

            {currentStep < steps.length - 1 && (
              <button
                type="button"
                onClick={nextStep}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full transition transform hover:scale-105"
              >
                Next
              </button>
            )}

            {currentStep === steps.length - 1 && (
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-full transition transform hover:scale-105 disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            )}
          </div>

          {/* Status Messages */}
          {submissionStatus === 'success' && (
            <p className="text-green-600 text-center font-semibold">
              ✅ Form submitted successfully!
            </p>
          )}

          {submissionStatus === 'error' && (
            <p className="text-red-600 text-center font-semibold">
              ❌ Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
