// Automated Documentation & Registry Generator
// Automatically updates PROJECT_DETAILS.md and PROJECT_DETAILS.json whenever any file changes

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

export async function generateProjectDetails() {
  try {
    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'long'
    });

    // 1. Load Data Modules
    const schemesModule = await import('../src/data/schemesData.js');
    const banksModule = await import('../src/data/banksData.js');
    const translationsModule = await import('../src/i18n/translations.js');
    const qualModule = await import('../src/utils/qualificationSearch.js');
    const geoModule = await import('../src/utils/geoUtils.js');

    const schemes = schemesModule.SCHEMES_DATA || [];
    const categories = schemesModule.CATEGORIES || [];
    const personas = schemesModule.PERSONAS || [];
    const states = schemesModule.STATES_LIST || [];

    const banks = banksModule.BANKS_DATA || [];
    const bankBranches = banksModule.getAllBankBranches ? banksModule.getAllBankBranches() : [];
    const bankCategories = banksModule.BANK_CATEGORIES || [];

    const currencyLanguages = translationsModule.CURRENCY_LANGUAGES || [];
    const qualLevels = qualModule.QUALIFICATION_LEVELS || {};
    const districtPresets = geoModule.DISTRICT_PRESETS || [];

    // 2. Read package.json
    const pkgPath = path.join(rootDir, 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));

    // 3. Scan src directory files
    const srcFiles = [];
    function scanDir(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          scanDir(fullPath);
        } else if (/\.(js|jsx|css|json|html)$/.test(entry.name)) {
          const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');
          const content = fs.readFileSync(fullPath, 'utf-8');
          const lines = content.split('\n').length;
          srcFiles.push({ path: relPath, sizeBytes: content.length, lines });
        }
      }
    }
    scanDir(path.join(rootDir, 'src'));

    const totalLines = srcFiles.reduce((acc, f) => acc + f.lines, 0);

    // 4. Build Structured JSON Snapshot
    const jsonSnapshot = {
      project: {
        name: "IGENITE - National Schemes, Scholarships & Nearest Bank Loans Discovery Portal",
        version: pkg.version || "1.0.0",
        lastUpdated: timestamp,
        framework: "React 19 + Vite 8",
        totalSourceFiles: srcFiles.length,
        totalSourceLines: totalLines
      },
      metrics: {
        totalSchemesCount: schemes.length,
        totalBanksCount: banks.length,
        totalBranchesCount: bankBranches.length,
        totalCategoriesCount: categories.length,
        totalBeneficiaryPersonas: personas.length,
        totalCurrencyLanguages: currencyLanguages.length,
        totalDistrictPresets: districtPresets.length,
        totalStatesCount: states.length,
        totalBankCategories: bankCategories.length
      },
      schemes: schemes.map(s => ({
        id: s.id,
        name: s.name,
        hindiName: s.hindiName || '',
        category: s.category,
        ministry: s.ministry,
        level: s.level,
        benefitType: s.benefitType,
        maxBenefit: s.maxBenefit,
        deadline: s.deadline,
        portalName: s.portalName,
        officialUrl: s.officialUrl,
        eligibilityCriteria: s.eligibilityCriteria,
        academicCutoff: qualModule.getSchemeAcademicCriteria(s)
      })),
      banks: banks.map(b => ({
        id: b.id,
        name: b.name,
        shortName: b.shortName,
        type: b.type,
        typeLabel: b.typeLabel,
        headquarters: b.headquarters,
        tollFree: b.tollFree,
        ifscPrefix: b.ifscPrefix,
        portalUrl: b.portalUrl,
        branchesCount: b.branches.length,
        branches: b.branches,
        loanProducts: b.loanSchemes
      })),
      currencyLanguages: currencyLanguages.map(l => ({
        code: l.code,
        name: l.name,
        nativeName: l.nativeName,
        script: l.script,
        panelPosition: l.panelPosition,
        denominationSample: l.denominationSample,
        currencySymbol: l.currencySymbol,
        region: l.region
      })),
      qualificationLevels: Object.values(qualLevels).map(q => ({
        id: q.id,
        label: q.label,
        rank: q.rank,
        synonyms: q.synonyms
      })),
      districtPresets: districtPresets,
      sourceFiles: srcFiles
    };

    // Write JSON file
    const jsonPath = path.join(rootDir, 'PROJECT_DETAILS.json');
    fs.writeFileSync(jsonPath, JSON.stringify(jsonSnapshot, null, 2), 'utf-8');

    // 5. Build Comprehensive Markdown File
    let md = `# 🇮🇳 IGENITE — National Schemes, Scholarships & Nearest Bank Loans Discovery Portal
> **Comprehensive Master Project Documentation & Verified Data Registry**  
> *Auto-generated and synchronized on every code or data modification.*  
> **Last Synchronized:** \`${timestamp}\`

---

## 📊 1. Executive Summary & Key Portal Metrics

| Metric | Verified Count | Details |
| :--- | :--- | :--- |
| **Verified Government Schemes** | **${schemes.length} Schemes** | National Scholarships, Agriculture, Healthcare, MSME, Clean Energy & Pensions |
| **Partner Banks & Local Gramin Banks** | **${banks.length} Banks** | Public Sector Banks (PSBs), Regional Rural Banks (RRBs), Private & Small Finance |
| **Mapped Physical Bank Branches** | **${bankBranches.length} Branches** | Accurate GPS coordinates, district addresses, IFSC & loan desk contacts |
| **Eighth Schedule Currency Languages** | **${currencyLanguages.length} Languages** | 100% of official languages on the RBI Banknote Language Panel |
| **Beneficiary Personas** | **${personas.length} Personas** | Students, Farmers, Women, Youth, Seniors (60+), Divyangjan (PWD), Artisans |
| **District Geolocation Presets** | **${districtPresets.length} Districts** | Major city & rural centers across North, South, East, West & Central India |
| **Source Code Statistics** | **${srcFiles.length} Files / ${totalLines.toLocaleString()} Lines** | React 19, Vite 8, pure CSS design system with Dark Theme default |

---

## 🏛️ 2. Comprehensive Government Schemes & Scholarships Registry

Below is the complete database of verified central and state welfare schemes currently operational in the discovery engine:

| Scheme Name | Category | Ministry / Department | Maximum Benefit | Minimum Academic Cutoff | Age & Gender Restrictions | Application Deadline | Official Portal Link |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
`;

    for (const s of schemes) {
      const criteria = qualModule.getSchemeAcademicCriteria(s);
      const minEdu = criteria?.minEduLabel || 'Open / Universal';
      const cutoff = criteria?.minMarks ? `${criteria.minMarks}%` : 'Passing marks / None';
      const ageStr = criteria?.minAge ? `${criteria.minAge} to ${criteria.maxAge || 100} yrs` : 'Open';
      const genderStr = criteria?.allowedGenders && !criteria.allowedGenders.includes('all') ? criteria.allowedGenders.join(', ') : 'All Genders';

      md += `| **${s.name}**<br>_(${s.hindiName || '—'})_ | \`${s.category}\` | ${s.ministry} | ${s.maxBenefit} | **${cutoff}**<br>(${minEdu}) | **Age:** ${ageStr}<br>**Gender:** ${genderStr} | \`${s.deadline}\` | [${s.portalName}](${s.officialUrl}) |\n`;
    }

    md += `\n---

## 🏦 3. Banks, Local Gramin Banks & Education Loans Directory

Full registry of national and regional banks mapped for qualification-based lending, Central Sector Interest Subsidies (CSIS), and Vidya Lakshmi portal integration:

| Bank Name | Type | Headquarters | Helpline Number | IFSC Prefix | Key Loan Products | Collateral-Free Limit | CSIS Interest Subsidy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
`;

    for (const b of banks) {
      const topLoan = b.loanSchemes[0] || {};
      const loanNames = b.loanSchemes.map(l => l.name).join('<br>• ');
      md += `| **${b.name}**<br>_(${b.shortName})_ | \`${b.typeLabel}\` | ${b.headquarters} | \`${b.tollFree}\` | \`${b.ifscPrefix}\` | • ${loanNames} | **${topLoan.collateralRequirement || 'Up to ₹7.50 Lakhs'}** | **${topLoan.subsidyAvailable || 'CSIS Eligible'}** |\n`;
    }

    md += `\n### 📍 Mapped Bank Branches for Nearest Geolocation Search (${bankBranches.length} Branches)

| Branch Name | Bank | District & State | Physical Address | Coordinates (Lat, Lng) | Desk Phone |
| :--- | :--- | :--- | :--- | :--- | :--- |
`;

    for (const br of bankBranches) {
      md += `| **${br.branchName}** | ${br.bankShortName} | ${br.district}, ${br.state} | ${br.address} | \`${br.lat.toFixed(4)}, ${br.lng.toFixed(4)}\` | \`${br.phone}\` |\n`;
    }

    md += `\n---

## 🇮🇳 4. Official Indian Currency Note Languages (Eighth Schedule)

All 22 constitutional languages featured on the Reserve Bank of India (RBI) Banknote denomination language panel:

| # | Language Name | Native Script | Script Family | Currency Denomination Sample | Symbol | Official Region / State |
| :---: | :--- | :--- | :--- | :--- | :---: | :--- |
`;

    currencyLanguages.forEach((lang, idx) => {
      md += `| ${idx + 1} | **${lang.name}** | **${lang.nativeName}** | ${lang.script} | *${lang.denominationSample}* | \`${lang.currencySymbol}\` | ${lang.region} |\n`;
    });

    md += `\n---

## 🧠 5. Intelligent Query Parser & Matching Algorithm

The natural language parser (\`src/utils/qualificationSearch.js\`) evaluates multi-dimensional citizen profiles from free-form text:

### Supported Profile Entities:
1. **Academic Qualifications (\`QUALIFICATION_LEVELS\`):**
   - **Class 8 / Middle School:** \`8th\`, \`Class 8\`, \`8th pass\`, \`Middle School\`
   - **Class 10 / Matriculation:** \`10th\`, \`Class 10\`, \`Matric\`, \`SSC\`, \`Madhyamik\`
   - **Class 12 / Higher Secondary:** \`12th\`, \`Class 12\`, \`Inter\`, \`10+2\`, \`HSC\`, \`PUC\`
   - **Diploma / Polytechnic:** \`Diploma\`, \`Polytechnic\`, \`ITI\`
   - **Undergraduate / College Degree:** \`Graduate\`, \`B.Tech\`, \`B.E.\`, \`B.Sc\`, \`B.Com\`, \`B.A.\`, \`MBBS\`
   - **Postgraduate / Masters:** \`Postgraduate\`, \`Masters\`, \`M.Tech\`, \`M.Sc\`, \`MBA\`, \`MCA\`
   - **Doctorate / Ph.D.:** \`Ph.D.\`, \`Doctorate\`, \`Research Scholar\`
2. **Marks & Grades Conversion:**
   - **Percentages:** \`85%\`, \`75 percent\`, \`90 pct\`
   - **Raw Marks:** \`75 marks\`, \`score: 80\`
   - **CGPA / CPI:** \`8.0 CGPA\`, \`8.5 CPI\` (converted via AICTE/UGC standard 10x ratio)
   - **Shorthand:** \`12th 85\`, \`10th 65\`
3. **Gender Restrictions:**
   - Detects \`female\` (\`girl\`, \`woman\`, \`mahila\`, \`kanya\`), \`male\` (\`boy\`, \`man\`, \`purush\`), and \`transgender\`.
   - Filters gender-exclusive scholarships (e.g. Pragati and Begum Hazrat Mahal only show for female applicants).
4. **Age Boundaries:**
   - Detects prefixed (\`age 18\`, \`age: 21\`) or suffixed (\`18 years\`, \`22 yrs old\`, \`72\`) age inputs.
   - Evaluates scheme minAge & maxAge limits.
5. **Geolocation Distance Engine (\`src/utils/geoUtils.js\`):**
   - Uses the **Haversine Formula** (\`R = 6371 km\`) to compute distances between user GPS coordinates and branch coordinates.
   - Sorts nearest bank branches and pairs the optimal loan product matching qualification.

---

## 🧮 6. Central Sector Interest Subsidy (CSIS) Formula

Under Ministry of Education guidelines:
- **Eligible Family Income:** $\\le$ ₹4.50 Lakhs per annum
- **Collateral-Free Limit:** Up to ₹7.50 Lakhs under CGFSEL guarantee
- **Moratorium Period:** Course Duration ($T_{\\text{course}}$) + 1 Year ($T_{\\text{moratorium}} = T_{\\text{course}} + 1$)
- **Subsidy Saved:**
  $$\\text{Subsidy} = P \\times \\left(\\frac{R}{100}\\right) \\times (T_{\\text{course}} + 1)$$
  *100% of accumulated simple interest during the entire course duration and 1-year moratorium is waived and directly paid to the bank by the Government of India.*
---

## 💾 7. Auto-Save & Client-Side State Persistence Architecture

The portal features comprehensive **instant auto-saving** across \`localStorage\` to ensure a persistent, frictionless citizen experience without requiring account logins:

| Storage Key | Auto-Saved Entity | Description & Restoration Behavior |
| :--- | :--- | :--- |
| \`shrie_theme\` | **Dark / Light Theme** | Automatically remembers dark theme preference across reloads. |
| \`shrie_language\` | **Language Preference** | Retains selected official language among the 22 Eighth Schedule languages. |
| \`shrie_search_query\` | **Natural Language Search** | Preserves academic profile query (e.g. \`"12th 85% girl 18"\`). |
| \`shrie_selected_category\` | **Category Ribbon Selection** | Remembers selected category, including \`banks\` placed beside \`social_security\`. |
| \`shrie_selected_persona\` | **Beneficiary Persona** | Preserves persona filter (Students, Farmers, Women, Youth, etc.). |
| \`shrie_saved_schemes\` | **Bookmarked Schemes** | Persists saved scheme IDs for offline or future review. |
| \`shrie_compared_schemes\` | **Side-by-Side Comparisons** | Remembers up to 3 compared schemes across navigation sessions. |
| \`shrie_bank_location_query\` | **Typed Location Query** | Auto-saves user's typed city, district, pincode, or \`"Use Current Location"\`. |
| \`shrie_bank_user_coords\` | **Geographic Coordinates** | Preserves detected GPS or geocoded latitude & longitude for instant distance display. |
| \`shrie_bank_qualification\` | **Loan Qualification Target** | Remembers the qualification level selected for loan scheme matching. |
| \`shrie_bank_calc_*\` | **Loan & Subsidy Calculator** | Auto-saves loan amount, interest rate, tenure, and degree years. |
| \`shrie_checked_docs\` | **Document Readiness Checklist** | Stores citizen's verified certificate readiness checklist. |
| \`shrie_wizard_form_data\` | **Eligibility Wizard Progress** | Remembers answered eligibility criteria so users don't re-enter data. |
| \`PROJECT_DETAILS.md\` & \`.json\` | **Master Documentation** | Automatically synchronized by Vite plugin on every source file change. |

---

## 📁 8. Source Code File Structure & Lines of Code

\`\`\`text
`;

    for (const f of srcFiles) {
      md += `${f.path.padEnd(45)} | ${f.lines.toString().padStart(5)} lines | ${(f.sizeBytes / 1024).toFixed(1)} KB\n`;
    }

    md += `\`\`\`

---
*Auto-update script maintained by IGENITE Engineering Team. Automated via Vite HMR & build triggers.*
`;

    // Write Markdown file
    const mdPath = path.join(rootDir, 'PROJECT_DETAILS.md');
    fs.writeFileSync(mdPath, md, 'utf-8');

    // 6. Build Comprehensive Clean Plain Text File (Normal Text Format)
    let txt = `================================================================================
          IGENITE — NATIONAL SCHEMES, SCHOLARSHIPS & BANK LOANS PORTAL
                     COMPREHENSIVE MASTER PROJECT DOCUMENTATION
================================================================================
Platform: Single-Window Government Welfare, Scholarship & Education Loan Discovery
Last Synchronized: ${timestamp}
Framework: React 19 + Vite 8
Total Source Code: ${srcFiles.length} Files | ${totalLines.toLocaleString()} Lines of Code

================================================================================
1. EXECUTIVE SUMMARY & KEY PORTAL METRICS
================================================================================
- Total Verified Government Schemes: ${schemes.length} Schemes
  (Includes National Scholarships, Agriculture, Health, MSME, Clean Energy & Pensions)
- Partner Banks & Regional Rural Banks: ${banks.length} Banks
  (Public Sector Banks, Regional Rural Banks, Small Finance & Private Banks)
- Mapped Physical Bank Branches: ${bankBranches.length} Branches
  (Includes GPS coordinates, district addresses, IFSC & loan desk contacts)
- Eighth Schedule Currency Note Languages: ${currencyLanguages.length} Languages
  (100% of official languages on the RBI Banknote Language Panel + English)
- Beneficiary Personas Mapped: ${personas.length} Personas
  (Students, Farmers, Women, Youth, Senior Citizens, Divyangjan/PWD, Artisans/MSME)
- District Geolocation Presets: ${districtPresets.length} Districts
  (Major urban and rural centers across all 28 States & 8 Union Territories)
- State & Central Coverage: All 28 Indian States & 8 Union Territories
- Application Fee / Usage Cost: 100% Free & Open Source (No login or fees required)

================================================================================
2. PROBLEM STATEMENT & OBJECTIVES
================================================================================
The IGENITE Portal solves critical structural barriers that cause Indian citizens
to miss out on over ₹4.2+ Lakh Crore in annual welfare and scholarship funding:

1. Severe Portal Fragmentation:
   Citizens previously had to check 50+ separate portals (scholarships.gov.in,
   myscheme.gov.in, Karnataka SSP, MahaDBT, UP SAKSHAM, Vidya Lakshmi, JanSamarth).
   IGENITE brings all of these into a single discovery interface.

2. Linguistic Exclusion:
   Most central portals operate primarily in English and Hindi. IGENITE provides
   native access in all 22 official Eighth Schedule languages featured on Indian
   currency notes.

3. Ignorance of Concessional Education Loans & CSIS Interest Subsidies:
   Economically weaker students frequently borrow from high-interest lenders
   unaware of the Government of India's Central Sector Interest Subsidy (CSIS),
   which waives 100% of interest during course duration for eligible students.

4. Friction in Direct Benefit Transfer (DBT) & Aadhaar Seeding:
   Over 30% of scholarship application rejections stem from NPCI bank account
   mapping issues. IGENITE embeds an interactive DBT Readiness Checklist to guide
   citizens before applying.

================================================================================
3. COMPREHENSIVE GOVERNMENT SCHEMES & SCHOLARSHIPS REGISTRY (${schemes.length} Schemes)
================================================================================
`;

    schemes.forEach((s, idx) => {
      const num = (idx + 1).toString().padStart(2, '0');
      const criteria = qualModule.getSchemeAcademicCriteria(s);
      const minEdu = criteria?.minEduLabel || 'Open / Universal';
      const cutoff = criteria?.minMarks ? `${criteria.minMarks}%` : 'Passing marks / None';
      const ageStr = criteria?.minAge ? `${criteria.minAge} to ${criteria.maxAge || 100} years` : 'Open';
      const genderStr = criteria?.allowedGenders && !criteria.allowedGenders.includes('all') ? criteria.allowedGenders.join(', ') : 'All Genders';

      txt += `--------------------------------------------------------------------------------\n`;
      txt += `[${num}] ${s.name}\n`;
      if (s.hindiName) txt += `     Hindi Title: ${s.hindiName}\n`;
      txt += `     Category: ${s.category.toUpperCase()} | Ministry: ${s.ministry}\n`;
      txt += `     Maximum Benefit: ${s.maxBenefit}\n`;
      txt += `     Academic Eligibility: Minimum ${cutoff} (${minEdu})\n`;
      txt += `     Age & Gender Eligibility: Age ${ageStr} | Gender: ${genderStr}\n`;
      txt += `     Application Deadline: ${s.deadline}\n`;
      txt += `     Official Portal: ${s.portalName} (${s.officialUrl})\n`;
    });

    txt += `\n================================================================================
4. PARTNER BANKS & LOCAL GRAMIN BANKS (${banks.length} Banks)
================================================================================
`;
    banks.forEach((b, idx) => {
      const num = (idx + 1).toString().padStart(2, '0');
      const topLoan = b.loanSchemes[0] || {};
      const shortDisplay = b.shortName && !b.name.includes(b.shortName) ? ` (${b.shortName})` : '';
      txt += `--------------------------------------------------------------------------------\n`;
      txt += `[${num}] ${b.name}${shortDisplay}\n`;
      txt += `     Bank Type: ${b.typeLabel} | Headquarters: ${b.headquarters}\n`;
      txt += `     Toll-Free Helpline: ${b.tollFree} | IFSC Prefix: ${b.ifscPrefix}\n`;
      txt += `     Collateral-Free Limit: ${topLoan.collateralRequirement || 'Up to ₹7.50 Lakhs'}\n`;
      txt += `     CSIS Interest Subsidy: ${topLoan.subsidyAvailable || 'Eligible under CSIS scheme'}\n`;
      txt += `     Official Portal: ${b.portalUrl}\n`;
      txt += `     Available Loan Schemes:\n`;
      b.loanSchemes.forEach(ls => {
        txt += `       - ${ls.name}: ${ls.maxAmount || 'Concessional Education Loan'} (Interest: ${ls.interestRate})\n`;
      });
    });

    txt += `\n================================================================================
5. MAPPED PHYSICAL BANK BRANCHES FOR GEOLOCATION RADAR (${bankBranches.length} Branches)
================================================================================
`;
    bankBranches.forEach((br, idx) => {
      const num = (idx + 1).toString().padStart(2, '0');
      txt += `[${num}] ${br.branchName} - ${br.bankShortName}\n`;
      txt += `     Location: ${br.district}, ${br.state}\n`;
      txt += `     Address: ${br.address}\n`;
      txt += `     Coordinates: Lat ${br.lat.toFixed(4)}, Lng ${br.lng.toFixed(4)} | Desk Phone: ${br.phone}\n\n`;
    });

    txt += `================================================================================
6. OFFICIAL INDIAN CURRENCY NOTE LANGUAGES (22 Eighth Schedule + English)
================================================================================
`;
    currencyLanguages.forEach((lang, idx) => {
      const num = (idx + 1).toString().padStart(2, '0');
      txt += `[${num}] ${lang.name} (${lang.nativeName})\n`;
      txt += `     Script: ${lang.script} | Region: ${lang.region}\n`;
      txt += `     Denomination Note Sample: "${lang.denominationSample}" | Currency Symbol: ${lang.currencySymbol}\n\n`;
    });

    txt += `================================================================================
7. INTELLIGENT NATURAL LANGUAGE QUERY PARSER & ALGORITHM
================================================================================
The natural language engine (src/utils/qualificationSearch.js) analyzes free-form
citizen inputs such as:
  Example: "12th 85% girl 18" -> Extracts Class 12, 85% marks, female gender, age 18.

Supported Profile Entities:
1. Academic Qualifications:
   - Class 8 / Middle School (8th, Class 8, Middle School)
   - Class 10 / Matriculation (10th, Class 10, Matric, SSC, Madhyamik)
   - Class 12 / Higher Secondary (12th, Class 12, Inter, 10+2, HSC, PUC)
   - Diploma / ITI / Polytechnic (Diploma, ITI, Polytechnic)
   - Undergraduate / Degree (Graduate, B.Tech, B.E., B.Sc, B.Com, B.A., MBBS)
   - Postgraduate / Masters (Postgraduate, Masters, M.Tech, M.Sc, MBA, MCA)
   - Doctorate / Ph.D. (Ph.D., Doctorate, Research Scholar)

2. Marks & Grade Conversions:
   - Percentages (85%, 75 percent, 90 pct)
   - CGPA / CPI to Percentage conversion via UGC/AICTE standard formula
   - Shorthand notations (12th 85, 10th 65)

3. Gender Restrictions & Inclusivity:
   - Evaluates female-specific scholarships (Pragati, Begum Hazrat Mahal, Ladki Bahin).
   - Inclusivity for Male, Female, and Transgender categories.

4. Geolocation Radar Distance Algorithm:
   - Uses the Haversine Great Circle Formula (Earth Radius = 6,371 km) to calculate
     exact line-of-sight distance between citizen coordinates and bank branches.
   - Pairs the nearest bank branch directly with matching concessional loan products.

================================================================================
8. CENTRAL SECTOR INTEREST SUBSIDY (CSIS) CALCULATION FORMULA
================================================================================
Under Ministry of Education guidelines:
- Eligible Annual Family Income: Up to ₹4.50 Lakhs per annum
- Collateral-Free Limit: Up to ₹7.50 Lakhs under CGFSEL guarantee
- Moratorium Period: Course Duration (T_course) + 1 Year Moratorium (T_moratorium = T_course + 1)
- Subsidy Saved:
    Subsidy = Principal * (Interest_Rate / 100) * (Course_Years + 1)
- Explanation:
    100% of accumulated simple interest during the entire course duration plus 1-year
    moratorium is waived and directly paid to the bank by the Government of India.

================================================================================
9. CLIENT-SIDE STATE PERSISTENCE (ZERO-LOGIN ARCHITECTURE)
================================================================================
The portal utilizes client-side localStorage to provide an instant, frictionless
experience without requiring user registration or storing personal data on external servers:

- shrie_theme: Dark / Light theme preference
- shrie_language: Selected official language preference (out of 22 languages)
- shrie_search_query: Preserved natural language search input
- shrie_selected_category: Active scheme category filter
- shrie_selected_persona: Active persona filter (Students, Farmers, Women, etc.)
- shrie_saved_schemes: User's bookmarked schemes for offline access
- shrie_compared_schemes: Side-by-side compared schemes (up to 3)
- shrie_bank_location_query: Typed city, district, or pincode
- shrie_bank_user_coords: Saved latitude and longitude for bank radar
- shrie_bank_qualification: Selected education level for loan eligibility
- shrie_bank_calc_*: Loan amount, interest rate, tenure, and degree years
- shrie_checked_docs: Verified document readiness checklist
- shrie_wizard_form_data: Eligibility wizard progress and responses

================================================================================
10. SOURCE CODE FILE STRUCTURE & LINE COUNTS
================================================================================
`;

    for (const f of srcFiles) {
      txt += `${f.path.padEnd(50)} | ${f.lines.toString().padStart(5)} lines | ${(f.sizeBytes / 1024).toFixed(1).padStart(6)} KB\n`;
    }

    txt += `\nTotal: ${srcFiles.length} files, ${totalLines.toLocaleString()} total lines of code.\n`;
    txt += `================================================================================\n`;
    txt += `End of Project Documentation Registry.\n`;

    // Write Plain Text file
    const txtDir = path.join(rootDir, 'txt file');
    if (!fs.existsSync(txtDir)) {
      fs.mkdirSync(txtDir, { recursive: true });
    }
    const txtPath = path.join(txtDir, 'PROJECT_DETAILS.txt');
    fs.writeFileSync(txtPath, txt, 'utf-8');

    console.log(`[Auto-Docs] Successfully updated PROJECT_DETAILS.md, PROJECT_DETAILS.json, and PROJECT_DETAILS.txt at ${timestamp}`);
    return { success: true, timestamp };
  } catch (err) {
    console.error('[Auto-Docs Error]:', err);
    return { success: false, error: err.message };
  }
}

// Run directly if invoked via CLI
if (process.argv[1] && process.argv[1].endsWith('updateProjectDetails.js')) {
  generateProjectDetails();
}
