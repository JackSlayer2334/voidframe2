"use client";
import React, { useState } from "react";
import UnifiedPageLayout from "@/components/UnifiedPageLayout";

// Mock sample data matching backend output
const mockResult = {
  report: "This is a comprehensive AI-generated evaluation of your DPR. The project is technically feasible, financially sound, and aligns with policy guidelines. However, some risks and compliance issues are noted.",
  issues: [
    { snippet: "Slope stability concern on page 4", severity: "high", note: "Mitigation required for landslide risk." },
    { snippet: "BoQ item missing quantity on page 7", severity: "medium", note: "Clarify quantity for accurate costing." },
    { snippet: "O&M plan not detailed", severity: "low", note: "Add more details for operations & maintenance." },
  ],
  highlighted_pdf: "/annotated/sample-annotated.pdf",
  gis_analysis: "Project site is in a medium-risk flood zone. Terrain is moderately steep. Nearby infrastructure is adequate.",
  risk_summary: {
    cost: { mean: 5000000, p10: 4500000, p50: 5000000, p90: 6000000, overrun_pct_mean: 12 },
    duration: { mean_days: 400, p10_days: 350, p50_days: 400, p90_days: 480, overrun_pct_mean: 15 }
  },
  compliance_matrix: {
    guideline_1: "Met", guideline_2: "Partially Met", guideline_3: "Not Observed", guideline_4: "Met"
  },
  boq_summary: {
    items_count: 45,
    total_estimated_cost: 5000000,
    cost_concentration_index: 0.18,
    avg_item_cost: 111111,
    missing_qty_count: 2,
    outlier_items: ["High outlier: Cement - ₹15/kg"]
  }
};

const severityColor = {
  high: "bg-red-100 text-red-700 border-red-300",
  medium: "bg-orange-100 text-orange-700 border-orange-300",
  low: "bg-blue-100 text-blue-700 border-blue-300"
};

