// Create 56 tasks with specific lawyer distribution:
// Saul Goodman: 10, Kim Wexler: 14, Chuck McGill: 12, Howard Hamlin: 20

const allTasks = [
    // ============================================
    // SAUL GOODMAN - 10 tasks
    // ============================================
    {
        id: 1,
        name: 'Smith v. Johnson - Contract Dispute',
        description: 'Review breach of contract claim. Client alleges non-payment for services. Draft demand letter.',
        assigned: 'Saul Goodman',
        dueDate: '2026-07-15',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 2,
        name: 'IP Infringement - TechStart v. InnovateCo',
        description: 'Patent infringement lawsuit. Client holds three software patents. File preliminary injunction.',
        assigned: 'Saul Goodman',
        dueDate: '2026-07-10',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 3,
        name: 'Data Breach Response - SecureMed',
        description: 'Patient data breach affecting 5,000+ individuals. Coordinate IT forensics and regulatory filings.',
        assigned: 'Saul Goodman',
        dueDate: '2026-07-05',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 4,
        name: 'Securities Fraud Investigation - Sterling Capital',
        description: 'SEC investigation into insider trading. Review trading records and prepare defense strategy.',
        assigned: 'Saul Goodman',
        dueDate: '2026-08-20',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 5,
        name: 'Whistleblower Complaint - Internal Audit',
        description: 'Employee alleges financial fraud. Conduct internal investigation and report to audit committee.',
        assigned: 'Saul Goodman',
        dueDate: '2026-08-05',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 6,
        name: 'Patent Infringement - BioTech v. PharmaGen',
        description: 'Biotech patent dispute involving CRISPR technology. Schedule expert testimony and prepare claim charts.',
        assigned: 'Saul Goodman',
        dueDate: '2026-08-25',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 7,
        name: 'Product Liability - Recall Litigation',
        description: 'Defective product causing injuries. Coordinate multi-district litigation strategy.',
        assigned: 'Saul Goodman',
        dueDate: '2026-10-15',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 8,
        name: 'International Arbitration - Shipping Dispute',
        description: 'Maritime insurance claim for damaged cargo. UNCITRAL arbitration in London.',
        assigned: 'Saul Goodman',
        dueDate: '2026-09-05',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 9,
        name: 'Criminal Defense - People v. Rodriguez',
        description: 'Drug trafficking charges. Client claims entrapment. Motion to dismiss and suppression hearing.',
        assigned: 'Saul Goodman',
        dueDate: '2026-09-15',
        priority: 'High',
        status: 'Completed'
    },
    {
        id: 10,
        name: 'Insurance Bad Faith - Policy Holder v. Insurer',
        description: 'Insurance company denying valid claim. Bad faith litigation seeking punitive damages.',
        assigned: 'Saul Goodman',
        dueDate: '2026-11-01',
        priority: 'Medium',
        status: 'Pending'
    },

    // ============================================
    // KIM WEXLER - 14 tasks
    // ============================================
    {
        id: 11,
        name: 'Estate Planning - Williams Family Trust',
        description: 'Prepare trust documents for high-net-worth client. Includes tax planning and asset protection.',
        assigned: 'Kim Wexler',
        dueDate: '2026-08-01',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 12,
        name: 'Employment Discrimination - Clark v. CorpX',
        description: 'Wrongful termination claim. Client alleges age discrimination. Schedule depositions.',
        assigned: 'Kim Wexler',
        dueDate: '2026-08-15',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 13,
        name: 'Contract Negotiation - Summit Partners',
        description: 'Joint venture agreement between two tech companies. Review terms and draft partnership contract.',
        assigned: 'Kim Wexler',
        dueDate: '2026-08-10',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 14,
        name: 'Construction Defect Litigation - Pinewood Estates',
        description: 'Class action lawsuit against developer for structural defects. Coordinate expert witnesses.',
        assigned: 'Kim Wexler',
        dueDate: '2026-09-10',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 15,
        name: 'Trademark Opposition - BrandCo v. CopyCat Inc',
        description: 'Opposition proceeding before USPTO. Client owns registered trademark. Prepare evidence.',
        assigned: 'Kim Wexler',
        dueDate: '2026-09-15',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 16,
        name: 'Workplace Harassment Investigation',
        description: 'Investigate allegations of hostile work environment. Interview witnesses and prepare internal report.',
        assigned: 'Kim Wexler',
        dueDate: '2026-07-18',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 17,
        name: 'Affordable Housing Development - City Project',
        description: 'Public-private partnership for 200-unit housing project. Review zoning and community benefits.',
        assigned: 'Kim Wexler',
        dueDate: '2026-08-12',
        priority: 'Low',
        status: 'Completed'
    },
    {
        id: 18,
        name: 'Digital Assets Regulation - Crypto Exchange',
        description: 'Compliance review for cryptocurrency exchange. Draft anti-money laundering policies.',
        assigned: 'Kim Wexler',
        dueDate: '2026-10-20',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 19,
        name: 'Environmental Compliance - Industrial Site',
        description: 'EPA investigation into hazardous waste disposal. Negotiate consent decree and remediation plan.',
        assigned: 'Kim Wexler',
        dueDate: '2026-09-28',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 20,
        name: 'Merger Clearance - FTC Review',
        description: 'Second request from FTC for Hart-Scott-Rodino review. Prepare documents and responses.',
        assigned: 'Kim Wexler',
        dueDate: '2026-12-01',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 21,
        name: 'Family Law - Child Custody Battle',
        description: 'High-conflict custody dispute. Evaluate parenting plans and prepare for evidentiary hearing.',
        assigned: 'Kim Wexler',
        dueDate: '2026-07-25',
        priority: 'Low',
        status: 'Pending'
    },
    {
        id: 22,
        name: 'Professional Licensure Defense',
        description: 'Medical board investigation against physician client. Prepare response and represent at hearing.',
        assigned: 'Kim Wexler',
        dueDate: '2026-09-10',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 23,
        name: 'Government Contract Bid Protest',
        description: 'Challenge federal contract award to competitor. Prepare administrative record and file protest.',
        assigned: 'Kim Wexler',
        dueDate: '2026-08-25',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 24,
        name: 'Non-Profit Formation - Arts Foundation',
        description: 'Establish 501(c)(3) organization. Draft bylaws and apply for tax-exempt status.',
        assigned: 'Kim Wexler',
        dueDate: '2026-10-10',
        priority: 'Low',
        status: 'Completed'
    },

    // ============================================
    // CHUCK MCGILL - 12 tasks
    // ============================================
    {
        id: 25,
        name: 'Criminal Defense - People v. Martinez',
        description: 'Assess evidence for felony charge. Client alleges unlawful search and seizure. Motion to suppress.',
        assigned: 'Chuck McGill',
        dueDate: '2026-06-30',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 26,
        name: 'Family Law - Divorce Proceedings',
        description: 'High-asset divorce case. Includes property division, spousal support, and child custody arrangements.',
        assigned: 'Chuck McGill',
        dueDate: '2026-07-20',
        priority: 'Low',
        status: 'Pending'
    },
    {
        id: 27,
        name: 'Medical Malpractice - Thompson v. Memorial Hospital',
        description: 'Surgical error resulting in permanent injury. Review medical records and consult with experts.',
        assigned: 'Chuck McGill',
        dueDate: '2026-07-30',
        priority: 'High',
        status: 'Completed'
    },
    {
        id: 28,
        name: 'Landlord-Tenant Dispute - Commercial Property',
        description: 'Eviction proceedings against major tenant. Review lease agreement and negotiate settlement.',
        assigned: 'Chuck McGill',
        dueDate: '2026-07-25',
        priority: 'Low',
        status: 'Completed'
    },
    {
        id: 29,
        name: 'Probate Dispute - Estate of Margaret Chen',
        description: 'Family contesting will provisions. Value $8M estate. Mediation scheduled for next month.',
        assigned: 'Chuck McGill',
        dueDate: '2026-08-30',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 30,
        name: 'Trade Secret Misappropriation - TechCorp v. Competitor',
        description: 'Former employee stole proprietary algorithms. Seek preliminary injunction and expedited discovery.',
        assigned: 'Chuck McGill',
        dueDate: '2026-07-22',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 31,
        name: 'Professional Negligence - Accounting Firm',
        description: 'Malpractice claim against accounting firm for tax filing errors. Quantify damages and review expert reports.',
        assigned: 'Chuck McGill',
        dueDate: '2026-08-18',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 32,
        name: 'Constitutional Law - Civil Rights Violation',
        description: 'Section 1983 lawsuit against police department. Unlawful arrest and excessive force claims.',
        assigned: 'Chuck McGill',
        dueDate: '2026-09-20',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 33,
        name: 'Employment Contract Dispute - Executive Compensation',
        description: 'Senior executive terminated without cause. Seek severance and performance bonuses owed.',
        assigned: 'Chuck McGill',
        dueDate: '2026-10-05',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 34,
        name: 'State Tax Audit - Multinational Corporation',
        description: 'Nexus issue with state tax authorities. Prepare documentation and negotiate settlement.',
        assigned: 'Chuck McGill',
        dueDate: '2026-11-15',
        priority: 'Low',
        status: 'Pending'
    },
    {
        id: 35,
        name: 'Real Estate Partnership Dispute',
        description: 'Partners in conflict over $15M development project. Mediation and buyout negotiations.',
        assigned: 'Chuck McGill',
        dueDate: '2026-08-28',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 36,
        name: 'Tortious Interference - Business Relations',
        description: 'Competitor interfering with client contracts. Seek injunction and damages for lost business.',
        assigned: 'Chuck McGill',
        dueDate: '2026-09-12',
        priority: 'High',
        status: 'Pending'
    },

    // ============================================
    // HOWARD HAMLIN - 20 tasks
    // ============================================
    {
        id: 37,
        name: 'Real Estate Acquisition - Harbor Properties',
        description: 'Review title deeds, zoning regulations, and environmental reports. $4.2M commercial property.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-07-25',
        priority: 'Medium',
        status: 'Completed'
    },
    {
        id: 38,
        name: 'Corporate Merger - Apex Holdings',
        description: 'Due diligence for $15M merger. Review financial records, compliance, and regulatory requirements.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-06-15',
        priority: 'High',
        status: 'Completed'
    },
    {
        id: 39,
        name: 'Intellectual Property Portfolio Review',
        description: 'Annual review of 150+ trademarks and patents. Identify renewal deadlines and potential infringements.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-09-01',
        priority: 'Low',
        status: 'Pending'
    },
    {
        id: 40,
        name: 'Cross-Border Merger - GlobalTech & EuroSoft',
        description: '$50M international merger. Review compliance with foreign regulations and anti-trust laws.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-10-01',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 41,
        name: 'Data Privacy Compliance - GDPR/CCPA Audit',
        description: 'Comprehensive audit of data handling practices. Ensure compliance with international privacy regulations.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-09-30',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 42,
        name: 'Antitrust Investigation - Market Alliance',
        description: 'DOJ investigation into anti-competitive practices. Prepare document production and privilege logs.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-09-20',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 43,
        name: 'Bankruptcy Reorganization - Retail Chain',
        description: 'Chapter 11 filing for major retailer. Negotiate with creditors and prepare reorganization plan.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-11-01',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 44,
        name: 'Venture Capital Investment - Series B Funding',
        description: '$20M funding round for AI startup. Review term sheets, disclosure schedules, and closing documents.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-09-25',
        priority: 'Low',
        status: 'Pending'
    },
    {
        id: 45,
        name: 'Public Offering - IPO Readiness',
        description: 'Prepare company for $100M initial public offering. Draft prospectus and SEC registration statement.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-12-15',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 46,
        name: 'Commercial Lease Negotiation - Downtown Tower',
        description: '20-year lease for 50,000 sq ft office. Negotiate rent abatement, improvements, and options.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-08-10',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 47,
        name: 'Foreign Corrupt Practices Act Investigation',
        description: 'Internal investigation into bribery allegations in foreign subsidiary. Self-disclosure to DOJ.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-10-15',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 48,
        name: 'ESG Compliance - Sustainability Reporting',
        description: 'Environmental, Social, and Governance compliance. Draft sustainability report for stakeholders.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-11-20',
        priority: 'Low',
        status: 'Pending'
    },
    {
        id: 49,
        name: 'Fraudulent Conveyance - Asset Protection',
        description: 'Alleged fraudulent transfer of assets to avoid creditor. Defend against turnover action.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-07-28',
        priority: 'Medium',
        status: 'Completed'
    },
    {
        id: 50,
        name: 'Government Investigation - Defense Contractor',
        description: 'False Claims Act investigation into billing practices. Prepare response and negotiate settlement.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-09-05',
        priority: 'High',
        status: 'Pending'
    },
    {
        id: 51,
        name: 'Shareholder Derivative Suit - Board Oversight',
        description: 'Shareholders alleging board mismanagement. Defend directors and negotiate settlement.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-10-25',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 52,
        name: 'Construction Financing - Mixed-Use Development',
        description: '$75M construction loan for luxury condominium. Review loan documents and developer agreements.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-08-22',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 53,
        name: 'Tax Exempt Bond Financing - Non-Profit Hospital',
        description: '$100M bond issuance for hospital expansion. Review disclosure documents and bond covenants.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-11-10',
        priority: 'Low',
        status: 'Pending'
    },
    {
        id: 54,
        name: 'Energy Regulation - Renewable Project',
        description: 'Obtain regulatory approvals for solar farm. Navigate permitting and public utility commission.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-09-18',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 55,
        name: 'Class Action Settlement - Consumer Protection',
        description: 'Finalize $50M class action settlement. Prepare final approval documents and notice administration.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-12-05',
        priority: 'Medium',
        status: 'Pending'
    },
    {
        id: 56,
        name: 'Healthcare Compliance - Stark Law Review',
        description: 'Comprehensive review of physician compensation arrangements. Ensure compliance with anti-kickback laws.',
        assigned: 'Howard Hamlin',
        dueDate: '2026-10-30',
        priority: 'High',
        status: 'Pending'
    }
];

// Save to localStorage
localStorage.setItem('justicore_tasks', JSON.stringify(allTasks));

// Refresh the page
location.reload();