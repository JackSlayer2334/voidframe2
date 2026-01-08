"use client";
import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import UnifiedPageLayout from "@/components/UnifiedPageLayout";

const dprSections = [
  "Project Details",
  "Objectives",
  "Scope of Work",
  "Financials",
  "Timeline",
  "Expected Outcomes",
  "Attachments"
];

const initialForm = {
  projectTitle: "",
  department: "",
  objectives: "",
  scope: "",
  financials: "",
  timeline: "",
  outcomes: "",
  attachments: [] as File[],
};

export default function DPRMakerPage() {
  const { language } = useLanguage();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setForm({ ...form, attachments: Array.from(e.target.files) });
    }
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, dprSections.length - 1));
  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  const [draftSaved, setDraftSaved] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const handleSaveDraft = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    // Here you would save to backend/localStorage
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2000);
  };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    setShowReview(true);
  };

  return (
    <UnifiedPageLayout>
      <div className="w-full max-w-2xl mx-auto py-8 px-2 sm:px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">DPR Maker</h1>
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {dprSections.map((section, idx) => (
            <div
              key={section}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-200 ${
                idx === step ? "bg-blue-600 text-white border-blue-600" : "bg-gray-100 text-gray-600 border-gray-300"
              }`}
            >
              {section}
            </div>
          ))}
        </div>
        {draftSaved && (
          <div className="mb-4 text-green-700 bg-green-100 border border-green-300 rounded px-4 py-2 text-center text-sm">Draft saved!</div>
        )}
        {showReview ? (
          <div className="bg-white border rounded-lg p-4 sm:p-6 shadow-lg">
            <h2 className="text-lg sm:text-xl font-bold mb-4">Review Your DPR</h2>
            <ul className="mb-4 space-y-2 text-sm sm:text-base">
              <li><b>Project Title:</b> {form.projectTitle}</li>
              <li><b>Department:</b> {form.department}</li>
              <li><b>Objectives:</b> {form.objectives}</li>
              <li><b>Scope of Work:</b> {form.scope}</li>
              <li><b>Financials:</b> {form.financials}</li>
              <li><b>Timeline:</b> {form.timeline}</li>
              <li><b>Expected Outcomes:</b> {form.outcomes}</li>
              <li><b>Attachments:</b> {form.attachments.length} file(s)</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-end">
              <button onClick={() => setShowReview(false)} className="px-4 py-2 rounded bg-gray-200 text-gray-700 w-full sm:w-auto">Edit</button>
              <button className="px-4 py-2 rounded bg-green-600 text-white w-full sm:w-auto">Submit DPR</button>
            </div>
          </div>
        ) : (
        <form className="space-y-6" onSubmit={handleReview}>
        {step === 0 && (
          <>
            <div>
              <label className="block font-medium mb-1">Project Title</label>
              <input
                type="text"
                name="projectTitle"
                value={form.projectTitle}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Department</label>
              <input
                type="text"
                name="department"
                value={form.department}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
                required
              />
            </div>
          </>
        )}
        {step === 1 && (
          <div>
            <label className="block font-medium mb-1">Objectives</label>
            <textarea
              name="objectives"
              value={form.objectives}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              rows={4}
              required
            />
          </div>
        )}
        {step === 2 && (
          <div>
            <label className="block font-medium mb-1">Scope of Work</label>
            <textarea
              name="scope"
              value={form.scope}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              rows={4}
              required
            />
          </div>
        )}
        {step === 3 && (
          <div>
            <label className="block font-medium mb-1">Financials</label>
            <textarea
              name="financials"
              value={form.financials}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              rows={4}
              required
            />
          </div>
        )}
        {step === 4 && (
          <div>
            <label className="block font-medium mb-1">Timeline</label>
            <textarea
              name="timeline"
              value={form.timeline}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              rows={4}
              required
            />
          </div>
        )}
        {step === 5 && (
          <div>
            <label className="block font-medium mb-1">Expected Outcomes</label>
            <textarea
              name="outcomes"
              value={form.outcomes}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              rows={4}
              required
            />
          </div>
        )}
        {step === 6 && (
          <div>
            <label className="block font-medium mb-1">Attachments</label>
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
        )}
        <div className="flex flex-col sm:flex-row justify-between mt-8 gap-2">
          <button
            type="button"
            onClick={prevStep}
            disabled={step === 0}
            className="px-4 py-2 rounded bg-gray-200 text-gray-700 disabled:opacity-50 w-full sm:w-auto"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="px-4 py-2 rounded bg-yellow-500 text-white w-full sm:w-auto"
          >
            Save Draft
          </button>
          {step < dprSections.length - 1 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-4 py-2 rounded bg-blue-600 text-white w-full sm:w-auto"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="px-4 py-2 rounded bg-green-600 text-white w-full sm:w-auto"
            >
              Review DPR
            </button>
          )}
        </div>
        </form>
        )}
      </div>
    </UnifiedPageLayout>
  );
}