export default function DPRResultPage() {
  const [openSection, setOpenSection] = useState(0);
  const sections = [
    {
      title: "1. Executive Summary",
      content: (
        <div className="bg-gray-50 rounded p-4 text-sm text-gray-700">{mockResult.report}</div>
      ),
    },
    {
      title: "2. Project Need and Strategic Importance",
      content: (
        <div className="bg-gray-50 rounded p-4 text-sm text-gray-700">The project aligns with regional development needs, as it aims to improve watershed management and reduce the risk of landslides and floods. However, the objectives module lacks specific, measurable, and achievable targets, which may hinder the project's overall impact. The project's strategic importance is moderate, considering the high landslide risk percent and flood risk index in the area.</div>
      ),
    },
    {
      title: "3. Technical and Terrain Assessment",
      content: (
        <div className="bg-gray-50 rounded p-4 text-sm text-gray-700">Technical assessment details and terrain analysis go here. (Sample content)</div>
      ),
    },
    {
      title: "4. Financial Assessment",
      content: (
        <div className="bg-gray-50 rounded p-4 text-sm text-gray-700">Financial assessment, cost breakdown, and adequacy of funding. (Sample content)</div>
      ),
    },
    {
      title: "5. Implementation Timeline",
      content: (
        <div className="bg-gray-50 rounded p-4 text-sm text-gray-700">Implementation schedule, milestones, and expected completion dates. (Sample content)</div>
      ),
    },
    {
      title: "6. Risk and Uncertainty",
      content: (
        <div className="bg-gray-50 rounded p-4 text-sm text-gray-700">Risk analysis, uncertainty factors, and mitigation strategies. (Sample content)</div>
      ),
    },
    {
      title: "7. Policy Compliance",
      content: (
        <div className="bg-gray-50 rounded p-4 text-sm text-gray-700">Compliance with relevant policies, guidelines, and institutional requirements. (Sample content)</div>
      ),
    },
    {
      title: "8. Final Recommendation for Ministry",
      content: (
        <div className="bg-gray-50 rounded p-4 text-sm text-gray-700">Summary recommendation for ministry decision-makers. (Sample content)</div>
      ),
    },
    {
      title: "9. Final Composite Score",
      content: (
        <div className="bg-gray-50 rounded p-4 text-sm text-gray-700">
          Using the final section scores, the composite score is calculated as follows:<br />
          - Technical weight: 30% * 4/10 = 1.2<br />
          - Financial weight: 25% * 8/10 = 2.0<br />
          - Risk weight: 25% * 7/10 = 1.75<br />
          - Compliance weight: 20% * 7.5/10 = 1.5<br />
          - Composite score: (1.2 + 2.0 + 1.75 + 1.5) / 4 = 6.45 / 4 = 64.5 / 100 = 64.5 (Derived from section scores)<br />
          Overall composite score: 64.5/100 – suitable for consideration with safeguards.
        </div>
      ),
    },
  ];
  return (
    <UnifiedPageLayout>
      <div className="max-w-5xl mx-auto py-10 px-2 md:px-6">
        {/* Upload Section */}
        <div className="bg-white border border-blue-200 rounded-xl shadow-sm p-6 mb-10">
          <h2 className="text-lg font-semibold mb-2">Upload DPR for AI Analysis</h2>
          <div className="border-2 border-dashed border-blue-400 rounded-lg flex flex-col items-center justify-center py-8 mb-4">
            <span className="text-blue-600 font-medium text-lg">2--Gunkher-Cherra-DPR.pdf</span>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition">Upload & Analyze</button>
        </div>
        {/* Results Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="md:col-span-1 bg-white border rounded-xl shadow-sm flex flex-col items-center justify-center p-6">
            <div className="text-4xl font-bold text-blue-700 mb-2">65</div>
            <div className="text-gray-700 font-semibold mb-1">/100</div>
            <div className="text-sm text-gray-500 mb-2">Grade: C</div>
            <div className="text-xs text-gray-500">AI Confidence: <span className="text-green-600 font-semibold">86%</span></div>
          </div>
          <div className="md:col-span-1 bg-white border rounded-xl shadow-sm p-4">
            <div className="font-semibold text-gray-700">Technical Robustness</div>
            <div className="text-2xl font-bold text-blue-700">4 <span className="text-base font-normal text-gray-500">/ 10</span></div>
            <div className="text-xs text-red-500 font-semibold">Weak</div>
          </div>
          <div className="md:col-span-1 bg-white border rounded-xl shadow-sm p-4">
            <div className="font-semibold text-gray-700">Financial Prudence</div>
            <div className="text-2xl font-bold text-blue-700">8 <span className="text-base font-normal text-gray-500">/ 10</span></div>
            <div className="text-xs text-green-600 font-semibold">Adequate</div>
          </div>
          <div className="md:col-span-1 bg-white border rounded-xl shadow-sm p-4">
            <div className="font-semibold text-gray-700">Risk & Uncertainty</div>
            <div className="text-2xl font-bold text-blue-700">7 <span className="text-base font-normal text-gray-500">/ 10</span></div>
            <div className="text-xs text-yellow-600 font-semibold">Medium</div>
          </div>
        </div>
        {/* Executive Summary & Risk Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white border rounded-xl shadow-sm p-6">
            <div className="font-semibold text-gray-700 mb-2">Risk Overview</div>
            <ul className="text-sm space-y-1">
              <li><span className="text-red-600 font-bold">High:</span> This project is in hilly areas</li>
              <li><span className="text-red-600 font-bold">High:</span> Over exploited ground water status</li>
              <li><span className="text-yellow-600 font-bold">Medium:</span> Name of the PIA : SUPERINTENDENT OF AGRICULTURE, GANDACHERRA</li>
              <li><span className="text-blue-600 font-bold">Low:</span> Micro Watershed : GUNKHER CHERRA</li>
              <li><span className="text-blue-600 font-bold">Low:</span> District : DHALAI</li>
            </ul>
          </div>
          <div className="bg-white border rounded-xl shadow-sm p-6">
            <div className="font-semibold text-gray-700 mb-2">AI-Generated Executive Summary</div>
            <div className="text-sm text-gray-700">{mockResult.report}</div>
          </div>
        </div>
        {/* Google Map Card for Project Location */}
        <div className="bg-white border rounded-xl shadow-sm p-6 mb-8">
          <div className="font-semibold text-gray-700 mb-2">Project Location Map</div>
          <div className="w-full h-96 md:h-[32rem] rounded-lg overflow-hidden border">
            <iframe
              title="Project Location Map"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '24rem' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Gunkher+Cherra+Dhalai+Tripura+India&output=embed"
            ></iframe>
          </div>
        </div>
        {/* Critical Concerns & Steps to Improve */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-red-50 border border-red-200 rounded-xl shadow-sm p-6">
            <div className="font-semibold text-red-700 mb-2">Critical Concerns Identified</div>
            <ul className="text-sm text-red-800 list-disc pl-5">
              <li>GIS: Hilly areas may pose construction risks such as landslides and steep slopes</li>
              <li>GIS: Over-exploited groundwater can lead to environmental and construction risks</li>
              <li>ENVIRONMENTAL: Highly degraded land can pose environmental and construction risks, requiring special consideration</li>
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl shadow-sm p-6">
            <div className="font-semibold text-green-700 mb-2">Steps to Improve DPR Quality</div>
            <ul className="text-sm text-green-800 list-disc pl-5">
              <li>Strengthen environmental and social safeguards in high-risk stretches and sensitive locations.</li>
              <li>Provide clearer justification and cross-referenced BoQ backup for major cost drivers.</li>
              <li>Incorporate explicit monsoon / working-season planning in the implementation schedule.</li>
              <li>Add a simple risk mitigation and monitoring matrix for key vulnerabilities flagged by the engine.</li>
            </ul>
          </div>
        </div>
        {/* Annotated PDF */}
        <div className="bg-white border rounded-xl shadow-sm p-6 mb-8">
          <div className="font-semibold text-green-700 mb-2">Annotated PDF (AI Highlighted)</div>
          <a href={mockResult.highlighted_pdf} target="_blank" rel="noopener" className="block w-full bg-green-100 hover:bg-green-200 text-green-900 font-semibold py-2 px-4 rounded-lg text-center transition">View Annotated PDF</a>
        </div>
        {/* Accordion for DPR Sections */}
        <div className="mb-8">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-white border rounded-xl shadow-sm mb-4">
              <button
                className="w-full flex justify-between items-center p-4 font-semibold text-gray-700 focus:outline-none focus:ring"
                onClick={() => setOpenSection(openSection === idx ? -1 : idx)}
                aria-expanded={openSection === idx}
              >
                <span>{section.title}</span>
                <span className={`ml-2 transition-transform ${openSection === idx ? 'rotate-90' : ''}`}>▶</span>
              </button>
              {openSection === idx && (
                <div className="border-t px-4 pb-4 pt-2 animate-fade-in">
                  {section.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </UnifiedPageLayout>
  );
}
