'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertOctagon,
  ArrowRight,
  BarChart3,
  Clock,
  DollarSign,
  TrendingUp,
} from 'lucide-react';
import { formatCompactCurrency, formatCurrency } from '@/lib/formatters';

type CalculatorTab = 'inaction' | 'downtime';

interface SlaTierOption {
  id: string;
  label: string;
  penaltyPerIncident: number;
}

const SLA_TIERS: SlaTierOption[] = [
  { id: 'none', label: 'Internal / Non-Contractual ($0/incident)', penaltyPerIncident: 0 },
  { id: 'standard', label: 'Standard B2B SLA ($15,000/incident)', penaltyPerIncident: 15_000 },
  { id: 'enterprise', label: 'Enterprise Tier-1 SLA ($50,000/incident)', penaltyPerIncident: 50_000 },
  { id: 'regulated', label: 'Financial / Regulated SLA ($150,000/incident)', penaltyPerIncident: 150_000 },
];

export function CalculatorClient() {
  const [activeTab, setActiveTab] = useState<CalculatorTab>('inaction');

  // Tab 1: Cost of Inaction & Bottleneck ROI state
  const [headcount, setHeadcount] = useState(120);
  const [hourlyRate, setHourlyRate] = useState(115);
  const [weeklyHoursLost, setWeeklyHoursLost] = useState(7);
  const [efficiencyGainPct, setEfficiencyGainPct] = useState(45);
  const [programInvestment, setProgramInvestment] = useState(180_000);

  // Tab 2: Incident Downtime Impact Estimator state
  const [hourlyRevenue, setHourlyRevenue] = useState(45_000);
  const [slaTierId, setSlaTierId] = useState<string>('enterprise');
  const [incidentsPerYear, setIncidentsPerYear] = useState(8);
  const [mttrHours, setMttrHours] = useState(3.5);
  const [downtimeReductionPct, setDowntimeReductionPct] = useState(60);
  const [resilienceInvestment, setResilienceInvestment] = useState(150_000);

  const inactionMetrics = useMemo(() => {
    const workingWeeksPerYear = 50;
    const currentAnnualLoss =
      headcount * hourlyRate * weeklyHoursLost * workingWeeksPerYear;
    const annualSavings = currentAnnualLoss * (efficiencyGainPct / 100);
    const remainingAnnualLoss = currentAnnualLoss - annualSavings;
    const netYearOneBenefit = annualSavings - programInvestment;
    const paybackMonths =
      annualSavings > 0 ? Math.max(0.5, (programInvestment / annualSavings) * 12) : 0;
    const threeYearRoiMultiple =
      programInvestment > 0 ? (annualSavings * 3 - programInvestment) / programInvestment : 0;

    return {
      currentAnnualLoss,
      annualSavings,
      remainingAnnualLoss,
      netYearOneBenefit,
      paybackMonths,
      threeYearRoiMultiple,
    };
  }, [efficiencyGainPct, headcount, hourlyRate, programInvestment, weeklyHoursLost]);

  const downtimeMetrics = useMemo(() => {
    const tier = SLA_TIERS.find((t) => t.id === slaTierId) ?? SLA_TIERS[2];
    const perIncidentRevenueLoss = hourlyRevenue * mttrHours;
    const perIncidentLaborCost = 18 * 140 * mttrHours; // Incident war-room team avg burn
    const perIncidentTotal =
      perIncidentRevenueLoss + tier.penaltyPerIncident + perIncidentLaborCost;

    const currentAnnualDowntimeLoss = perIncidentTotal * incidentsPerYear;
    const annualRiskAvoided = currentAnnualDowntimeLoss * (downtimeReductionPct / 100);
    const postSolutionExposure = currentAnnualDowntimeLoss - annualRiskAvoided;
    const paybackMonths =
      annualRiskAvoided > 0
        ? Math.max(0.5, (resilienceInvestment / annualRiskAvoided) * 12)
        : 0;

    return {
      perIncidentTotal,
      currentAnnualDowntimeLoss,
      annualRiskAvoided,
      postSolutionExposure,
      paybackMonths,
      tierLabel: tier.label,
    };
  }, [
    downtimeReductionPct,
    hourlyRevenue,
    incidentsPerYear,
    mttrHours,
    resilienceInvestment,
    slaTierId,
  ]);

  const inactionMax = Math.max(inactionMetrics.currentAnnualLoss, 1);
  const downtimeMax = Math.max(downtimeMetrics.currentAnnualDowntimeLoss, 1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <span className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
          Financial Modeling Suite
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          IT ROI &amp; Downtime Cost Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Model the compounding cost of engineering bottlenecks, technical debt drag, and Sev-1
          outages to justify architecture investments with CFO-ready payback horizons.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="mt-8 inline-flex rounded-2xl border border-slate-200 bg-slate-100 p-1.5 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => setActiveTab('inaction')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            activeTab === 'inaction'
              ? 'bg-white text-indigo-600 shadow-sm dark:bg-indigo-600 dark:text-white'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>Cost of Inaction &amp; Bottleneck ROI</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('downtime')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            activeTab === 'downtime'
              ? 'bg-white text-indigo-600 shadow-sm dark:bg-indigo-600 dark:text-white'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <AlertOctagon className="h-4 w-4" />
          <span>Incident Downtime Impact Estimator</span>
        </button>
      </div>

      {activeTab === 'inaction' ? (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sliders */}
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/60">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Engineering Bottleneck Parameters
            </h2>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="headcount-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Engineering Headcount
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {headcount} engineers
                </span>
              </div>
              <input
                id="headcount-slider"
                type="range"
                min={10}
                max={1500}
                step={10}
                value={headcount}
                onChange={(e) => setHeadcount(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="rate-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Fully-Loaded Hourly Cost
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {formatCurrency(hourlyRate)} / hr
                </span>
              </div>
              <input
                id="rate-slider"
                type="range"
                min={55}
                max={220}
                step={5}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="hours-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Weekly Hours Lost to Tech Debt / Manual Ops
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {weeklyHoursLost} hrs / wk
                </span>
              </div>
              <input
                id="hours-slider"
                type="range"
                min={1}
                max={20}
                step={0.5}
                value={weeklyHoursLost}
                onChange={(e) => setWeeklyHoursLost(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="gain-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Expected Efficiency Gain (Golden Paths / FinOps)
                </label>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {efficiencyGainPct}% reclaimed
                </span>
              </div>
              <input
                id="gain-slider"
                type="range"
                min={15}
                max={75}
                step={5}
                value={efficiencyGainPct}
                onChange={(e) => setEfficiencyGainPct(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="invest-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Estimated Transformation Investment
                </label>
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  {formatCurrency(programInvestment)}
                </span>
              </div>
              <input
                id="invest-slider"
                type="range"
                min={40_000}
                max={1_000_000}
                step={10_000}
                value={programInvestment}
                onChange={(e) => setProgramInvestment(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>
          </div>

          {/* Results & Visual Bars */}
          <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/60">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Projected Annual Financial Impact
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
                  <span className="text-xs font-medium text-rose-700 dark:text-rose-300">
                    Current Annual Loss (Inaction)
                  </span>
                  <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                    {formatCompactCurrency(inactionMetrics.currentAnnualLoss)}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Post-Solution Annual Savings
                  </span>
                  <p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {formatCompactCurrency(inactionMetrics.annualSavings)}
                  </p>
                </div>
              </div>

              {/* Visual Bar Comparison */}
              <div className="mt-7 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>Current Annual Loss</span>
                    <span className="font-mono">
                      {formatCurrency(inactionMetrics.currentAnnualLoss)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-5 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-lg bg-rose-500 transition-all duration-300"
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>Post-Solution Remaining Drag</span>
                    <span className="font-mono">
                      {formatCurrency(inactionMetrics.remainingAnnualLoss)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-5 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-lg bg-amber-500 transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          (inactionMetrics.remainingAnnualLoss / inactionMax) * 100,
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>Reclaimed Engineering Capacity / yr</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(inactionMetrics.annualSavings)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-5 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-lg bg-emerald-500 transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          (inactionMetrics.annualSavings / inactionMax) * 100,
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payback & 3-Yr ROI */}
            <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div>
                <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-indigo-500" />
                  Payback Period
                </span>
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {inactionMetrics.paybackMonths.toFixed(1)} mo
                </p>
              </div>
              <div>
                <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
                  Net Year-1 Gain
                </span>
                <p className="mt-1 font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  {formatCompactCurrency(inactionMetrics.netYearOneBenefit)}
                </p>
              </div>
              <div>
                <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <BarChart3 className="h-3.5 w-3.5 text-indigo-500" />
                  3-Year ROI
                </span>
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {inactionMetrics.threeYearRoiMultiple.toFixed(1)}x
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Tab 2 Inputs */}
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/60">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Outage &amp; SLA Exposure Inputs
            </h2>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="rev-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Hourly Revenue at Risk
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {formatCurrency(hourlyRevenue)} / hr
                </span>
              </div>
              <input
                id="rev-slider"
                type="range"
                min={2_000}
                max={300_000}
                step={2_000}
                value={hourlyRevenue}
                onChange={(e) => setHourlyRevenue(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>

            <div>
              <label
                htmlFor="sla-tier"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Customer SLA Penalty Tier
              </label>
              <select
                id="sla-tier"
                value={slaTierId}
                onChange={(e) => setSlaTierId(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100"
              >
                {SLA_TIERS.map((tier) => (
                  <option key={tier.id} value={tier.id}>
                    {tier.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="freq-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Major Sev-1 / Sev-2 Incidents per Year
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {incidentsPerYear} incidents / yr
                </span>
              </div>
              <input
                id="freq-slider"
                type="range"
                min={1}
                max={36}
                step={1}
                value={incidentsPerYear}
                onChange={(e) => setIncidentsPerYear(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="mttr-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Average Mean Time to Recovery (MTTR)
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {mttrHours.toFixed(1)} hours
                </span>
              </div>
              <input
                id="mttr-slider"
                type="range"
                min={0.5}
                max={12}
                step={0.5}
                value={mttrHours}
                onChange={(e) => setMttrHours(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="reduction-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Expected Canary / OTel Risk Reduction
                </label>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  -{downtimeReductionPct}% exposure
                </span>
              </div>
              <input
                id="reduction-slider"
                type="range"
                min={20}
                max={85}
                step={5}
                value={downtimeReductionPct}
                onChange={(e) => setDowntimeReductionPct(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="res-invest-slider" className="font-medium text-slate-700 dark:text-slate-300">
                  Resilience &amp; Observability Program Budget
                </label>
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  {formatCurrency(resilienceInvestment)}
                </span>
              </div>
              <input
                id="res-invest-slider"
                type="range"
                min={50_000}
                max={800_000}
                step={10_000}
                value={resilienceInvestment}
                onChange={(e) => setResilienceInvestment(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>
          </div>

          {/* Tab 2 Outputs */}
          <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/60">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Annual Downtime Risk &amp; Avoidance
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
                  <span className="text-xs font-medium text-rose-700 dark:text-rose-300">
                    Current Annual Outage Loss
                  </span>
                  <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                    {formatCompactCurrency(downtimeMetrics.currentAnnualDowntimeLoss)}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Annual Downtime Cost Avoided
                  </span>
                  <p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {formatCompactCurrency(downtimeMetrics.annualRiskAvoided)}
                  </p>
                </div>
              </div>

              {/* Visual Bar Comparison */}
              <div className="mt-7 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>Current Annual Outage Exposure</span>
                    <span className="font-mono">
                      {formatCurrency(downtimeMetrics.currentAnnualDowntimeLoss)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-5 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-lg bg-rose-500 transition-all duration-300"
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>Post-Solution Residual Risk</span>
                    <span className="font-mono">
                      {formatCurrency(downtimeMetrics.postSolutionExposure)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-5 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-lg bg-amber-500 transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          (downtimeMetrics.postSolutionExposure / downtimeMax) * 100,
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>Avoided Revenue &amp; SLA Loss / yr</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(downtimeMetrics.annualRiskAvoided)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-5 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-lg bg-emerald-500 transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          (downtimeMetrics.annualRiskAvoided / downtimeMax) * 100,
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Single Sev-1 Incident Cost (incl. War-Room)
                </span>
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {formatCurrency(downtimeMetrics.perIncidentTotal)}
                </p>
              </div>
              <div>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Estimated Payback Period
                </span>
                <p className="mt-1 font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  {downtimeMetrics.paybackMonths.toFixed(1)} months
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Strip */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-100/70 p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/40">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Ready to pair these financial numbers with an architecture roadmap?
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Select solutions in the directory and export your Executive Action Plan PDF brief.
          </p>
        </div>
        <Link
          href="/solutions"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          <span>Browse Solutions</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
