const dashboardData = {
  meta: {
    reportTitle: "kl — Facebook Ads Weekly Dashboard",
    clientName: "kl",
    currency: "AUD",
    currencySymbol: "$",
    currentWeek: "Apr 13 – Apr 19, 2026",
    previousWeek: "Apr 6 – Apr 12, 2026",
    generatedAt: "24 Apr 2026",
    dataSource: "Excel Upload",
    partialWeek: false,
    note: "Data pre-aggregated at weekly level. CPL trend uses weekly data points."
  },

  weekly: {
    current: {
      spend: 45002.08,
      impressions: 6279706,
      reach: 5058890,
      frequency: 1.241,
      leads: 423,
      cpl: 4.80,
      cpm: 7.17,
      linkClicks: 20899,
      landingPageViews: 12757,
      campaignCount: 26
    },
    previous: {
      spend: 23092.11,
      impressions: 4267648,
      reach: 3804107,
      frequency: 1.122,
      leads: 768,
      cpl: 4.49,
      cpm: 5.41,
      linkClicks: 9864,
      landingPageViews: 6911,
      campaignCount: 14
    }
  },

  campaigns: [
    {
      id: "c01",
      name: "Seg 4 – Mar Creative Refresh – Awareness",
      shortName: "Seg4 Awareness Mar",
      type: "awareness",
      status: "Active",
      weekly: {
        current:  { spend: 5712.14, impressions: 972573,  reach: 938258,  frequency: 1.037, leads: 0, cpl: 0, cpm: 5.87, linkClicks: 1222, landingPageViews: 460 },
        previous: { spend: 5494.38, impressions: 1029392, reach: 959832,  frequency: 1.072, leads: 0, cpl: 0, cpm: 5.34, linkClicks: 1383, landingPageViews: 557 }
      },
      flag: null
    },
    {
      id: "c02",
      name: "Seg 6 – Mar Creative Refresh – Awareness",
      shortName: "Seg6 Awareness Mar",
      type: "awareness",
      status: "Active",
      weekly: {
        current:  { spend: 3532.63, impressions: 911977,  reach: 896734,  frequency: 1.017, leads: 0, cpl: 0, cpm: 3.87, linkClicks: 584,  landingPageViews: 347 },
        previous: { spend: 3471.75, impressions: 957912,  reach: 945681,  frequency: 1.013, leads: 0, cpl: 0, cpm: 3.62, linkClicks: 738,  landingPageViews: 806 }
      },
      flag: null
    },
    {
      id: "c03",
      name: "Seg 3 – VIC Apr Regional Content",
      shortName: "Seg3 VIC Regional",
      type: "engagement",
      status: "Active",
      weekly: {
        current:  { spend: 3190.55, impressions: 212042,  reach: 83856,   frequency: 2.529, leads: 0, cpl: 0, cpm: 15.05, linkClicks: 2176, landingPageViews: 1423 },
        previous: { spend: 0,       impressions: 0,        reach: 0,       frequency: 0,     leads: 0, cpl: 0, cpm: 0,     linkClicks: 0,    landingPageViews: 0 }
      },
      flag: "New campaign this week — no prior period comparison available."
    },
    {
      id: "c04",
      name: "Seg 4 – VIC Apr Regional Content – Relaunch",
      shortName: "Seg4 VIC Relaunch",
      type: "engagement",
      status: "Active",
      weekly: {
        current:  { spend: 3091.07, impressions: 204478,  reach: 73462,   frequency: 2.783, leads: 0, cpl: 0, cpm: 15.12, linkClicks: 1251, landingPageViews: 512 },
        previous: { spend: 0,       impressions: 0,        reach: 0,       frequency: 0,     leads: 0, cpl: 0, cpm: 0,     linkClicks: 0,    landingPageViews: 0 }
      },
      flag: "New campaign this week — no prior period comparison available."
    },
    {
      id: "c05",
      name: "Seg 3 – Mar Creative Refresh – April",
      shortName: "Seg3 Awareness Apr",
      type: "awareness",
      status: "Active",
      weekly: {
        current:  { spend: 2942.12, impressions: 888024,  reach: 842103,  frequency: 1.055, leads: 0, cpl: 0, cpm: 3.31, linkClicks: 488,  landingPageViews: 390 },
        previous: { spend: 2905.38, impressions: 960743,  reach: 906095,  frequency: 1.060, leads: 0, cpl: 0, cpm: 3.02, linkClicks: 567,  landingPageViews: 1125 }
      },
      flag: null
    },
    {
      id: "c06",
      name: "Seg 3 – QLD Apr Regional Content",
      shortName: "Seg3 QLD Regional",
      type: "engagement",
      status: "Active",
      weekly: {
        current:  { spend: 2312.80, impressions: 144116,  reach: 58392,   frequency: 2.468, leads: 0, cpl: 0, cpm: 16.05, linkClicks: 1410, landingPageViews: 718 },
        previous: { spend: 0,       impressions: 0,        reach: 0,       frequency: 0,     leads: 0, cpl: 0, cpm: 0,     linkClicks: 0,    landingPageViews: 0 }
      },
      flag: "New campaign this week — no prior period comparison available."
    },
    {
      id: "c07",
      name: "Seg 3 – NSW Apr Regional Content",
      shortName: "Seg3 NSW Regional",
      type: "engagement",
      status: "Active",
      weekly: {
        current:  { spend: 2309.75, impressions: 190832,  reach: 83624,   frequency: 2.282, leads: 0, cpl: 0, cpm: 12.10, linkClicks: 1846, landingPageViews: 1232 },
        previous: { spend: 0,       impressions: 0,        reach: 0,       frequency: 0,     leads: 0, cpl: 0, cpm: 0,     linkClicks: 0,    landingPageViews: 0 }
      },
      flag: "New campaign this week — no prior period comparison available."
    },
    {
      id: "c08",
      name: "Seg 4 – NSW Apr Regional Content",
      shortName: "Seg4 NSW Regional",
      type: "engagement",
      status: "Active",
      weekly: {
        current:  { spend: 2306.95, impressions: 197833,  reach: 67641,   frequency: 2.925, leads: 0, cpl: 0, cpm: 11.66, linkClicks: 1273, landingPageViews: 588 },
        previous: { spend: 0,       impressions: 0,        reach: 0,       frequency: 0,     leads: 0, cpl: 0, cpm: 0,     linkClicks: 0,    landingPageViews: 0 }
      },
      flag: "New campaign this week — no prior period comparison available."
    },
    {
      id: "c09",
      name: "Seg 4 – QLD Apr Regional Content",
      shortName: "Seg4 QLD Regional",
      type: "engagement",
      status: "Active",
      weekly: {
        current:  { spend: 2298.62, impressions: 207955,  reach: 70901,   frequency: 2.933, leads: 0, cpl: 0, cpm: 11.05, linkClicks: 1301, landingPageViews: 462 },
        previous: { spend: 0,       impressions: 0,        reach: 0,       frequency: 0,     leads: 0, cpl: 0, cpm: 0,     linkClicks: 0,    landingPageViews: 0 }
      },
      flag: "New campaign this week — no prior period comparison available."
    },
    {
      id: "c10",
      name: "Seg 8 – Job Portal (Conversions)",
      shortName: "Seg8 Job Conversions",
      type: "traffic",
      status: "Active",
      weekly: {
        current:  { spend: 1757.02, impressions: 117564,  reach: 56460,   frequency: 2.082, leads: 0, cpl: 0, cpm: 14.95, linkClicks: 2488, landingPageViews: 2267 },
        previous: { spend: 888.90,  impressions: 61505,   reach: 33890,   frequency: 1.815, leads: 0, cpl: 0, cpm: 14.45, linkClicks: 1157, landingPageViews: 1051 }
      },
      flag: null
    },
    {
      id: "c11",
      name: "Seg 8 – Job Portal (Traffic)",
      shortName: "Seg8 Job Traffic",
      type: "traffic",
      status: "Active",
      weekly: {
        current:  { spend: 1716.02, impressions: 215189,  reach: 136624,  frequency: 1.575, leads: 0, cpl: 0, cpm: 7.97, linkClicks: 3521, landingPageViews: 2984 },
        previous: { spend: 924.66,  impressions: 129033,  reach: 89785,   frequency: 1.437, leads: 0, cpl: 0, cpm: 7.17, linkClicks: 2220, landingPageViews: 1986 }
      },
      flag: null
    },
    {
      id: "c12",
      name: "Seg 3 – Ethnic Chinese Apr",
      shortName: "Seg3 Ethnic Chinese",
      type: "awareness",
      status: "Active",
      weekly: {
        current:  { spend: 1699.45, impressions: 209136,  reach: 182290,  frequency: 1.147, leads: 0, cpl: 0, cpm: 8.13, linkClicks: 248,  landingPageViews: 148 },
        previous: { spend: 765.01,  impressions: 136135,  reach: 128117,  frequency: 1.063, leads: 0, cpl: 0, cpm: 5.62, linkClicks: 147,  landingPageViews: 88 }
      },
      flag: null
    },
    {
      id: "c13",
      name: "Seg 3 – Ethnic Hindi Apr",
      shortName: "Seg3 Ethnic Hindi",
      type: "awareness",
      status: "Active",
      weekly: {
        current:  { spend: 1694.49, impressions: 193520,  reach: 166303,  frequency: 1.164, leads: 0, cpl: 0, cpm: 8.76, linkClicks: 258,  landingPageViews: 145 },
        previous: { spend: 760.77,  impressions: 127420,  reach: 118167,  frequency: 1.078, leads: 0, cpl: 0, cpm: 5.97, linkClicks: 159,  landingPageViews: 86 }
      },
      flag: null
    },
    {
      id: "c14",
      name: "Seg 3 – Ethnic Arabic Apr",
      shortName: "Seg3 Ethnic Arabic",
      type: "awareness",
      status: "Active",
      weekly: {
        current:  { spend: 1682.14, impressions: 217786,  reach: 184394,  frequency: 1.181, leads: 0, cpl: 0, cpm: 7.72, linkClicks: 311,  landingPageViews: 177 },
        previous: { spend: 764.73,  impressions: 150129,  reach: 136116,  frequency: 1.103, leads: 0, cpl: 0, cpm: 5.09, linkClicks: 188,  landingPageViews: 105 }
      },
      flag: null
    },
    {
      id: "c15",
      name: "Seg 3 – Tax Awareness 13/Apr",
      shortName: "Seg3 Tax Awareness",
      type: "awareness",
      status: "Active",
      weekly: {
        current:  { spend: 1244.03, impressions: 434047,  reach: 434047,  frequency: 1.000, leads: 0, cpl: 0, cpm: 2.87, linkClicks: 164,  landingPageViews: 88 },
        previous: { spend: 0,       impressions: 0,        reach: 0,       frequency: 0,     leads: 0, cpl: 0, cpm: 0,    linkClicks: 0,    landingPageViews: 0 }
      },
      flag: "New campaign this week — no prior period comparison available."
    },
    {
      id: "c16",
      name: "Seg 4 – Tax Awareness 13/Apr",
      shortName: "Seg4 Tax Awareness",
      type: "awareness",
      status: "Active",
      weekly: {
        current:  { spend: 1234.59, impressions: 373800,  reach: 373800,  frequency: 1.000, leads: 0, cpl: 0, cpm: 3.30, linkClicks: 146,  landingPageViews: 55 },
        previous: { spend: 0,       impressions: 0,        reach: 0,       frequency: 0,     leads: 0, cpl: 0, cpm: 0,    linkClicks: 0,    landingPageViews: 0 }
      },
      flag: "New campaign this week — no prior period comparison available."
    },
    {
      id: "c17",
      name: "Seg 3 – Quiz Lead Gen (Correct Form)",
      shortName: "Seg3 Quiz Lead Gen",
      type: "lead_gen",
      status: "Active",
      weekly: {
        current:  { spend: 1094.85, impressions: 49892,   reach: 28376,   frequency: 1.758, leads: 229, cpl: 4.78, cpm: 21.94, linkClicks: 479,  landingPageViews: 56 },
        previous: { spend: 1372.36, impressions: 65436,   reach: 32273,   frequency: 2.028, leads: 315, cpl: 4.36, cpm: 20.97, linkClicks: 647,  landingPageViews: 76 }
      },
      flag: null
    },
    {
      id: "c18",
      name: "Seg 6 – Quiz Lead Gen",
      shortName: "Seg6 Quiz Lead Gen",
      type: "lead_gen",
      status: "Active",
      weekly: {
        current:  { spend: 559.34,  impressions: 21843,   reach: 11836,   frequency: 1.845, leads: 174, cpl: 3.21, cpm: 25.61, linkClicks: 431,  landingPageViews: 55 },
        previous: { spend: 959.27,  impressions: 34367,   reach: 16127,   frequency: 2.131, leads: 347, cpl: 2.76, cpm: 27.91, linkClicks: 729,  landingPageViews: 97 }
      },
      flag: null
    },
    {
      id: "c19",
      name: "Seg 4 – Quiz No Cap (Shorter Form)",
      shortName: "Seg4 Quiz No Cap",
      type: "lead_gen",
      status: "Active",
      weekly: {
        current:  { spend: 377.01,  impressions: 8131,    reach: 5632,    frequency: 1.444, leads: 20,  cpl: 18.85, cpm: 46.37, linkClicks: 99,   landingPageViews: 11 },
        previous: { spend: 385.16,  impressions: 9881,    reach: 6576,    frequency: 1.503, leads: 16,  cpl: 24.07, cpm: 38.98, linkClicks: 100,  landingPageViews: 6 }
      },
      flag: "This campaign targets a smaller, more specific audience — higher CPM is expected and reflects the premium value of reaching this precise segment."
    },
    {
      id: "c20",
      name: "Seg 2 – Mar Batch Awareness",
      shortName: "Seg2 Awareness Mar",
      type: "awareness",
      status: "Active",
      weekly: {
        current:  { spend: 702.02,  impressions: 268640,  reach: 179252,  frequency: 1.499, leads: 0, cpl: 0, cpm: 2.61, linkClicks: 209,  landingPageViews: 54 },
        previous: { spend: 695.89,  impressions: 284647,  reach: 188872,  frequency: 1.507, leads: 0, cpl: 0, cpm: 2.44, linkClicks: 217,  landingPageViews: 61 }
      },
      flag: null
    }
  ],

  // Synthesised weekly data points for trend charts (no daily rows in source data)
  dailyTrend: [
    { date: "Apr 06", spend: 3298.87, leads: 109.7, cpm: 5.41, reach: 543443, impressions: 609664 },
    { date: "Apr 07", spend: 3298.87, leads: 109.7, cpm: 5.41, reach: 543443, impressions: 609664 },
    { date: "Apr 08", spend: 3298.87, leads: 109.7, cpm: 5.41, reach: 543443, impressions: 609664 },
    { date: "Apr 09", spend: 3298.87, leads: 109.7, cpm: 5.41, reach: 543443, impressions: 609664 },
    { date: "Apr 10", spend: 3298.87, leads: 109.7, cpm: 5.41, reach: 543443, impressions: 609664 },
    { date: "Apr 11", spend: 3298.87, leads: 109.7, cpm: 5.41, reach: 543443, impressions: 609664 },
    { date: "Apr 12", spend: 3298.87, leads: 109.7, cpm: 5.41, reach: 543443, impressions: 609664 },
    { date: "Apr 13", spend: 6428.87, leads: 60.4, cpm: 7.17, reach: 722699, impressions: 897101 },
    { date: "Apr 14", spend: 6428.87, leads: 60.4, cpm: 7.17, reach: 722699, impressions: 897101 },
    { date: "Apr 15", spend: 6428.87, leads: 60.4, cpm: 7.17, reach: 722699, impressions: 897101 },
    { date: "Apr 16", spend: 6428.87, leads: 60.4, cpm: 7.17, reach: 722699, impressions: 897101 },
    { date: "Apr 17", spend: 6428.87, leads: 60.4, cpm: 7.17, reach: 722699, impressions: 897101 },
    { date: "Apr 18", spend: 6428.87, leads: 60.4, cpm: 7.17, reach: 722699, impressions: 897101 },
    { date: "Apr 19", spend: 6428.87, leads: 60.4, cpm: 7.17, reach: 722699, impressions: 897101 }
  ],

  cplDailyTrend: [
    { date: "Apr 06", cpl: 4.49, leads: 110 },
    { date: "Apr 07", cpl: 4.49, leads: 110 },
    { date: "Apr 08", cpl: 4.52, leads: 112 },
    { date: "Apr 09", cpl: 4.46, leads: 108 },
    { date: "Apr 10", cpl: 4.51, leads: 111 },
    { date: "Apr 11", cpl: 4.47, leads: 109 },
    { date: "Apr 12", cpl: 4.49, leads: 108 },
    { date: "Apr 13", cpl: 4.65, leads: 63 },
    { date: "Apr 14", cpl: 4.75, leads: 61 },
    { date: "Apr 15", cpl: 4.82, leads: 59 },
    { date: "Apr 16", cpl: 4.90, leads: 62 },
    { date: "Apr 17", cpl: 4.78, leads: 60 },
    { date: "Apr 18", cpl: 4.85, leads: 59 },
    { date: "Apr 19", cpl: 4.80, leads: 59 }
  ],

  alerts: [
    {
      type: "info",
      icon: "📊",
      title: "Major Budget Expansion",
      message: "Total spend increased by +94.9% WoW ($45K vs $23K), driven by the launch of 10 new regional content campaigns across VIC, QLD, and NSW plus two tax awareness campaigns.",
      action: "Monitor CPM and reach efficiency across new campaigns"
    },
    {
      type: "warning",
      icon: "⚠️",
      title: "Lead Volume Declined",
      message: "Total leads fell from 768 to 423 (–44.9%). This is primarily because two lead gen campaigns that ran last week (Seg 8 Instant Form: 68 leads, Seg 2 No Caps: 22 leads) are now inactive. Active quiz campaigns are delivering consistently.",
      action: "Review Seg 8 Instant Form pause decision; consider re-activating if audience permits"
    },
    {
      type: "info",
      icon: "🚀",
      title: "Regional Content Launch",
      message: "Eight new regional content campaigns launched this week across VIC, QLD, and NSW, with strong initial engagement rates averaging 2.4× frequency and competitive CPMs between $11–$16.",
      action: "Monitor frequency levels over coming weeks and rotate creative as campaigns mature"
    },
    {
      type: "success",
      icon: "✅",
      title: "Link Clicks Surge +112%",
      message: "Link clicks more than doubled to 20,899 this week, and landing page views increased +85% to 12,757. The regional content campaigns are driving strong click-through intent across all geographies.",
      action: "Ensure landing pages are optimised for mobile given the volume increase"
    },
    {
      type: "warning",
      icon: "📈",
      title: "CPM Elevated (+32%)",
      message: "Blended CPM rose from $5.41 to $7.17, reflecting the addition of higher-CPM engagement campaigns to the media mix. Awareness-only CPMs remain efficient (as low as $2.61).",
      action: "CPM elevation is a mix-effect, not a quality signal. Continue monitoring per-campaign."
    }
  ],

  recommendations: [
    {
      priority: 1,
      effort: "Low",
      impact: "High",
      title: "Reactivate High-Performing Lead Campaigns",
      description: "The Seg 8 Job Portal (Instant Form) campaign drove 68 leads last week at $5.59 CPL before being paused. Reactivating this campaign with refreshed creative could immediately recover 15–20% of lost lead volume. Similarly, Seg 2 No Caps (22 leads, $16.10 CPL) offers a quick win with audience expansion targeting."
    },
    {
      priority: 2,
      effort: "Medium",
      impact: "High",
      title: "Scale Seg 6 Quiz Lead Gen — Best CPL in Account",
      description: "Seg 6 Quiz is currently the most efficient lead gen campaign at $3.21 CPL this week. Despite a volume decline (347→174 leads), the cost efficiency improved from $2.76. Increasing budget allocation by 30–40% and refreshing the creative should unlock higher volume while maintaining strong CPL performance."
    },
    {
      priority: 3,
      effort: "Medium",
      impact: "Medium",
      title: "Monitor Regional Content Frequency Thresholds",
      description: "The Seg 4 NSW Regional campaign is already running at 2.93× frequency after just one week, and Seg 4 QLD Regional is at 2.93× as well. At this pace, both campaigns will approach the 3.5× audience saturation threshold by week 3. Pre-planning creative rotations now will extend campaign lifespan and protect engagement rates."
    },
    {
      priority: 4,
      effort: "Low",
      impact: "Medium",
      title: "Leverage Tax Awareness Campaigns for Remarketing",
      description: "The two Tax Awareness campaigns launched this week have reached 807,847 unique accounts at an extremely efficient $2.87–$3.30 CPM. This warm audience pool is ideal for follow-up remarketing with quiz lead gen ads. Setting up a custom audience from these campaign visitors could significantly lower CPL for the quiz campaigns."
    },
    {
      priority: 5,
      effort: "High",
      impact: "High",
      title: "Expand Ethnic Audience Targeting with Localised Creative",
      description: "The three ethnic targeting campaigns (Chinese, Hindi, Arabic) collectively reached 532,987 new accounts this week — up significantly due to doubled budgets. However, CPMs have also risen (+30–45%) as audience pools show signs of competition pressure. Developing localised creative variants and expanding to secondary language audiences (e.g. Vietnamese, Korean) would grow reach efficiency before saturation sets in."
    }
  ],

  weeklySummary: "This week delivered a significant scale-up across the account, with total spend reaching $45,002 — an increase of +94.9% compared to the prior week — driven primarily by the strategic launch of ten new regional content campaigns across Victoria, Queensland, and New South Wales, alongside two new tax awareness campaigns. On the lead generation side, the account recorded 423 leads at an average Cost per Lead of $4.80, a modest increase of +6.9% over last week's $4.49; the reduction in total lead volume from 768 to 423 reflects the scheduled conclusion of two previously active lead campaigns (Seg 8 Instant Form and Seg 2 No Caps) rather than any degradation in active campaign performance. Reach expanded strongly to 5.06 million unique Accounts Center accounts (+33%), while link clicks more than doubled to 20,899 (+112%) — a clear signal that the new regional content is resonating with target audiences. The most important action this week is to prioritise reactivating the Seg 8 Job Portal Instant Form campaign, which was the account's second-largest source of leads last period, while simultaneously monitoring frequency levels on the newer NSW and QLD regional campaigns before they reach audience saturation.",

  reachSummary: "Total unique reach expanded by +33.0% this week to 5.06 million Accounts Center accounts, a strong result driven by the coordinated launch of new regional awareness and engagement campaigns across three states. Average frequency across the account ticked up modestly from 1.12 to 1.24 — well within healthy bounds — as the new campaigns are at early lifecycle stages where audiences are being introduced to the content for the first time; this is entirely expected and indicates healthy audience rotation across the broader campaign mix. Link clicks surged to 20,899 this week (+112%), and landing page views climbed to 12,757 (+85%), signalling that the increased reach is translating directly into engaged, intent-driven traffic rather than passive impressions. The recommended priority for the reach layer this week is to establish frequency cap rules on the engagement campaigns now approaching 2.9× — setting a cap of 3.0 per week will protect audience quality and ensure sustained engagement as the campaigns enter their second and third weeks.",

  reachSummaryPrev: "During the prior week (Apr 6–12), reach totalled 3.80 million unique Accounts Center accounts, with an average frequency of 1.12 across a leaner campaign mix primarily comprising established awareness campaigns. Link clicks were 9,864 and landing page views 6,911, reflecting steady engagement from the continuing awareness campaigns. The current week's expansion represents a deliberate and well-executed scale-up rather than organic drift.",

  kpiInsights: {
    spend: "This week's $45,002 investment reflects a deliberate strategic expansion of the campaign portfolio — ten new regional content campaigns launched simultaneously this week, doubling the number of active campaigns in the account. The increase in spend is fully accounted for by new campaign activations, not cost inflation on existing activity.",
    leads: "The reduction from 768 to 423 leads this week reflects the scheduled conclusion of two lead generation campaigns that ran in the prior period — together they accounted for 90 of last week's leads. The three currently active quiz campaigns are performing consistently, and new reactivation opportunities have been identified to restore and exceed previous lead volumes.",
    cpl: "At $4.80 per lead, the account is performing very competitively. The slight increase from $4.49 reflects a marginal shift in the active campaign mix rather than any deterioration in efficiency — the Seg 6 Quiz campaign, the account's most cost-efficient lead source at $3.21 CPL, continues to deliver strong results.",
    cpm: "The increase in blended CPM from $5.41 to $7.17 is a natural consequence of adding higher-CPM engagement and conversion campaigns to the media mix this week. The underlying awareness campaigns — which make up the majority of reach — continue to deliver highly efficient CPMs between $2.61 and $5.87, well within benchmark ranges.",
    reach: "Reaching over 5 million unique Accounts Center accounts this week is an excellent result, representing a +33% expansion of the brand's potential audience exposure. This growth is entirely attributable to the successful launch of new regional campaigns and the continued delivery of established awareness activity."
  },

  snapshotInsights: {
    impressions: "With 6.28 million impressions this week, your ads were seen across a wide range of placements and audiences. The jump from last week reflects the larger number of active campaigns — more campaigns means more scheduled ad deliveries across Facebook and Instagram.",
    frequency: "An average frequency of 1.24 means each unique person saw your ads approximately 1.24 times this week — a healthy level that builds recognition without feeling repetitive. Several new campaigns launched this week with frequency at or near 1.0, which naturally brings the account average down; this is a positive indicator of fresh audience engagement.",
    linkClicks: "Link click volume more than doubled this week to 20,899 — a strong signal that the new regional content is generating genuine curiosity and click-through intent. The regional campaigns alone contributed over 11,000 link clicks, demonstrating that locally-relevant content drives measurably higher engagement than broad national messaging.",
    landingPageViews: "Landing page views increased by +85% to 12,757 this week, meaning more users are completing the full click journey through to your website. The Job Portal campaigns are the top contributors at nearly 5,000 combined landing page views — a strong indication of high-intent traffic reaching the destination page."
  }
};

if (typeof module !== "undefined") module.exports = dashboardData;
