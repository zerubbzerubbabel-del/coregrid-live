'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { IT_DOMAINS } from '@/data/itSolutions';
import type {
  CompanySize,
  ConsultationFormErrors,
  ConsultationFormValues,
  ITDomain,
} from '@/lib/types';

const INITIAL_VALUES: ConsultationFormValues = {
  fullName: '',
  workEmail: '',
  companyName: '',
  companySize: 'Mid-Market',
  primaryDomain: 'Cloud & FinOps',
  projectTimeline: 'Quarter (1–3 months)',
  objectives: '',
};

function validateForm(values: ConsultationFormValues): ConsultationFormErrors {
  const errors: ConsultationFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.workEmail.trim())) {
    errors.workEmail = 'Please enter a valid corporate email address.';
  }
  if (values.companyName.trim().length < 2) {
    errors.companyName = 'Please provide your organization name.';
  }
  if (values.objectives.trim().length < 20) {
    errors.objectives =
      'Please summarize your architectural challenge or goal (at least 20 characters).';
  }

  return errors;
}

export function ConsultationForm() {
  const [values, setValues] = useState<ConsultationFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ConsultationFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ConsultationFormValues | null>(null);

  const updateField = <K extends keyof ConsultationFormValues>(
    key: K,
    value: ConsultationFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRecord(values);
  };

  if (submittedRecord) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-500" />
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Executive Briefing Request Confirmed
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Thank you, <strong>{submittedRecord.fullName}</strong>. Your architecture advisory
              request for <strong>{submittedRecord.companyName}</strong> has been logged for{' '}
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {submittedRecord.primaryDomain}
              </span>
              .
            </p>
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0B0F19] dark:text-slate-300">
              <p>
                <strong>Contact:</strong> {submittedRecord.workEmail}
              </p>
              <p className="mt-1">
                <strong>Tier &amp; Horizon:</strong> {submittedRecord.companySize} •{' '}
                {submittedRecord.projectTimeline}
              </p>
              <p className="mt-1">
                <strong>Scope Summary:</strong> {submittedRecord.objectives}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmittedRecord(null);
                setValues(INITIAL_VALUES);
              }}
              className="mt-5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="consult-name"
            className="block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
          >
            Full Name *
          </label>
          <input
            id="consult-name"
            type="text"
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Alex Rivera"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-rose-500">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-email"
            className="block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
          >
            Work Email *
          </label>
          <input
            id="consult-email"
            type="email"
            value={values.workEmail}
            onChange={(e) => updateField('workEmail', e.target.value)}
            placeholder="alex.rivera@enterprise.io"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
          />
          {errors.workEmail && (
            <p className="mt-1 text-xs font-medium text-rose-500">{errors.workEmail}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="consult-company"
            className="block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
          >
            Organization *
          </label>
          <input
            id="consult-company"
            type="text"
            value={values.companyName}
            onChange={(e) => updateField('companyName', e.target.value)}
            placeholder="Meridian Financial Corp"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
          />
          {errors.companyName && (
            <p className="mt-1 text-xs font-medium text-rose-500">{errors.companyName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-size"
            className="block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
          >
            Company Tier
          </label>
          <select
            id="consult-size"
            value={values.companySize}
            onChange={(e) => updateField('companySize', e.target.value as CompanySize)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
          >
            <option value="Startup">Startup (&lt;100 eng)</option>
            <option value="Mid-Market">Mid-Market (100–500 eng)</option>
            <option value="Enterprise">Enterprise (500+ eng)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="consult-timeline"
            className="block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
          >
            Target Horizon
          </label>
          <select
            id="consult-timeline"
            value={values.projectTimeline}
            onChange={(e) =>
              updateField(
                'projectTimeline',
                e.target.value as ConsultationFormValues['projectTimeline'],
              )
            }
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
          >
            <option value="Immediate (0–30 days)">Immediate (0–30 days)</option>
            <option value="Quarter (1–3 months)">Quarter (1–3 months)</option>
            <option value="Strategic (3–6 months)">Strategic (3–6 months)</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="consult-domain"
          className="block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
        >
          Primary Transformation Domain
        </label>
        <select
          id="consult-domain"
          value={values.primaryDomain}
          onChange={(e) => updateField('primaryDomain', e.target.value as ITDomain)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
        >
          {IT_DOMAINS.map((domain) => (
            <option key={domain.name} value={domain.name}>
              {domain.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="consult-objectives"
          className="block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
        >
          Key Challenges &amp; Desired Outcomes *
        </label>
        <textarea
          id="consult-objectives"
          rows={4}
          value={values.objectives}
          onChange={(e) => updateField('objectives', e.target.value)}
          placeholder="Describe your current infrastructure bottlenecks, compliance requirements, or ROI targets..."
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
        />
        {errors.objectives && (
          <p className="mt-1 text-xs font-medium text-rose-500">{errors.objectives}</p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500"
      >
        <Send className="h-4 w-4" />
        <span>Request Architecture Briefing</span>
      </button>
    </form>
  );
}
