import React from 'react';
import Header from '../components/portfolio/Header';
import HeroSection from '../components/portfolio/HeroSection';
import ProjectSection from '../components/portfolio/ProjectSection';
import ComparisonSection from '../components/portfolio/ComparisonSection';
import Footer from '../components/portfolio/Footer';
import controlLanding from '../assets/project03/control-landing.png';
import controlOrder from '../assets/project03/control-order.png';
import variantLanding from '../assets/project03/variant-landing.png';
import variantOrder from '../assets/project03/variant-order.png';
import experimentResultsImg from '../assets/project03/experiment-results.png';
import graphImg from '../assets/project01/graph.png';
import dataImg from '../assets/project01/data.png';
import productSelectionImg from '../assets/project01/product-selection.png';

export default function PortfolioPage() {
  return (
    <div className="bg-white text-black antialiased">
      <Header />

      <main className="pt-32 pb-20 px-6">
        <HeroSection />

        {/* Divider */}
        <div className="max-w-4xl mx-auto border-t border-gray-100 mb-20"></div>

        {/* Project 01 */}
        <ProjectSection
          number="01"
          title="Multi-Tier Performance Data Analyzer"
          tag="BUILT WITH LOVABLE & CURSOR"
          contextTitle="The Challenge"
          contextDescription="The company manages dozens of products across multiple platforms and ad campaigns, with years of historical performance data — all of it tracked in Excel, with every KPI living on a separate sheet. Analyzing a single product meant manually filtering through multiple tabs and piecing the numbers together by hand, and seeing the big picture — conversions, conversion sources, spend, revenue, profit, and AOV — or comparing performance across time ranges was nearly impossible."
          solutionTitle="The Solution"
          solutionDescription="I built a multi-tier analytics platform that consolidates performance data across every product, platform, and campaign the company runs — conversions, spend, revenue, profit, and AOV, all in one place. What used to be a multi-tab manual exercise is now a few clicks, giving the entire team instant visibility at both the brand and product level, with flexible time-range comparisons to spot trends the moment they emerge. I've since extended it to break out conversion sources by channel (Amazon vs. website), so the team can see how campaigns are actually driving sales across channels and make smarter budget and strategy decisions."
          slides={[
            { type: 'text' },
            { type: 'image', src: graphImg, alt: 'Portfolio Performance Fullscreen Chart', icon: 'fa-image', caption: 'Trend Reversal Detection: Visualizing portfolio-wide Revenue vs. Orders to spot efficiency gaps immediately.' },
            { type: 'image', src: dataImg, alt: 'Portfolio Summary KPI Dashboard', icon: 'fa-table', bgGray: true, caption: 'Portfolio Command Center: Aggregated view of $61M+ revenue and profit margins across 400+ products.' },
            { type: 'image', src: productSelectionImg, alt: 'Product Selection View', icon: 'fa-chart-line', caption: 'Granular SKU Management: The interface for selecting and isolating specific products from the catalog for deep-dive analysis.' },
            { type: 'image', src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695d806f98fa6c3734373117/f4cb576a9_Untitled12.jpg', alt: 'Product Analysis', icon: 'fa-layer-group', bgGray: true, caption: 'Profitability Drill-Down: Analyzing specific product margins against Ad Spend and CPA trends over time.' },
            { type: 'image', src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695d806f98fa6c3734373117/4315236d0_Untitled13.jpg', alt: 'Monthly Performance Breakdown', icon: 'fa-chart-bar', caption: 'Performance Metrics: Real-time tracking of ad spend efficiency and conversion rates across all months.' }
          ]}
        />

        {/* Project 02 */}
        <ProjectSection
          number="02"
          title="AI Funnel Page Generator"
          tag="BUILT WITH CURSOR"
          contextTitle="The Challenge"
          contextDescription="Traditional landing page creation was too slow for effective A/B testing. We needed a way to instantly generate highly relevant pages for specific search terms (High Impression / Low Conversion) to capture lost traffic."
          solutionTitle="The Solution"
          solutionDescription={'I integrated the Gemini API to build a "Funnel Page Generator" that extracts website templates from a URL, then uses AI to intelligently rewrite the master narrative, headlines, and demographics for your target keyword—enabling rapid, cohesive testing without code.'}
          slides={[
            { type: 'text' },
            { type: 'image', src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695d806f98fa6c3734373117/5a1019af2_g1.png', alt: 'Funnel Generator Overview', icon: 'fa-wand-magic-sparkles', caption: 'The Generator Hub: Custom interface for instant page launches.' },
            { type: 'image', src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695d806f98fa6c3734373117/b9d0a6202_g2.jpg', alt: 'Templates Management', icon: 'fa-sliders', bgGray: true, caption: 'Template Architecture: Managing high-performing design structures.' },
            { type: 'image', src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695d806f98fa6c3734373117/279c1950e_g3.png', alt: 'Funnel Wizard Setup', icon: 'fa-pen-nib', caption: 'Targeting Configuration: Inputting keywords to drive AI rewriting.' },
            { type: 'image', src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695d806f98fa6c3734373117/18c88b841_g4.png', alt: 'Content Generation', icon: 'fa-desktop', bgGray: true, caption: 'AI Narrative Engine: Gemini generates a \'Master Content Document\'.' },
            { type: 'image', src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695d806f98fa6c3734373117/f67546108_g5.jpg', alt: 'Automated Assembly', icon: 'fa-cogs', caption: 'Automated Assembly: Instant population of design slots with content.' }
          ]}
        />
        {/* Project 03 */}
        <ComparisonSection
          number="03"
          title="Landing Page Optimization"
          tag="BUILT WITH FIGMA MAKE"
          contextTitle="The Context"
          contextDescription="The company had been using the same landing page for at least 10 years. It continues to perform well, especially with returning customers, but its audience is aging. To keep sales sustainable, the business needs a steady stream of new customers. This experiment is scoped only to visitors who come through the funnel, not those who land directly on the final step or returning customers."
          solutionTitle="The Approach"
          solutionDescription="I owned this project end-to-end: I came up with the concept, designed the page, and built out the structure and every interactive element myself in Figma Make — testing each button and flow before launch."
          control={{
            label: 'Control (Original)',
            landingImg: controlLanding,
            orderImg: controlOrder
          }}
          variant={{
            label: 'Variant (New Page)',
            landingImg: variantLanding,
            orderImg: variantOrder
          }}
          resultsImage={experimentResultsImg}
          resultsCaption="11 days in, the Variant is showing a +63.34% lift in conversion rate over the Control (6.47% → 10.57%) — but confidence is still at 0%, so this is directional, not conclusive yet."
        />
      </main>

      <Footer />
    </div>
  );
}
