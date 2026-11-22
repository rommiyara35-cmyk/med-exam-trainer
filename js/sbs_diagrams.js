// =====================================================================
// WAVE 1 BESPOKE THEME-AWARE SVG DIAGRAMS (25 units across Ch. 2,4,5,6,12)
// =====================================================================
window.WAVE_DIAGRAM_RENDERERS = {
  // ---------------- CHAPTER 2 ----------------
  physio_ch02_unit1_steady_state(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="מערכת מאזן המים הפתוחה בבקרת היפותלמוס">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('הומאוסטזיס ומאזן מים פתוח (Steady-State, Fig. 2.1)', 296, 9.8)} font-weight="800" fill="var(--label2)">הומאוסטזיס ומאזן מים פתוח (Steady-State, Fig. 2.1)</text>

        <rect x="206" y="29" width="108" height="58" rx="8" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="260" y="43" text-anchor="middle" ${fitTxt('כניסה (Input)', 96, 8.8)} font-weight="800" fill="var(--success)">כניסה (Input)</text>
        <text x="260" y="57" text-anchor="middle" ${fitTxt('מזון + מטבוליזם (לא מבוקר)', 98, 7.6)} font-weight="600" fill="var(--label2)">מזון + מטבוליזם (לא מבוקר)</text>
        <rect x="212" y="63" width="96" height="18" rx="5" fill="var(--tint-success)"/>
        <text x="260" y="75" text-anchor="middle" ${fitTxt('שתייה (צמא — מבוקר ✓)', 90, 7.8)} font-weight="800" fill="var(--success)">שתייה (צמא — מבוקר ✓)</text>

        <rect x="116" y="29" width="80" height="58" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="156" y="44" text-anchor="middle" ${fitTxt('מאגר גוף', 72, 8.8)} font-weight="800" fill="var(--accent)">מאגר גוף</text>
        <text x="156" y="58" text-anchor="middle" ${fitTxt('היפותלמוס', 72, 8.2)} font-weight="800" fill="var(--label)">היפותלמוס</text>
        <text x="156" y="71" text-anchor="middle" ${fitTxt('280–295', 72, 8.2)} font-weight="800" fill="var(--accent)" direction="ltr">280–295</text>
        <text x="156" y="82" text-anchor="middle" ${fitTxt('mOsm/kg H₂O', 72, 7.2)} font-weight="700" fill="var(--label2)" direction="ltr">mOsm/kg H₂O</text>

        <rect x="16" y="29" width="90" height="58" rx="8" fill="var(--surface2)" stroke="var(--danger)" stroke-width="1.3"/>
        <text x="61" y="43" text-anchor="middle" ${fitTxt('יציאה (Output)', 80, 8.8)} font-weight="800" fill="var(--danger)">יציאה (Output)</text>
        <text x="61" y="56" text-anchor="middle" ${fitTxt('ריאות, זיעה, צואה', 82, 7.4)} font-weight="600" fill="var(--label2)">ריאות, זיעה, צואה</text>
        <rect x="21" y="63" width="80" height="18" rx="5" fill="var(--tint-danger)"/>
        <text x="61" y="75" text-anchor="middle" ${fitTxt('שתן (ADH — מבוקר ✓)', 76, 7.4)} font-weight="800" fill="var(--danger)">שתן (ADH — מבוקר ✓)</text>

        <line x1="205" y1="58" x2="197" y2="58" stroke="var(--success)" stroke-width="2"/>
        <line x1="115" y1="58" x2="107" y2="58" stroke="var(--danger)" stroke-width="2"/>

        <rect x="16" y="95" width="298" height="44" rx="8" fill="var(--surface2)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="109" text-anchor="middle" ${fitTxt('4 מרכיבי בקרה: Set point · חיישנים (אות אפקטורי) · אפקטורים · רגישות', 284, 8.1)} font-weight="700" fill="var(--label)">4 מרכיבי בקרה: Set point · חיישנים (אות אפקטורי) · אפקטורים · רגישות</text>
        <text x="165" y="124" text-anchor="middle" ${fitTxt('יציב: כניסה = יציאה · חיובי: כניסה עולה על יציאה · שלילי: יציאה עולה על כניסה', 284, 7.7)} font-weight="700" fill="var(--accent)">יציב: כניסה = יציאה · חיובי: כניסה עולה על יציאה · שלילי: יציאה עולה על כניסה</text>
        <text x="165" y="135" text-anchor="middle" ${fitTxt('(צואת 100–200 mL/day וריאות/זיעה אינם בשליטת מאזן מים)', 284, 7.2)} font-weight="600" fill="var(--label3)">(צואת 100–200 mL/day וריאות/זיעה אינם בשליטת מאזן מים)</text>

        <text x="165" y="157" text-anchor="middle" ${fitTxt('רק צמא והפרשת ADH ניתנים לוויסות לשם שמירת אוסמולליות קבועה', 292, 8.3)} font-weight="800" fill="var(--label2)">רק צמא והפרשת ADH ניתנים לוויסות לשם שמירת אוסמולליות קבועה</text>
      </svg>
    `;
  },

  physio_ch02_unit2_compartments_shifts(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="מדורי נוזלי הגוף והסטות נוזלים בעירוי">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('מדורי נוזלים (70kg → 42L TBW = 60%) והסטות נוזלים בעירוי', 296, 9.6)} font-weight="800" fill="var(--label2)">מדורי נוזלים (70kg → 42L TBW = 60%) והסטות נוזלים בעירוי</text>

        <rect x="118" y="30" width="196" height="32" rx="6" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="216" y="44" text-anchor="middle" ${fitTxt('ICF = 2/3 TBW (40% BW · 28 L)', 184, 8.6)} font-weight="800" fill="var(--accent)" direction="ltr">ICF = 2/3 TBW (40% BW · 28 L)</text>
        <text x="216" y="56" text-anchor="middle" ${fitTxt('יילוד ≈75% (עד גיל 1) · השמנה מורידה %', 184, 7.4)} font-weight="700" fill="var(--label2)">יילוד ≈75% (עד גיל 1) · השמנה מורידה %</text>

        <rect x="16" y="30" width="96" height="32" rx="6" fill="var(--tint-warning)" stroke="var(--warning)" stroke-width="1.3"/>
        <text x="64" y="44" text-anchor="middle" ${fitTxt('ECF = 1/3 (14 L)', 88, 8.4)} font-weight="800" fill="var(--warning)" direction="ltr">ECF = 1/3 (14 L)</text>
        <text x="64" y="56" text-anchor="middle" ${fitTxt('10.5L ISF + 3.5L Pl', 88, 7.2)} font-weight="700" fill="var(--label)" direction="ltr">10.5L ISF + 3.5L Pl</text>

        <rect x="217" y="70" width="97" height="68" rx="8" fill="var(--surface2)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="265" y="85" text-anchor="middle" ${fitTxt('0.9% NaCl איזוטוני', 88, 8.1)} font-weight="800" fill="var(--accent)">0.9% NaCl איזוטוני</text>
        <text x="265" y="100" text-anchor="middle" ${fitTxt('ECF ↑ בלבד', 86, 8.2)} font-weight="800" fill="var(--success)">ECF ↑ בלבד</text>
        <text x="265" y="114" text-anchor="middle" ${fitTxt('ICF ללא שינוי', 86, 7.8)} font-weight="600" fill="var(--label2)">ICF ללא שינוי</text>
        <text x="265" y="128" text-anchor="middle" ${fitTxt('אוסמולליות קבועה', 86, 7.4)} font-weight="600" fill="var(--label3)">אוסמולליות קבועה</text>

        <rect x="116" y="70" width="95" height="68" rx="8" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.2"/>
        <text x="163" y="85" text-anchor="middle" ${fitTxt('0.45% NaCl / D5W', 86, 8.1)} font-weight="800" fill="var(--success)" direction="ltr">0.45% NaCl / D5W</text>
        <text x="163" y="100" text-anchor="middle" ${fitTxt('ECF ↑  וגם  ICF ↑', 86, 8.0)} font-weight="800" fill="var(--success)">ECF ↑  וגם  ICF ↑</text>
        <text x="163" y="114" text-anchor="middle" ${fitTxt('D5W → CO₂ + H₂O', 86, 7.6)} font-weight="700" fill="var(--label)" direction="ltr">D5W → CO₂ + H₂O</text>
        <text x="163" y="128" text-anchor="middle" ${fitTxt('אוסמולליות ↓', 86, 7.6)} font-weight="700" fill="var(--label2)">אוסמולליות ↓</text>

        <rect x="16" y="70" width="94" height="68" rx="8" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.2"/>
        <text x="63" y="85" text-anchor="middle" ${fitTxt('3% NaCl היפרטוני', 86, 8.1)} font-weight="800" fill="var(--danger)">3% NaCl היפרטוני</text>
        <text x="63" y="100" text-anchor="middle" ${fitTxt('ECF ↑  ·  ICF ↓', 86, 8.2)} font-weight="800" fill="var(--danger)">ECF ↑  ·  ICF ↓</text>
        <text x="63" y="114" text-anchor="middle" ${fitTxt('אוסמולליות ↑', 86, 7.8)} font-weight="700" fill="var(--label)">אוסמולליות ↑</text>
        <text x="63" y="128" text-anchor="middle" ${fitTxt('Mannitol (BBB✗)', 86, 7.3)} font-weight="700" fill="var(--label2)" direction="ltr">Mannitol (BBB✗)</text>

        <text x="165" y="157" text-anchor="middle" ${fitTxt('Eq. 2.2: Osm = 2[Na⁺] + Glu/18 + Urea/2.8 · אוסמול אפקטיבי: Na⁺ (≈2[Na⁺])', 298, 7.8)} font-weight="700" fill="var(--label2)">Eq. 2.2: Osm = 2[Na⁺] + Glu/18 + Urea/2.8 · אוסמול אפקטיבי: Na⁺ (≈2[Na⁺])</text>
      </svg>
    `;
  },

  physio_ch02_unit3_chord_conductance(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="משוואת המוליכות המשוקללת וקליניקה של אשלגן">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('משוואת המוליכות המשוקללת (Eq. 2.7) והשפעת [K⁺]ₒ (Fig. 2.4)', 296, 9.6)} font-weight="800" fill="var(--label2)">משוואת המוליכות המשוקללת (Eq. 2.7) והשפעת [K⁺]ₒ (Fig. 2.4)</text>

        <rect x="18" y="29" width="294" height="58" rx="8" fill="var(--surface2)" stroke="var(--accent)" stroke-width="1.2"/>
        <line x1="40" y1="62" x2="290" y2="62" stroke="var(--label3)" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="48" cy="62" r="5" fill="var(--accent)"/>
        <text x="48" y="45" text-anchor="middle" ${fitTxt('E_K⁺ -90.8mV', 64, 7.5)} font-weight="800" fill="var(--accent)" direction="ltr">E_K⁺ -90.8mV</text>
        <circle cx="96" cy="62" r="6" fill="var(--success)" stroke="#fff" stroke-width="1"/>
        <text x="108" y="79" text-anchor="middle" ${fitTxt('80% K⁺ → Vm = -64.4 mV', 110, 7.7)} font-weight="800" fill="var(--success)" direction="ltr">80% K⁺ → Vm = -64.4 mV</text>
        <circle cx="195" cy="62" r="4" fill="var(--label2)"/>
        <text x="195" y="45" text-anchor="middle" ${fitTxt('0 mV', 36, 7.5)} font-weight="700" fill="var(--label2)" direction="ltr">0 mV</text>
        <circle cx="282" cy="62" r="5" fill="var(--danger)"/>
        <text x="274" y="45" text-anchor="middle" ${fitTxt('E_Na⁺ +66.6mV', 68, 7.5)} font-weight="800" fill="var(--danger)" direction="ltr">E_Na⁺ +66.6mV</text>
        <text x="234" y="79" text-anchor="middle" ${fitTxt('משאבה ישירה: רק mV בודדים', 120, 7.2)} font-weight="700" fill="var(--label3)">משאבה ישירה: רק mV בודדים</text>

        <rect x="169" y="95" width="145" height="50" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="241" y="109" text-anchor="middle" ${fitTxt('היפוקלמיה ([K⁺]ₒ = 2 mEq/L)', 134, 8.0)} font-weight="800" fill="var(--accent)">היפוקלמיה ([K⁺]ₒ = 2 mEq/L)</text>
        <text x="241" y="123" text-anchor="middle" ${fitTxt('E_K⁺ = -109.4 mV ← היפרפולריזציה', 134, 7.7)} font-weight="700" fill="var(--label)">E_K⁺ = -109.4 mV ← היפרפולריזציה</text>
        <text x="241" y="137" text-anchor="middle" ${fitTxt('רחוק מהסף → הפרעת קצב / אסיסטולה', 134, 7.4)} font-weight="700" fill="var(--label2)">רחוק מהסף → הפרעת קצב / אסיסטולה</text>

        <rect x="16" y="95" width="145" height="50" rx="8" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.2"/>
        <text x="88" y="109" text-anchor="middle" ${fitTxt('היפרקלמיה ([K⁺]ₒ = 7 mEq/L)', 134, 8.0)} font-weight="800" fill="var(--danger)">היפרקלמיה ([K⁺]ₒ = 7 mEq/L)</text>
        <text x="88" y="123" text-anchor="middle" ${fitTxt('E_K⁺ = -79.9 mV ← דפולריזציה קבועה', 134, 7.7)} font-weight="700" fill="var(--label)">E_K⁺ = -79.9 mV ← דפולריזציה קבועה</text>
        <text x="88" y="137" text-anchor="middle" ${fitTxt('תעלות Na⁺ תקועות באינאקטיבציה', 134, 7.5)} font-weight="800" fill="var(--danger)">תעלות Na⁺ תקועות באינאקטיבציה</text>

        <text x="165" y="161" text-anchor="middle" ${fitTxt('Vm = Σ(Ei · Gi/ΣG) — גבול Vm לעולם בין E_K⁺ ל-E_Na⁺', 292, 7.9)} font-weight="700" fill="var(--label2)">Vm = Σ(Ei · Gi/ΣG) — גבול Vm לעולם בין E_K⁺ ל-E_Na⁺</text>
      </svg>
    `;
  },

  physio_ch02_unit4_gibbs_donnan_rvd_rvi(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="אפקט Gibbs-Donnan, RVD, RVI ודמיאלינציה אוסמוטית">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('ויסות נפח התא: Gibbs-Donnan (איזוטוני), RVD ו-RVI (Figs. 2.6–2.7)', 298, 9.5)} font-weight="800" fill="var(--label2)">ויסות נפח התא: Gibbs-Donnan (איזוטוני), RVD ו-RVI (Figs. 2.6–2.7)</text>

        <rect x="218" y="30" width="96" height="82" rx="8" fill="var(--tint-warning)" stroke="var(--warning)" stroke-width="1.2"/>
        <text x="266" y="45" text-anchor="middle" ${fitTxt('בסביבה איזוטונית', 88, 8.1)} font-weight="800" fill="var(--warning)">בסביבה איזוטונית</text>
        <text x="266" y="59" text-anchor="middle" ${fitTxt('חלבונים Pr⁻ בתא →', 86, 7.6)} font-weight="700" fill="var(--label)">חלבונים Pr⁻ בתא →</text>
        <text x="266" y="72" text-anchor="middle" ${fitTxt('Gibbs-Donnan', 86, 8.0)} font-weight="800" fill="var(--label)" direction="ltr">Gibbs-Donnan</text>
        <text x="266" y="86" text-anchor="middle" ${fitTxt('Ouabain / קירור:', 86, 7.5)} font-weight="700" fill="var(--danger)">Ouabain / קירור:</text>
        <text x="266" y="100" text-anchor="middle" ${fitTxt('כניסת Na⁺,Cl⁻ + מים', 86, 7.3)} font-weight="700" fill="var(--danger)">כניסת Na⁺,Cl⁻ + מים</text>

        <rect x="117" y="30" width="95" height="82" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="164" y="45" text-anchor="middle" ${fitTxt('RVD (היפוטוני)', 86, 8.1)} font-weight="800" fill="var(--accent)">RVD (היפוטוני)</text>
        <text x="164" y="59" text-anchor="middle" ${fitTxt('תא מתנפח → מפנה:', 86, 7.6)} font-weight="700" fill="var(--label)">תא מתנפח → מפנה:</text>
        <text x="164" y="74" text-anchor="middle" ${fitTxt('KCl החוצה', 86, 8.0)} font-weight="800" fill="var(--accent)">KCl החוצה</text>
        <text x="164" y="88" text-anchor="middle" ${fitTxt('+ Sorbitol, Taurine', 86, 7.1)} font-weight="600" fill="var(--label2)" direction="ltr">+ Sorbitol, Taurine</text>
        <text x="164" y="100" text-anchor="middle" ${fitTxt('Myo-inositol, GPC', 86, 7.1)} font-weight="600" fill="var(--label2)" direction="ltr">Myo-inositol, GPC</text>

        <rect x="16" y="30" width="95" height="82" rx="8" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.2"/>
        <text x="63" y="45" text-anchor="middle" ${fitTxt('RVI (היפרטוני)', 86, 8.1)} font-weight="800" fill="var(--success)">RVI (היפרטוני)</text>
        <text x="63" y="59" text-anchor="middle" ${fitTxt('תא מתכווץ → קולט:', 86, 7.6)} font-weight="700" fill="var(--label)">תא מתכווץ → קולט:</text>
        <text x="63" y="74" text-anchor="middle" ${fitTxt('NaCl פנימה', 86, 8.0)} font-weight="800" fill="var(--success)">NaCl פנימה</text>
        <text x="63" y="88" text-anchor="middle" ${fitTxt('NHE-1 & NKCC-1', 86, 7.4)} font-weight="700" fill="var(--label)" direction="ltr">NHE-1 &amp; NKCC-1</text>
        <text x="63" y="100" text-anchor="middle" ${fitTxt('+ אוסמוליטים תלויי-Na⁺', 86, 7.1)} font-weight="600" fill="var(--label2)">+ אוסמוליטים תלויי-Na⁺</text>

        <rect x="16" y="120" width="298" height="40" rx="8" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.3"/>
        <text x="165" y="135" text-anchor="middle" ${fitTxt('⚠️ תיקון מהיר מדי של היפונתרמיה/היפואוסמולליות אחרי RVD מוחי:', 286, 8.1)} font-weight="800" fill="var(--danger)">⚠️ תיקון מהיר מדי של היפונתרמיה/היפואוסמולליות אחרי RVD מוחי:</text>
        <text x="165" y="150" text-anchor="middle" ${fitTxt('התכווצות תאי גלייה → Osmotic demyelination syndrome (בייחוד ב-Pons)', 286, 7.9)} font-weight="700" fill="var(--label)">התכווצות תאי גלייה → Osmotic demyelination syndrome (בייחוד ב-Pons)</text>
      </svg>
    `;
  },

  physio_ch02_unit5_epithelial_transport(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="פולריות אפיתליאלית, קלאודינים ו-Solvent drag">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('הובלה אפיתליאלית: צמתים הדוקים, פולריות ו-Solvent Drag', 296, 9.6)} font-weight="800" fill="var(--label2)">הובלה אפיתליאלית: צמתים הדוקים, פולריות ו-Solvent Drag</text>

        <rect x="20" y="31" width="290" height="24" rx="5" fill="var(--tint-accent)"/>
        <text x="165" y="47" text-anchor="middle" ${fitTxt('לומן (Apical) — Microvilli (1–3 µm, אקטין) · Cilia (9+2 Dynein / 9+0 חושי)', 280, 7.9)} font-weight="800" fill="var(--accent)">לומן (Apical) — Microvilli (1–3 µm, אקטין) · Cilia (9+2 Dynein / 9+0 חושי)</text>

        <rect x="22" y="62" width="128" height="62" rx="8" fill="var(--surface2)" stroke="var(--sep)" stroke-width="1.3"/>
        <text x="86" y="78" text-anchor="middle" ${fitTxt('טרנס-סלולרי (אקטיבי ✓)', 118, 8.2)} font-weight="800" fill="var(--success)">טרנס-סלולרי (אקטיבי ✓)</text>
        <text x="86" y="94" text-anchor="middle" ${fitTxt('מניע: Na⁺,K⁺-ATPase בזולטרלי', 118, 7.6)} font-weight="700" fill="var(--label)">מניע: Na⁺,K⁺-ATPase בזולטרלי</text>
        <text x="86" y="108" text-anchor="middle" ${fitTxt('חריגים (אפיקלי!):', 118, 7.6)} font-weight="800" fill="var(--danger)">חריגים (אפיקלי!):</text>
        <text x="86" y="120" text-anchor="middle" ${fitTxt('Choroid plexus & RPE', 118, 7.4)} font-weight="700" fill="var(--danger)" direction="ltr">Choroid plexus &amp; RPE</text>

        <rect x="160" y="62" width="150" height="62" rx="8" fill="var(--tint-warning)" stroke="var(--warning)" stroke-width="1.3"/>
        <text x="235" y="78" text-anchor="middle" ${fitTxt('Tight Junction + פרא-סלולרי (פסיבי)', 140, 8.0)} font-weight="800" fill="var(--warning)">Tight Junction + פרא-סלולרי (פסיבי)</text>
        <text x="235" y="93" text-anchor="middle" ${fitTxt('Occludin · ZO-1/2/3 · JAM · Claudins', 140, 7.4)} font-weight="700" fill="var(--label)" direction="ltr">Occludin · ZO-1/2/3 · JAM · Claudins</text>
        <text x="235" y="107" text-anchor="middle" ${fitTxt('Claudin 8 (אלדוסטרון) · 16 (FHHNC)', 140, 7.4)} font-weight="700" fill="var(--label2)">Claudin 8 (אלדוסטרון) · 16 (FHHNC)</text>
        <text x="235" y="120" text-anchor="middle" ${fitTxt('דולף: Solvent drag באבובית מקורבת', 140, 7.5)} font-weight="800" fill="var(--accent)">דולף: Solvent drag באבובית מקורבת</text>

        <rect x="20" y="131" width="290" height="28" rx="6" fill="var(--surface2)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="149" text-anchor="middle" ${fitTxt('דם / אינטרסטיציום (Basolateral) · Connexons ב-Gap junctions: 6 קונקסינים', 280, 8.0)} font-weight="700" fill="var(--label)">דם / אינטרסטיציום (Basolateral) · Connexons ב-Gap junctions: 6 קונקסינים</text>
      </svg>
    `;
  },

  // ---------------- CHAPTER 4 ----------------
  physio_ch04_unit1_neuron_compartments(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="מדורי הנוירון והתפלגות אברונים ותעלות">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('התמחות מדורי הנוירון: דנדריטים, Soma ואקסון (Fig. 4.1)', 296, 9.8)} font-weight="800" fill="var(--label2)">התמחות מדורי הנוירון: דנדריטים, Soma ואקסון (Fig. 4.1)</text>

        <rect x="218" y="31" width="96" height="106" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="266" y="46" text-anchor="middle" ${fitTxt('דנדריטים + Spines', 88, 8.4)} font-weight="800" fill="var(--accent)">דנדריטים + Spines</text>
        <text x="266" y="61" text-anchor="middle" ${fitTxt('מעל 90% משטח הקלט', 88, 7.8)} font-weight="800" fill="var(--label)">מעל 90% משטח הקלט</text>
        <text x="266" y="75" text-anchor="middle" ${fitTxt('Ligand-gated', 88, 7.8)} font-weight="700" fill="var(--accent)" direction="ltr">Ligand-gated</text>
        <text x="266" y="89" text-anchor="middle" ${fitTxt('Spines: קלט מעורר', 88, 7.5)} font-weight="700" fill="var(--label2)">Spines: קלט מעורר</text>
        <text x="266" y="103" text-anchor="middle" ${fitTxt('10–20 µm עד מעל 1 mm', 88, 7.1)} font-weight="600" fill="var(--label2)">10–20 µm עד מעל 1 mm</text>
        <text x="266" y="118" text-anchor="middle" ${fitTxt('Nissl רק בראשוניים', 88, 7.1)} font-weight="600" fill="var(--label3)">Nissl רק בראשוניים</text>

        <rect x="118" y="31" width="94" height="106" rx="8" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="165" y="46" text-anchor="middle" ${fitTxt('Soma / Perikaryon', 86, 8.2)} font-weight="800" fill="var(--success)" direction="ltr">Soma / Perikaryon</text>
        <text x="165" y="61" text-anchor="middle" ${fitTxt('המרכז הביוסינתטי', 86, 7.9)} font-weight="800" fill="var(--label)">המרכז הביוסינתטי</text>
        <text x="165" y="75" text-anchor="middle" ${fitTxt('Nissl (= Rough ER)', 86, 7.7)} font-weight="700" fill="var(--label)" direction="ltr">Nissl (= Rough ER)</text>
        <text x="165" y="89" text-anchor="middle" ${fitTxt('Golgi · גרעין · ATP', 86, 7.4)} font-weight="700" fill="var(--label2)">Golgi · גרעין · ATP</text>
        <text x="165" y="105" text-anchor="middle" ${fitTxt('קלט מעט כמותית אך:', 86, 7.2)} font-weight="700" fill="var(--success)">קלט מעט כמותית אך:</text>
        <text x="165" y="119" text-anchor="middle" ${fitTxt('יכול לגבור (Override)', 86, 7.5)} font-weight="800" fill="var(--success)">יכול לגבור (Override)</text>

        <rect x="16" y="31" width="96" height="106" rx="8" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.3"/>
        <text x="64" y="46" text-anchor="middle" ${fitTxt('Axon (+ Initial seg.)', 88, 8.0)} font-weight="800" fill="var(--danger)" direction="ltr">Axon (+ Initial seg.)</text>
        <text x="64" y="61" text-anchor="middle" ${fitTxt('פלט למרחק (מעל 1 מ׳)', 88, 7.7)} font-weight="800" fill="var(--label)">פלט למרחק (מעל 1 מ׳)</text>
        <text x="64" y="75" text-anchor="middle" ${fitTxt('Voltage-gated עשיר', 88, 7.6)} font-weight="700" fill="var(--danger)">Voltage-gated עשיר</text>
        <text x="64" y="92" text-anchor="middle" ${fitTxt('חסר באקסון:', 88, 7.6)} font-weight="800" fill="var(--danger)">חסר באקסון:</text>
        <text x="64" y="105" text-anchor="middle" ${fitTxt('✗ Rough ER / גולג׳י', 88, 7.3)} font-weight="700" fill="var(--label)">✗ Rough ER / גולג׳י</text>
        <text x="64" y="119" text-anchor="middle" ${fitTxt('✗ ריבוזומים חופשיים', 88, 7.3)} font-weight="700" fill="var(--label)">✗ ריבוזומים חופשיים</text>

        <text x="165" y="157" text-anchor="middle" ${fitTxt('עקב חסר אברוני סינתזה באקסון, קיומו תלוי בהובלה מתמדת מן ה-Soma', 298, 8.0)} font-weight="700" fill="var(--label2)">עקב חסר אברוני סינתזה באקסון, קיומו תלוי בהובלה מתמדת מן ה-Soma</text>
      </svg>
    `;
  },

  physio_ch04_unit2_axonal_transport(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="הובלה אקסונלית מהירה עם קינזין ודינאין מול איטית">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('הובלה אקסונלית על מיקרוטובולים (תלוית ATP + Ca²⁺, Fig. 4.3)', 296, 9.5)} font-weight="800" fill="var(--label2)">הובלה אקסונלית על מיקרוטובולים (תלוית ATP + Ca²⁺, Fig. 4.3)</text>

        <rect x="248" y="34" width="66" height="86" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="281" y="75" text-anchor="middle" ${fitTxt('Soma', 58, 9.5)} font-weight="800" fill="var(--accent)">Soma</text>
        <text x="281" y="90" text-anchor="middle" ${fitTxt('(ייצור)', 58, 7.8)} font-weight="600" fill="var(--label2)">(ייצור)</text>

        <rect x="16" y="34" width="66" height="86" rx="8" fill="var(--tint-warning)" stroke="var(--warning)" stroke-width="1.2"/>
        <text x="49" y="73" text-anchor="middle" ${fitTxt('Terminal', 58, 9.0)} font-weight="800" fill="var(--warning)">Terminal</text>
        <text x="49" y="88" text-anchor="middle" ${fitTxt('סינפסה', 58, 7.8)} font-weight="600" fill="var(--label2)">סינפסה</text>

        <rect x="88" y="34" width="154" height="28" rx="6" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.2"/>
        <text x="165" y="46" text-anchor="middle" ${fitTxt('← אנטרוגרדי מהיר: Kinesin (≤400 mm/day)', 144, 7.6)} font-weight="800" fill="var(--success)">← אנטרוגרדי מהיר: Kinesin (≤400 mm/day)</text>
        <text x="165" y="57" text-anchor="middle" ${fitTxt('שלפוחיות סינפטיות, מיטוכונדריה (≈2.5 ימים לכף הרגל)', 144, 6.9)} font-weight="600" fill="var(--label)">שלפוחיות סינפטיות, מיטוכונדריה (≈2.5 ימים לכף הרגל)</text>

        <line x1="90" y1="68" x2="240" y2="68" stroke="var(--label3)" stroke-width="3" stroke-dasharray="6 3"/>
        <text x="165" y="80" text-anchor="middle" ${fitTxt('מיקרוטובולים · הובלה איטית ≈1 mm/day (חלבונים מסיסים ≈3 שנים)', 148, 7.0)} font-weight="700" fill="var(--label2)">מיקרוטובולים · הובלה איטית ≈1 mm/day (חלבונים מסיסים ≈3 שנים)</text>

        <rect x="88" y="86" width="154" height="34" rx="6" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.2"/>
        <text x="165" y="99" text-anchor="middle" ${fitTxt('רטרוגרדי מהיר: Dynein → (אל הסומה)', 144, 7.6)} font-weight="800" fill="var(--danger)">רטרוגרדי מהיר: Dynein → (אל הסומה)</text>
        <text x="165" y="112" text-anchor="middle" ${fitTxt('מיחזור לליזוזום + ניצול ע״י רעלן הטטנוס', 144, 7.1)} font-weight="700" fill="var(--label)">מיחזור לליזוזום + ניצול ע״י רעלן הטטנוס</text>

        <rect x="16" y="128" width="298" height="32" rx="7" fill="var(--surface2)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="142" text-anchor="middle" ${fitTxt('קליניקה: רעלן Tetanus נע רטרוגרדית באקסון מוטורי לחסימת עיכוב בחוט שדרה', 286, 7.5)} font-weight="700" fill="var(--danger)">קליניקה: רעלן Tetanus נע רטרוגרדית באקסון מוטורי לחסימת עיכוב בחוט שדרה</text>
        <text x="165" y="154" text-anchor="middle" ${fitTxt('נגיף Herpes zoster שוהה ב-DRG וחוזר לעור (שלבקת חוגרת — Shingles)', 286, 7.3)} font-weight="600" fill="var(--label2)">נגיף Herpes zoster שוהה ב-DRG וחוזר לעור (שלבקת חוגרת — Shingles)</text>
      </svg>
    `;
  },

  physio_ch04_unit3_cns_glia(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="תאי גלייה לא-מיאליניים ב-CNS">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('תאי גלייה ב-CNS (פי 4–10 מהנוירונים: 10¹³ מול 10¹², Fig. 4.4)', 298, 9.5)} font-weight="800" fill="var(--label2)">תאי גלייה ב-CNS (פי 4–10 מהנוירונים: 10¹³ מול 10¹², Fig. 4.4)</text>

        <rect x="206" y="30" width="108" height="96" rx="8" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="260" y="45" text-anchor="middle" ${fitTxt('אסטרוציטים (Astrocytes)', 98, 8.2)} font-weight="800" fill="var(--success)">אסטרוציטים (Astrocytes)</text>
        <text x="260" y="59" text-anchor="middle" ${fitTxt('Gap-junction syncytium:', 98, 7.4)} font-weight="700" fill="var(--label)" direction="ltr">Gap-junction syncytium:</text>
        <text x="260" y="72" text-anchor="middle" ${fitTxt('תקין: Spatial buffering K⁺', 98, 7.3)} font-weight="700" fill="var(--success)">תקין: Spatial buffering K⁺</text>
        <text x="260" y="86" text-anchor="middle" ${fitTxt('היפוקסיה (↑20× K⁺):', 98, 7.4)} font-weight="800" fill="var(--danger)">היפוקסיה (↑20× K⁺):</text>
        <text x="260" y="99" text-anchor="middle" ${fitTxt('סימפורטר K⁺-Cl⁻', 98, 7.6)} font-weight="800" fill="var(--danger)">סימפורטר K⁺-Cl⁻</text>
        <text x="260" y="114" text-anchor="middle" ${fitTxt('+ foot processes וצלקת', 98, 7.0)} font-weight="600" fill="var(--label2)">+ foot processes וצלקת</text>

        <rect x="111" y="30" width="89" height="96" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="155" y="45" text-anchor="middle" ${fitTxt('מיקרוגלייה', 82, 8.4)} font-weight="800" fill="var(--accent)">מיקרוגלייה</text>
        <text x="155" y="59" text-anchor="middle" ${fitTxt('מקור אריתרומילואידי', 82, 7.4)} font-weight="700" fill="var(--label)">מקור אריתרומילואידי</text>
        <text x="155" y="75" text-anchor="middle" ${fitTxt('בנזק: פגוציטוזה', 82, 7.6)} font-weight="700" fill="var(--accent)">בנזק: פגוציטוזה</text>
        <text x="155" y="91" text-anchor="middle" ${fitTxt('במוח בריא:', 82, 7.5)} font-weight="800" fill="var(--success)">במוח בריא:</text>
        <text x="155" y="104" text-anchor="middle" ${fitTxt('Synaptic pruning', 82, 7.5)} font-weight="700" fill="var(--label)" direction="ltr">Synaptic pruning</text>
        <text x="155" y="117" text-anchor="middle" ${fitTxt('ופלסטיות סינפטית', 82, 7.2)} font-weight="600" fill="var(--label2)">ופלסטיות סינפטית</text>

        <rect x="16" y="30" width="89" height="96" rx="8" fill="var(--tint-warning)" stroke="var(--warning)" stroke-width="1.3"/>
        <text x="60" y="45" text-anchor="middle" ${fitTxt('תאים אפנדימליים', 82, 8.2)} font-weight="800" fill="var(--warning)">תאים אפנדימליים</text>
        <text x="60" y="61" text-anchor="middle" ${fitTxt('ריפוד חדרי המוח', 82, 7.6)} font-weight="700" fill="var(--label)">ריפוד חדרי המוח</text>
        <text x="60" y="76" text-anchor="middle" ${fitTxt('Choroid plexus:', 82, 7.5)} font-weight="700" fill="var(--warning)" direction="ltr">Choroid plexus:</text>
        <text x="60" y="90" text-anchor="middle" ${fitTxt('הפרשת CSF', 82, 7.6)} font-weight="700" fill="var(--label)">הפרשת CSF</text>
        <text x="60" y="106" text-anchor="middle" ${fitTxt('חילופי דיפוזיה', 82, 7.2)} font-weight="600" fill="var(--label2)">חילופי דיפוזיה</text>
        <text x="60" y="118" text-anchor="middle" ${fitTxt('בין המוח ל-CSF', 82, 7.2)} font-weight="600" fill="var(--label2)">בין המוח ל-CSF</text>

        <rect x="16" y="133" width="298" height="28" rx="7" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1"/>
        <text x="165" y="151" text-anchor="middle" ${fitTxt('קליניקה: נוירונים בוגרים פוסט-מיטוטיים → רוב גידולי המוח במבוגר גליאליים (GBM/Oligo/Ependy)', 288, 7.5)} font-weight="700" fill="var(--danger)">קליניקה: נוירונים בוגרים פוסט-מיטוטיים → רוב גידולי המוח במבוגר גליאליים (GBM/Oligo/Ependy)</text>
      </svg>
    `;
  },

  physio_ch04_unit4_myelin_cns_vs_pns(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="השוואת אוליגודנדרוציט ב-CNS מול תא שוואן ו-Remak bundle ב-PNS">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('מיאלין ואקסונים לא-מיאליניים: CNS מול PNS (Fig. 4.5)', 296, 9.8)} font-weight="800" fill="var(--label2)">מיאלין ואקסונים לא-מיאליניים: CNS מול PNS (Fig. 4.5)</text>

        <rect x="169" y="29" width="145" height="114" rx="9" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="241" y="45" text-anchor="middle" ${fitTxt('CNS: אוליגודנדרוציט', 132, 9.0)} font-weight="800" fill="var(--accent)">CNS: אוליגודנדרוציט</text>
        <line x1="184" y1="68" x2="298" y2="68" stroke="var(--label2)" stroke-width="4" stroke-linecap="round"/>
        <rect x="198" y="62" width="36" height="12" rx="4" fill="var(--accent)" opacity="0.8"/>
        <rect x="246" y="62" width="36" height="12" rx="4" fill="var(--accent)" opacity="0.8"/>
        <line x1="184" y1="90" x2="298" y2="90" stroke="var(--label2)" stroke-width="4" stroke-linecap="round"/>
        <rect x="212" y="84" width="44" height="12" rx="4" fill="var(--accent)" opacity="0.8"/>
        <text x="241" y="110" text-anchor="middle" ${fitTxt('1. ממיילן מספר אקסונים במקביל', 134, 7.6)} font-weight="800" fill="var(--label)">1. ממיילן מספר אקסונים במקביל</text>
        <text x="241" y="124" text-anchor="middle" ${fitTxt('2. לא-מיאליניים: חשופים (Bare)', 134, 7.6)} font-weight="800" fill="var(--danger)">2. לא-מיאליניים: חשופים (Bare)</text>
        <text x="241" y="137" text-anchor="middle" ${fitTxt('(Nodes of Ranvier בין מקטעים)', 134, 7.0)} font-weight="600" fill="var(--label2)">(Nodes of Ranvier בין מקטעים)</text>

        <rect x="16" y="29" width="145" height="114" rx="9" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="88" y="45" text-anchor="middle" ${fitTxt('PNS: תא שוואן + לוויין', 132, 9.0)} font-weight="800" fill="var(--success)">PNS: תא שוואן + לוויין</text>
        <line x1="30" y1="68" x2="146" y2="68" stroke="var(--label2)" stroke-width="4" stroke-linecap="round"/>
        <rect x="52" y="61" width="66" height="14" rx="5" fill="var(--success)" opacity="0.82"/>
        <text x="85" y="71" text-anchor="middle" font-size="7.4" font-weight="800" fill="#fff">1 Schwann = 1 Axon</text>
        <ellipse cx="88" cy="91" rx="22" ry="9" fill="var(--warning)" opacity="0.35" stroke="var(--warning)" stroke-width="1.2"/>
        <circle cx="80" cy="91" r="2.6" fill="var(--label)"/><circle cx="88" cy="91" r="2.6" fill="var(--label)"/><circle cx="96" cy="91" r="2.6" fill="var(--label)"/>
        <text x="88" y="110" text-anchor="middle" ${fitTxt('1. תא שוואן ממיילן אקסון יחיד', 134, 7.6)} font-weight="800" fill="var(--label)">1. תא שוואן ממיילן אקסון יחיד</text>
        <text x="88" y="124" text-anchor="middle" ${fitTxt('2. לא-מיאליניים: Remak bundle', 134, 7.6)} font-weight="800" fill="var(--success)">2. לא-מיאליניים: Remak bundle</text>
        <text x="88" y="137" text-anchor="middle" ${fitTxt('Satellite cells עוטפים סומות בגנגליון', 134, 7.0)} font-weight="600" fill="var(--label2)">Satellite cells עוטפים סומות בגנגליון</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('הליפוף הספירלי של המיאלין מגביל זרם יונים לקשרי רנוויה ומגביר מהירות', 294, 7.8)} font-weight="700" fill="var(--label2)">הליפוף הספירלי של המיאלין מגביל זרם יונים לקשרי רנוויה ומגביר מהירות</text>
      </svg>
    `;
  },

  // ---------------- CHAPTER 5 ----------------
  physio_ch05_unit1_passive_cable(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="מעגל RC מקבילי, קבוע זמן τ וקבוע מרחק λ">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('התגובה הפסיבית: מעגל RC, קבוע הזמן τ וקבוע המרחק λ (Figs. 5.1–5.3)', 296, 9.5)} font-weight="800" fill="var(--label2)">התגובה הפסיבית: מעגל RC, קבוע הזמן τ וקבוע המרחק λ (Figs. 5.1–5.3)</text>

        <rect x="169" y="29" width="145" height="114" rx="9" fill="var(--surface2)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="241" y="44" text-anchor="middle" ${fitTxt('מעגל RC וקבוע הזמן τ', 132, 8.8)} font-weight="800" fill="var(--accent)">מעגל RC וקבוע הזמן τ</text>
        <path d="M185,102 Q204,58 294,56" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
        <line x1="214" y1="56" x2="214" y2="104" stroke="var(--danger)" stroke-width="1.3" stroke-dasharray="3 2"/>
        <circle cx="214" cy="73" r="3.5" fill="var(--danger)"/>
        <text x="258" y="84" text-anchor="middle" ${fitTxt('τ = R × C (63%)', 90, 8.0)} font-weight="800" fill="var(--danger)" direction="ltr">τ = R × C (63%)</text>
        <text x="241" y="118" text-anchor="middle" ${fitTxt('דו-שכבה = C (I ∝ dV/dt)', 132, 7.5)} font-weight="700" fill="var(--label)" direction="ltr">דו-שכבה = C (I ∝ dV/dt)</text>
        <text x="241" y="133" text-anchor="middle" ${fitTxt('תעלות = R · Rin = ΔV/ΔI', 132, 7.5)} font-weight="700" fill="var(--label2)" direction="ltr">תעלות = R · Rin = ΔV/ΔI</text>

        <rect x="16" y="29" width="145" height="114" rx="9" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="88" y="44" text-anchor="middle" ${fitTxt('הולכה אלקטרוטונית ו-λ', 132, 8.8)} font-weight="800" fill="var(--success)">הולכה אלקטרוטונית ו-λ</text>
        <path d="M32,56 Q62,92 146,102" fill="none" stroke="var(--success)" stroke-width="2.5"/>
        <line x1="68" y1="54" x2="68" y2="104" stroke="var(--warning)" stroke-width="1.3" stroke-dasharray="3 2"/>
        <circle cx="68" cy="84" r="3.5" fill="var(--warning)"/>
        <text x="108" y="75" text-anchor="middle" ${fitTxt('λ: 1/e (37%)', 76, 8.0)} font-weight="800" fill="var(--warning)" direction="ltr">λ: 1/e (37%)</text>
        <text x="88" y="118" text-anchor="middle" ${fitTxt('λ = √(rm / ra) · 1–3 mm', 132, 7.8)} font-weight="800" fill="var(--success)" direction="ltr">λ = √(rm / ra) · 1–3 mm</text>
        <text x="88" y="133" text-anchor="middle" ${fitTxt('קוטר d↑ ← ra∝1/d² ↓↓ ← λ↑', 132, 7.4)} font-weight="700" fill="var(--label)">קוטר d↑ ← ra∝1/d² ↓↓ ← λ↑</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('מנגנון אלקטרוטוני דועך במרחק מ״מ בודדים — ומחייב התחדשות פוטנציאל פעולה', 298, 7.7)} font-weight="700" fill="var(--label2)">מנגנון אלקטרוטוני דועך במרחק מ״מ בודדים — ומחייב התחדשות פוטנציאל פעולה</text>
      </svg>
    `;
  },

  physio_ch05_unit2_ap_conductances(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="פוטנציאל הפעולה, מוליכויות gNa ו-gK ותגובה מקומית">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('ספי ה-Local Response ומאפייני פוטנציאל הפעולה (Figs. 5.4, 5.7)', 296, 9.5)} font-weight="800" fill="var(--label2)">ספי ה-Local Response ומאפייני פוטנציאל הפעולה (Figs. 5.4, 5.7)</text>

        <rect x="16" y="29" width="186" height="114" rx="9" fill="var(--surface2)" stroke="var(--sep)" stroke-width="1.2"/>
        <line x1="26" y1="90" x2="194" y2="90" stroke="var(--label3)" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="38" y="86" font-size="7.4" font-weight="700" fill="var(--label2)" direction="ltr">-55 mV (50%)</text>
        <line x1="26" y1="62" x2="194" y2="62" stroke="var(--label3)" stroke-width="0.8" stroke-dasharray="2 3"/>
        <text x="188" y="59" text-anchor="end" font-size="7.4" font-weight="700" fill="var(--danger)" direction="ltr">ENa (+65)</text>
        <path d="M26,104 L52,104 L60,90 L76,38 L92,114 Q118,120 190,104" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
        <path d="M58,104 Q72,70 90,104" fill="none" stroke="var(--danger)" stroke-width="1.8" stroke-dasharray="4 2"/>
        <path d="M72,104 Q92,76 132,104" fill="none" stroke="var(--success)" stroke-width="1.8"/>
        <text x="108" y="42" font-size="7.6" font-weight="800" fill="var(--accent)" direction="ltr">Overshoot (&gt;0)</text>
        <text x="148" y="128" font-size="7.3" font-weight="700" fill="var(--success)">gK · Afterhyperpol</text>
        <text x="58" y="135" font-size="7.2" font-weight="700" fill="var(--danger)">gNa (מהיר וחולף)</text>

        <rect x="208" y="29" width="106" height="114" rx="9" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="261" y="45" text-anchor="middle" ${fitTxt('עקרונות מפתח', 96, 8.6)} font-weight="800" fill="var(--accent)">עקרונות מפתח</text>
        <text x="261" y="60" text-anchor="middle" ${fitTxt('1. Local response:', 96, 7.6)} font-weight="800" fill="var(--label)">1. Local response:</text>
        <text x="261" y="72" text-anchor="middle" ${fitTxt('אקטיבי אך דועך', 96, 7.3)} font-weight="600" fill="var(--label2)">אקטיבי אך דועך</text>
        <text x="261" y="88" text-anchor="middle" ${fitTxt('2. AP: All-or-none', 96, 7.6)} font-weight="800" fill="var(--label)" direction="ltr">2. AP: All-or-none</text>
        <text x="261" y="100" text-anchor="middle" ${fitTxt('ללא דעיכה (1–2ms)', 96, 7.2)} font-weight="600" fill="var(--label2)">ללא דעיכה (1–2ms)</text>
        <text x="261" y="116" text-anchor="middle" ${fitTxt('3. gK/gNa ≠ 0 בשיא', 96, 7.5)} font-weight="800" fill="var(--danger)" direction="ltr">3. gK/gNa ≠ 0 בשיא</text>
        <text x="261" y="131" text-anchor="middle" ${fitTxt('+ זרם קיבולי פעיל', 96, 7.2)} font-weight="700" fill="var(--label)">+ זרם קיבולי פעיל</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('ב-Fig. 5.7 זרם INa יורד לפני שיא המתח · ללא גיוס תעלות K⁺ תלויות-מתח אין Afterhyperpol', 298, 7.5)} font-weight="700" fill="var(--label2)">ב-Fig. 5.7 זרם INa יורד לפני שיא המתח · ללא גיוס תעלות K⁺ תלויות-מתח אין Afterhyperpol</text>
      </svg>
    `;
  },

  physio_ch05_unit3_gates_refractory_toxins(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="שלושת מצבי תעלת הנתרן, תקופות רפרקטוריות ורעלנים">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('שערי Na⁺/K⁺, רעלנים, אקומודציה ותקופות רפרקטוריות (Figs. 5.5–5.6)', 298, 9.4)} font-weight="800" fill="var(--label2)">שערי Na⁺/K⁺, רעלנים, אקומודציה ותקופות רפרקטוריות (Figs. 5.5–5.6)</text>

        <rect x="220" y="32" width="90" height="44" rx="7" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.2"/>
        <text x="265" y="48" text-anchor="middle" ${fitTxt('Closed (זמין)', 82, 8.3)} font-weight="800" fill="var(--success)">Closed (זמין)</text>
        <text x="265" y="63" text-anchor="middle" ${fitTxt('הפעלה סגור · אינאק׳ פתוח', 82, 7.0)} font-weight="600" fill="var(--label)">הפעלה סגור · אינאק׳ פתוח</text>

        <rect x="118" y="32" width="90" height="44" rx="7" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="163" y="48" text-anchor="middle" ${fitTxt('Open (פתוח)', 82, 8.3)} font-weight="800" fill="var(--accent)">Open (פתוח)</text>
        <text x="163" y="64" text-anchor="middle" ${fitTxt('TTX/Saxitoxin מבחוץ ✗', 84, 7.0)} font-weight="800" fill="var(--danger)">TTX/Saxitoxin מבחוץ ✗</text>

        <rect x="16" y="32" width="90" height="44" rx="7" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.2"/>
        <text x="61" y="48" text-anchor="middle" ${fitTxt('Inactivated (נעול)', 82, 8.3)} font-weight="800" fill="var(--danger)">Inactivated (נעול)</text>
        <text x="61" y="64" text-anchor="middle" ${fitTxt('נפתח רק ברפולריזציה!', 84, 7.0)} font-weight="800" fill="var(--danger)">נפתח רק ברפולריזציה!</text>

        <line x1="219" y1="54" x2="209" y2="54" stroke="var(--label2)" stroke-width="2"/>
        <line x1="117" y1="54" x2="107" y2="54" stroke="var(--label2)" stroke-width="2"/>

        <rect x="16" y="84" width="144" height="58" rx="8" fill="var(--surface2)" stroke="var(--warning)" stroke-width="1.2"/>
        <text x="88" y="99" text-anchor="middle" ${fitTxt('תעלת K⁺ + TEA⁺', 132, 8.3)} font-weight="800" fill="var(--warning)">תעלת K⁺ + TEA⁺</text>
        <text x="88" y="113" text-anchor="middle" ${fitTxt('שער יחיד (בלי אינאקטיבציה)', 134, 7.4)} font-weight="700" fill="var(--label)">שער יחיד (בלי אינאקטיבציה)</text>
        <text x="88" y="128" text-anchor="middle" ${fitTxt('TEA⁺ חוסם מבפנים (ציטופלזמה)', 134, 7.3)} font-weight="800" fill="var(--danger)">TEA⁺ חוסם מבפנים (ציטופלזמה)</text>

        <rect x="168" y="84" width="146" height="58" rx="8" fill="var(--surface2)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="241" y="99" text-anchor="middle" ${fitTxt('אקומודציה ורפרקטוריות', 136, 8.2)} font-weight="800" fill="var(--accent)">אקומודציה ורפרקטוריות</text>
        <text x="241" y="113" text-anchor="middle" ${fitTxt('מוחלטת: Na⁺ ב-Inactivated', 136, 7.3)} font-weight="700" fill="var(--danger)">מוחלטת: Na⁺ ב-Inactivated</text>
        <text x="241" y="127" text-anchor="middle" ${fitTxt('יחסית: gK↑ + פחות Closed', 136, 7.3)} font-weight="700" fill="var(--label)">יחסית: gK↑ + פחות Closed</text>
        <text x="241" y="138" text-anchor="middle" ${fitTxt('היפרקלמי תקופתי ← נעילת Na⁺', 136, 6.8)} font-weight="600" fill="var(--label2)">היפרקלמי תקופתי ← נעילת Na⁺</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('סלקטיביות ב-Selectivity filter לפי התאמת דה-הידרציה לרדיוס מעטפת המים', 298, 7.7)} font-weight="700" fill="var(--label2)">סלקטיביות ב-Selectivity filter לפי התאמת דה-הידרציה לרדיוס מעטפת המים</text>
      </svg>
    `;
  },

  physio_ch05_unit4_saltatory_and_fibers(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="הולכה קפיצית במיאלין וטבלת סיבים 5.1">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('הולכה, מיאלין (Saltatory Conduction) וסיווג סיבים (Table 5.1)', 296, 9.5)} font-weight="800" fill="var(--label2)">הולכה, מיאלין (Saltatory Conduction) וסיווג סיבים (Table 5.1)</text>

        <rect x="16" y="29" width="298" height="58" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.2"/>
        <line x1="28" y1="57" x2="302" y2="57" stroke="var(--label2)" stroke-width="4"/>
        <rect x="44" y="49" width="70" height="15" rx="5" fill="var(--accent)" opacity="0.85"/>
        <rect x="130" y="49" width="70" height="15" rx="5" fill="var(--accent)" opacity="0.85"/>
        <rect x="216" y="49" width="70" height="15" rx="5" fill="var(--accent)" opacity="0.85"/>
        <path d="M122,48 Q165,40 208,48" fill="none" stroke="var(--danger)" stroke-width="2" stroke-dasharray="3 2"/>
        <text x="165" y="37" text-anchor="middle" ${fitTxt('Saltatory ~20 µsec/node (0.3–2 mm)', 190, 7.4)} font-weight="800" fill="var(--danger)" direction="ltr">Saltatory ~20 µsec/node (0.3–2 mm)</text>
        <text x="165" y="79" text-anchor="middle" ${fitTxt('מיאלין (מעל 100 שכבות): rm ↑↑ · C ↓↓ · Na⁺ ב-Node · K⁺ ב-Paranode (חוסך ATP)', 286, 7.4)} font-weight="800" fill="var(--label)">מיאלין (מעל 100 שכבות): rm ↑↑ · C ↓↓ · Na⁺ ב-Node · K⁺ ב-Paranode (חוסך ATP)</text>

        <rect x="169" y="94" width="145" height="48" rx="7" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.2"/>
        <text x="241" y="108" text-anchor="middle" ${fitTxt('מהירות וחד-כיווניות', 132, 8.1)} font-weight="800" fill="var(--success)">מהירות וחד-כיווניות</text>
        <text x="241" y="121" text-anchor="middle" ${fitTxt('10 µm מיאליני = 50 m/s', 132, 7.6)} font-weight="800" fill="var(--label)">10 µm מיאליני = 50 m/s</text>
        <text x="241" y="134" text-anchor="middle" ${fitTxt('(דיונון 500 µm חשוף = 20 m/s)', 132, 7.1)} font-weight="600" fill="var(--label2)">(דיונון 500 µm חשוף = 20 m/s)</text>

        <rect x="16" y="94" width="145" height="48" rx="7" fill="var(--surface2)" stroke="var(--warning)" stroke-width="1.2"/>
        <text x="88" y="108" text-anchor="middle" ${fitTxt('Table 5.1 & דמיאלינציה', 132, 8.0)} font-weight="800" fill="var(--warning)">Table 5.1 &amp; דמיאלינציה</text>
        <text x="88" y="121" text-anchor="middle" ${fitTxt('Aα(Ia) 80–120 · C 0.5–2 m/s', 132, 7.3)} font-weight="700" fill="var(--label)" direction="ltr">Aα(Ia) 80–120 · C 0.5–2 m/s</text>
        <text x="88" y="134" text-anchor="middle" ${fitTxt('MS/סוכרת: λ ↓ → כשל הולכה', 132, 7.2)} font-weight="700" fill="var(--danger)">MS/סוכרת: λ ↓ → כשל הולכה</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('חד-כיווניות מאינאקטיבציה · Backpropagation דנדריטי (פירמידל ✓, Purkinje ✗)', 298, 7.6)} font-weight="700" fill="var(--label2)">חד-כיווניות מאינאקטיבציה · Backpropagation דנדריטי (פירמידל ✓, Purkinje ✗)</text>
      </svg>
    `;
  },

  physio_ch05_unit5_sensory_transduction(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="שלושה מודלי התמרה חושית והמרה בקולטן עורי מול דו-תאי">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('התמרה חושית (Figs. 5.13–5.14) — עד סף האפרנט (ללא Coding)', 296, 9.4)} font-weight="800" fill="var(--label2)">התמרה חושית (Figs. 5.13–5.14) — עד סף האפרנט (ללא Coding)</text>

        <rect x="218" y="30" width="96" height="66" rx="8" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.2"/>
        <text x="266" y="45" text-anchor="middle" ${fitTxt('כימורצפטור', 88, 8.2)} font-weight="800" fill="var(--success)">כימורצפטור</text>
        <text x="266" y="59" text-anchor="middle" ${fitTxt('טעם / ריח', 88, 7.4)} font-weight="600" fill="var(--label2)">טעם / ריח</text>
        <text x="266" y="73" text-anchor="middle" ${fitTxt('קישור → פתיחת תעלה', 88, 7.2)} font-weight="700" fill="var(--label)">קישור → פתיחת תעלה</text>
        <text x="266" y="88" text-anchor="middle" ${fitTxt('דפולריזציה ↑', 88, 8.0)} font-weight="800" fill="var(--success)">דפולריזציה ↑</text>

        <rect x="117" y="30" width="95" height="66" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="164" y="45" text-anchor="middle" ${fitTxt('מכנורצפטור', 86, 8.2)} font-weight="800" fill="var(--accent)">מכנורצפטור</text>
        <text x="164" y="59" text-anchor="middle" ${fitTxt('עור / מתיחה', 86, 7.4)} font-weight="600" fill="var(--label2)">עור / מתיחה</text>
        <text x="164" y="73" text-anchor="middle" ${fitTxt('כוח → פתיחת תעלה', 86, 7.2)} font-weight="700" fill="var(--label)">כוח → פתיחת תעלה</text>
        <text x="164" y="88" text-anchor="middle" ${fitTxt('דפולריזציה ↑', 86, 8.0)} font-weight="800" fill="var(--accent)">דפולריזציה ↑</text>

        <rect x="16" y="30" width="95" height="66" rx="8" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.3"/>
        <text x="63" y="45" text-anchor="middle" ${fitTxt('פוטורצפטור ★', 86, 8.2)} font-weight="800" fill="var(--danger)">פוטורצפטור ★</text>
        <text x="63" y="59" text-anchor="middle" ${fitTxt('פתוח בחושך (Dark I)', 86, 7.2)} font-weight="700" fill="var(--label)">פתוח בחושך (Dark I)</text>
        <text x="63" y="73" text-anchor="middle" ${fitTxt('אור+שליח שני → סגירה', 86, 7.0)} font-weight="700" fill="var(--danger)">אור+שליח שני → סגירה</text>
        <text x="63" y="88" text-anchor="middle" ${fitTxt('היפרפולריזציה ↓', 86, 8.0)} font-weight="800" fill="var(--danger)">היפרפולריזציה ↓</text>

        <rect x="16" y="103" width="298" height="39" rx="8" fill="var(--surface2)" stroke="var(--sep)" stroke-width="1.1"/>
        <text x="165" y="118" text-anchor="middle" ${fitTxt('חד-תאי (Fig. 5.14 עור): זרם מדפלר ← קשר רנוויה הראשון יורה פוטנציאל פעולה', 286, 7.7)} font-weight="800" fill="var(--label)">חד-תאי (Fig. 5.14 עור): זרם מדפלר ← קשר רנוויה הראשון יורה פוטנציאל פעולה</text>
        <text x="165" y="133" text-anchor="middle" ${fitTxt('דו-תאי (שבלול האוזן): תא שיער מתמיר → סינפסה כימית → אפרנט ראשוני יורה', 286, 7.6)} font-weight="700" fill="var(--label2)">דו-תאי (שבלול האוזן): תא שיער מתמיר → סינפסה כימית → אפרנט ראשוני יורה</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('סף הגירוי = הגירוי החלש ביותר שמזוהה מהימנות (לאדם אין חישה חשמלית/מגנטית)', 296, 7.6)} font-weight="700" fill="var(--label3)">סף הגירוי = הגירוי החלש ביותר שמזוהה מהימנות (לאדם אין חישה חשמלית/מגנטית)</text>
      </svg>
    `;
  },

  // ---------------- CHAPTER 6 ----------------
  physio_ch06_unit1_electrical_synapses(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="סינפסה חשמלית ומבנה Connexon ו-Connexin 36">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('סינפסה חשמלית (Gap Junction, Fig. 6.1): דו-כיווניות וסינון', 296, 9.6)} font-weight="800" fill="var(--label2)">סינפסה חשמלית (Gap Junction, Fig. 6.1): דו-כיווניות וסינון</text>

        <rect x="20" y="33" width="124" height="72" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="82" y="54" text-anchor="middle" ${fitTxt('תא ב׳', 110, 9.2)} font-weight="800" fill="var(--accent)">תא ב׳</text>
        <text x="82" y="72" text-anchor="middle" ${fitTxt('Connexon (6 יחידות)', 114, 7.7)} font-weight="700" fill="var(--label)" direction="ltr">Connexon (6 יחידות)</text>
        <text x="82" y="88" text-anchor="middle" ${fitTxt('Connexin 36 (CNS בוגר)', 114, 7.4)} font-weight="700" fill="var(--accent)" direction="ltr">Connexin 36 (CNS בוגר)</text>

        <rect x="186" y="33" width="124" height="72" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="248" y="54" text-anchor="middle" ${fitTxt('תא א׳', 110, 9.2)} font-weight="800" fill="var(--accent)">תא א׳</text>
        <text x="248" y="72" text-anchor="middle" ${fitTxt('Connexon (הקסמר)', 114, 7.7)} font-weight="700" fill="var(--label)" direction="ltr">Connexon (הקסמר)</text>
        <text x="248" y="88" text-anchor="middle" ${fitTxt('(+ משפחת Pannexins)', 114, 7.2)} font-weight="600" fill="var(--label2)" direction="ltr">(+ משפחת Pannexins)</text>

        <rect x="142" y="57" width="46" height="22" rx="4" fill="var(--success)"/>
        <text x="165" y="71" text-anchor="middle" font-size="8.0" font-weight="800" fill="#fff" direction="ltr">↔ 1–2nm</text>
        <text x="165" y="47" text-anchor="middle" ${fitTxt('חריץ ~3nm', 52, 7.4)} font-weight="800" fill="var(--warning)">חריץ ~3nm</text>
        <text x="165" y="95" text-anchor="middle" ${fitTxt('≤1 kDa', 50, 7.6)} font-weight="800" fill="var(--success)" direction="ltr">≤1 kDa</text>

        <rect x="18" y="112" width="294" height="48" rx="8" fill="var(--surface2)" stroke="var(--sep)" stroke-width="1.1"/>
        <text x="165" y="127" text-anchor="middle" ${fitTxt('תכונות: מהיר מאוד (אפס השהיה) · דו-כיווני · Low-pass filter (אות איטי עובר טוב מ-Spike)', 282, 7.6)} font-weight="800" fill="var(--label)">תכונות: מהיר מאוד (אפס השהיה) · דו-כיווני · Low-pass filter (אות איטי עובר טוב מ-Spike)</text>
        <text x="165" y="141" text-anchor="middle" ${fitTxt('תפקוד: סנכרון רשתות (Inferior olive) ואינטרנוירונים · מווסת ע״י מתח, pH, Ca²⁺ ו-GPCR', 282, 7.3)} font-weight="700" fill="var(--label2)">תפקוד: סנכרון רשתות (Inferior olive) ואינטרנוירונים · מווסת ע״י מתח, pH, Ca²⁺ ו-GPCR</text>
      </svg>
    `;
  },

  physio_ch06_unit2_suppression_quantal(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="פוטנציאל הדיכוי וזרם הזנב ושחרור קוונטי mEPP">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('Suppression Potential (Fig. 6.4) ושחרור קוונטי (Fig. 6.5)', 296, 9.6)} font-weight="800" fill="var(--label2)">Suppression Potential (Fig. 6.4) ושחרור קוונטי (Fig. 6.5)</text>

        <rect x="169" y="29" width="145" height="114" rx="9" fill="var(--surface2)" stroke="var(--danger)" stroke-width="1.3"/>
        <text x="241" y="44" text-anchor="middle" ${fitTxt('ניסוי Suppression (ECa)', 132, 8.6)} font-weight="800" fill="var(--danger)">ניסוי Suppression (ECa)</text>
        <polyline points="184,78 202,78 202,52 248,52 248,78 298,78" fill="none" stroke="var(--accent)" stroke-width="2"/>
        <polyline points="184,92 248,92 252,126 266,94 298,92" fill="none" stroke="var(--danger)" stroke-width="2.2"/>
        <text x="225" y="64" text-anchor="middle" font-size="7.2" font-weight="700" fill="var(--accent)">V = ECa</text>
        <text x="225" y="106" text-anchor="middle" font-size="7.1" font-weight="700" fill="var(--label2)">0 כניסה בזמן הדחף</text>
        <text x="275" y="128" text-anchor="middle" ${fitTxt('Tail Ca²⁺ ↑', 58, 7.6)} font-weight="800" fill="var(--danger)" direction="ltr">Tail Ca²⁺ ↑</text>
        <text x="241" y="139" text-anchor="middle" ${fitTxt('סגירה איטית ← זינוק שחרור', 132, 7.0)} font-weight="700" fill="var(--label)">סגירה איטית ← זינוק שחרור</text>

        <rect x="16" y="29" width="145" height="114" rx="9" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="88" y="44" text-anchor="middle" ${fitTxt('קוונטות mEPP (ב-Ca²⁺ נמוך)', 132, 8.4)} font-weight="800" fill="var(--success)">קוונטות mEPP (ב-Ca²⁺ נמוך)</text>
        <rect x="30" y="96" width="18" height="14" rx="2" fill="var(--label3)"/>
        <rect x="56" y="72" width="18" height="38" rx="2" fill="var(--success)"/>
        <rect x="82" y="80" width="18" height="30" rx="2" fill="var(--success)"/>
        <rect x="108" y="92" width="18" height="18" rx="2" fill="var(--success)"/>
        <text x="39" y="120" text-anchor="middle" font-size="7.2" fill="var(--label2)">0×</text>
        <text x="65" y="120" text-anchor="middle" font-size="7.2" fill="var(--success)" font-weight="800">1×</text>
        <text x="91" y="120" text-anchor="middle" font-size="7.2" fill="var(--success)" font-weight="800">2×</text>
        <text x="117" y="120" text-anchor="middle" font-size="7.2" fill="var(--success)" font-weight="800">3×</text>
        <text x="88" y="134" text-anchor="middle" ${fitTxt('1 mEPP = שלפוחית (~10,000 ACh)', 134, 7.2)} font-weight="700" fill="var(--label)">1 mEPP = שלפוחית (~10,000 ACh)</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('חריץ ~20 nm · Table 6.1: קלאסי (טרמינל, שקופה) מול פפטידי (Soma, צפופה)', 298, 7.5)} font-weight="700" fill="var(--label2)">חריץ ~20 nm · Table 6.1: קלאסי (טרמינל, שקופה) מול פפטידי (Soma, צפופה)</text>
      </svg>
    `;
  },

  physio_ch06_unit3_snare_and_recycling(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="איחוי שלפוחיות SNARE ו-Synaptotagmin ומיחזור Clathrin מול Kiss-and-run">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('מנגנון האיחוי (SNAREs + Synaptotagmin) ומיחזור שלפוחיות (Fig. 6.6)', 298, 9.4)} font-weight="800" fill="var(--label2)">מנגנון האיחוי (SNAREs + Synaptotagmin) ומיחזור שלפוחיות (Fig. 6.6)</text>

        <rect x="169" y="29" width="145" height="114" rx="9" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="241" y="45" text-anchor="middle" ${fitTxt('רוכסן SNARE + חיישן Ca²⁺', 134, 8.4)} font-weight="800" fill="var(--accent)">רוכסן SNARE + חיישן Ca²⁺</text>
        <text x="241" y="61" text-anchor="middle" ${fitTxt('Active zone (Dock → Prime)', 132, 7.5)} font-weight="700" fill="var(--label)" direction="ltr">Active zone (Dock → Prime)</text>
        <text x="241" y="76" text-anchor="middle" ${fitTxt('v-SNARE: Synaptobrevin', 132, 7.6)} font-weight="700" fill="var(--success)" direction="ltr">v-SNARE: Synaptobrevin</text>
        <text x="241" y="90" text-anchor="middle" ${fitTxt('t-SNARE: Syntaxin + SNAP-25', 134, 7.4)} font-weight="700" fill="var(--success)" direction="ltr">t-SNARE: Syntaxin + SNAP-25</text>
        <text x="241" y="104" text-anchor="middle" ${fitTxt('+ SM · יעד לרעלני Botulinum', 134, 7.1)} font-weight="700" fill="var(--danger)">+ SM · יעד לרעלני Botulinum</text>
        <text x="241" y="121" text-anchor="middle" ${fitTxt('Synaptotagmin (חיישן Ca²⁺)', 132, 7.8)} font-weight="800" fill="var(--accent)">Synaptotagmin (חיישן Ca²⁺)</text>
        <text x="241" y="135" text-anchor="middle" ${fitTxt('מתחם 2 · Microdomain (~0.2 ms)', 134, 7.1)} font-weight="700" fill="var(--label)">מתחם 2 · Microdomain (~0.2 ms)</text>

        <rect x="16" y="29" width="145" height="114" rx="9" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="88" y="45" text-anchor="middle" ${fitTxt('שני מסלולי מיחזור (Fig. 6.6)', 134, 8.4)} font-weight="800" fill="var(--success)">שני מסלולי מיחזור (Fig. 6.6)</text>
        <rect x="24" y="54" width="129" height="38" rx="6" fill="var(--tint-warning)"/>
        <text x="88" y="69" text-anchor="middle" ${fitTxt('1. Clathrin-coated pits', 120, 7.8)} font-weight="800" fill="var(--warning)" direction="ltr">1. Clathrin-coated pits</text>
        <text x="88" y="83" text-anchor="middle" ${fitTxt('קריסה לממברנה → אנדוציטוזה', 122, 7.1)} font-weight="600" fill="var(--label)">קריסה לממברנה → אנדוציטוזה</text>
        <rect x="24" y="97" width="129" height="40" rx="6" fill="var(--tint-success)"/>
        <text x="88" y="112" text-anchor="middle" ${fitTxt('2. Kiss-and-run (מהיר ✓)', 122, 7.8)} font-weight="800" fill="var(--success)">2. Kiss-and-run (מהיר ✓)</text>
        <text x="88" y="125" text-anchor="middle" ${fitTxt('נקבובית רגעית ללא קריסה', 122, 7.2)} font-weight="700" fill="var(--label)">נקבובית רגעית ללא קריסה</text>
        <text x="88" y="135" text-anchor="middle" ${fitTxt('זהות שמורה עד ~1000 Hz', 122, 6.8)} font-weight="600" fill="var(--label2)">זהות שמורה עד ~1000 Hz</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('חלבוני SNARE אינם קושרים Ca²⁺ — תפקיד חיישן הסידן המהיר שמור ל-Synaptotagmin', 298, 7.6)} font-weight="700" fill="var(--label2)">חלבוני SNARE אינם קושרים Ca²⁺ — תפקיד חיישן הסידן המהיר שמור ל-Synaptotagmin</text>
      </svg>
    `;
  },

  physio_ch06_unit4_psp_reversal_safety(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="משוואה 6.1, פוטנציאל היפוך ומקדם ביטחון ב-NMJ">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('EPSP vs IPSP, פוטנציאל היפוך (Eq. 6.1) ומקדם ביטחון (Fig. 6.7)', 298, 9.4)} font-weight="800" fill="var(--label2)">EPSP vs IPSP, פוטנציאל היפוך (Eq. 6.1) ומקדם ביטחון (Fig. 6.7)</text>

        <rect x="218" y="29" width="96" height="114" rx="8" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.2"/>
        <text x="266" y="45" text-anchor="middle" ${fitTxt('EPSP (קטיוני)', 88, 8.4)} font-weight="800" fill="var(--success)">EPSP (קטיוני)</text>
        <text x="266" y="60" text-anchor="middle" ${fitTxt('Ix = gx(Vm − Ex)', 88, 7.6)} font-weight="800" fill="var(--label)" direction="ltr">Ix = gx(Vm − Ex)</text>
        <text x="266" y="75" text-anchor="middle" ${fitTxt('Na⁺ + K⁺ → Erev ~0mV', 88, 7.4)} font-weight="700" fill="var(--success)">Na⁺ + K⁺ → Erev ~0mV</text>
        <text x="266" y="90" text-anchor="middle" ${fitTxt('EPSC: 1–2ms (עד השיא)', 88, 7.1)} font-weight="600" fill="var(--label2)">EPSC: 1–2ms (עד השיא)</text>
        <text x="266" y="104" text-anchor="middle" ${fitTxt('זנב RC ממושך לסיכום', 88, 7.1)} font-weight="600" fill="var(--label2)">זנב RC ממושך לסיכום</text>
        <text x="266" y="121" text-anchor="middle" ${fitTxt('היפוך = הוכחת ליגנד', 88, 7.2)} font-weight="800" fill="var(--accent)">היפוך = הוכחת ליגנד</text>

        <rect x="117" y="29" width="95" height="114" rx="8" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.2"/>
        <text x="164" y="45" text-anchor="middle" ${fitTxt('IPSP (Cl⁻ / K⁺)', 86, 8.4)} font-weight="800" fill="var(--danger)">IPSP (Cl⁻ / K⁺)</text>
        <line x1="126" y1="62" x2="202" y2="62" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="164" y="58" text-anchor="middle" font-size="7.1" font-weight="700" fill="var(--danger)">סף AP (-55 mV)</text>
        <text x="164" y="78" text-anchor="middle" ${fitTxt('Erev שלילי מהסף!', 86, 7.8)} font-weight="800" fill="var(--label)">Erev שלילי מהסף!</text>
        <text x="164" y="94" text-anchor="middle" ${fitTxt('עשוי אף לדפלר קלות', 86, 7.3)} font-weight="700" fill="var(--danger)">עשוי אף לדפלר קלות</text>
        <text x="164" y="109" text-anchor="middle" ${fitTxt('אך תמיד מוריד', 86, 7.4)} font-weight="700" fill="var(--label)">אך תמיד מוריד</text>
        <text x="164" y="123" text-anchor="middle" ${fitTxt('הסתברות ירי (Shunt)', 86, 7.4)} font-weight="800" fill="var(--label)">הסתברות ירי (Shunt)</text>

        <rect x="16" y="29" width="95" height="114" rx="8" fill="var(--surface2)" stroke="var(--warning)" stroke-width="1.2"/>
        <text x="63" y="45" text-anchor="middle" ${fitTxt('מקדם ביטחון NMJ', 86, 8.2)} font-weight="800" fill="var(--warning)">מקדם ביטחון NMJ</text>
        <text x="63" y="65" text-anchor="middle" ${fitTxt('תקין: מעל 1 (EPP ≫ סף)', 86, 7.4)} font-weight="800" fill="var(--success)">תקין: מעל 1 (EPP ≫ סף)</text>
        <text x="63" y="82" text-anchor="middle" ${fitTxt('ירי בטוח בכל דחף', 86, 7.2)} font-weight="600" fill="var(--label2)">ירי בטוח בכל דחף</text>
        <line x1="26" y1="93" x2="100" y2="93" stroke="var(--sep)"/>
        <text x="63" y="108" text-anchor="middle" ${fitTxt('MG & LEMS:', 86, 7.8)} font-weight="800" fill="var(--danger)" direction="ltr">MG &amp; LEMS:</text>
        <text x="63" y="122" text-anchor="middle" ${fitTxt('מקדם ביטחון מתחת ל-1', 86, 7.3)} font-weight="800" fill="var(--danger)">מקדם ביטחון מתחת ל-1</text>
        <text x="63" y="135" text-anchor="middle" ${fitTxt('כשל ירי וחולשה', 86, 7.2)} font-weight="600" fill="var(--label2)">כשל ירי וחולשה</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('כל היפרפולריזציה היא IPSP · מנוחה ← EPSP תמיד מדפלר · NMDA מבוקר ליגנד + מתח', 298, 7.5)} font-weight="700" fill="var(--label2)">כל היפרפולריזציה היא IPSP · מנוחה ← EPSP תמיד מדפלר · NMDA מבוקר ליגנד + מתח</text>
      </svg>
    `;
  },

  physio_ch06_unit5_integration_and_plasticity(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="אינטגרציה סינפטית ופלסטיות קצרה וארוכה">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('אינטגרציה סינפטית (Fig. 6.8) ופלסטיות קצרה/ארוכה (Figs. 6.9–6.10)', 298, 9.2)} font-weight="800" fill="var(--label2)">אינטגרציה סינפטית (Fig. 6.8) ופלסטיות קצרה/ארוכה (Figs. 6.9–6.10)</text>

        <rect x="218" y="29" width="96" height="114" rx="8" fill="var(--surface2)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="266" y="44" text-anchor="middle" ${fitTxt('אינטגרציה דנדריטית', 88, 8.0)} font-weight="800" fill="var(--accent)">אינטגרציה דנדריטית</text>
        <text x="266" y="59" text-anchor="middle" ${fitTxt('פרוקסימלי חזק מדיסטלי', 88, 7.3)} font-weight="700" fill="var(--label)">פרוקסימלי חזק מדיסטלי</text>
        <text x="266" y="73" text-anchor="middle" ${fitTxt('Temporal (<10 ms)', 88, 7.2)} font-weight="700" fill="var(--success)" direction="ltr">Temporal (&lt;10 ms)</text>
        <text x="266" y="87" text-anchor="middle" ${fitTxt('Spatial 1+3: ליניארי', 88, 7.1)} font-weight="600" fill="var(--label)">Spatial 1+3: ליניארי</text>
        <text x="266" y="101" text-anchor="middle" ${fitTxt('Shunt 2+4: תת-ליניארי', 88, 7.1)} font-weight="800" fill="var(--warning)">Shunt 2+4: תת-ליניארי</text>
        <text x="266" y="116" text-anchor="middle" ${fitTxt('IPSP → דה-אינאקטיבציה', 88, 6.9)} font-weight="700" fill="var(--danger)">IPSP → דה-אינאקטיבציה</text>
        <text x="266" y="128" text-anchor="middle" ${fitTxt('של Ca²⁺ (ירי ריבאונד)', 88, 6.9)} font-weight="700" fill="var(--danger)">של Ca²⁺ (ירי ריבאונד)</text>

        <rect x="117" y="29" width="95" height="114" rx="8" fill="var(--tint-warning)" stroke="var(--warning)" stroke-width="1.2"/>
        <text x="164" y="44" text-anchor="middle" ${fitTxt('קצר-טווח ועיכוב אקסון', 86, 7.9)} font-weight="800" fill="var(--warning)">קצר-טווח ועיכוב אקסון</text>
        <text x="164" y="60" text-anchor="middle" ${fitTxt('PPF (~20 ms) & PTP', 86, 7.4)} font-weight="800" fill="var(--label)" direction="ltr">PPF (~20 ms) &amp; PTP</text>
        <text x="164" y="73" text-anchor="middle" ${fitTxt('Residual Ca²⁺ פרסינפטי', 86, 7.1)} font-weight="700" fill="var(--success)">Residual Ca²⁺ פרסינפטי</text>
        <text x="164" y="88" text-anchor="middle" ${fitTxt('דיכוי: דלדול שלפוחיות', 86, 7.0)} font-weight="600" fill="var(--label2)">דיכוי: דלדול שלפוחיות</text>
        <text x="164" y="104" text-anchor="middle" ${fitTxt('GABAA פרסינפטי:', 86, 7.4)} font-weight="800" fill="var(--danger)">GABAA פרסינפטי:</text>
        <text x="164" y="117" text-anchor="middle" ${fitTxt('יציאת Cl⁻ ← דפול׳ קלה', 86, 7.0)} font-weight="700" fill="var(--label)">יציאת Cl⁻ ← דפול׳ קלה</text>
        <text x="164" y="130" text-anchor="middle" ${fitTxt('Shunt + Na⁺ inact ← ↓Ca²⁺', 86, 6.9)} font-weight="800" fill="var(--danger)">Shunt + Na⁺ inact ← ↓Ca²⁺</text>

        <rect x="16" y="29" width="95" height="114" rx="8" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.2"/>
        <text x="63" y="44" text-anchor="middle" ${fitTxt('LTP ארוך-טווח', 86, 8.2)} font-weight="800" fill="var(--success)">LTP ארוך-טווח</text>
        <text x="63" y="61" text-anchor="middle" ${fitTxt('בעיקר פוסט-סינפטי!', 86, 7.5)} font-weight="800" fill="var(--label)">בעיקר פוסט-סינפטי!</text>
        <text x="63" y="77" text-anchor="middle" ${fitTxt('NMDA ← Ca²⁺ פנימה', 86, 7.4)} font-weight="700" fill="var(--success)">NMDA ← Ca²⁺ פנימה</text>
        <text x="63" y="92" text-anchor="middle" ${fitTxt('↓ CaMKII אקטיבציה', 86, 7.4)} font-weight="800" fill="var(--accent)">↓ CaMKII אקטיבציה</text>
        <text x="63" y="107" text-anchor="middle" ${fitTxt('↓ החדרת AMPA ↑', 86, 7.5)} font-weight="800" fill="var(--success)">↓ החדרת AMPA ↑</text>
        <text x="63" y="123" text-anchor="middle" ${fitTxt('+ גידול Spines וסינפסות', 86, 7.0)} font-weight="700" fill="var(--label2)">+ גידול Spines וסינפסות</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('PPF = הגברת הקוונטות של PSP בודד עוקב · NMDA כפול-שער · LTP נמשך ימים–שבועות', 298, 7.5)} font-weight="700" fill="var(--label2)">PPF = הגברת הקוונטות של PSP בודד עוקב · NMDA כפול-שער · LTP נמשך ימים–שבועות</text>
      </svg>
    `;
  },

  // ---------------- CHAPTER 12 ----------------
  physio_ch12_unit1_sarcomere_and_force(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="סרקומר שריר השלד והעברת כוח אורכית ורוחבית">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('ארגון הסרקומר (2 µm) והעברת הכוח האורכית/הרוחבית (Figs. 12.3–12.4)', 298, 9.4)} font-weight="800" fill="var(--label2)">ארגון הסרקומר (2 µm) והעברת הכוח האורכית/הרוחבית (Figs. 12.3–12.4)</text>

        <rect x="18" y="29" width="294" height="68" rx="8" fill="var(--surface2)" stroke="var(--sep)" stroke-width="1.2"/>
        <line x1="34" y1="38" x2="34" y2="80" stroke="var(--accent)" stroke-width="3"/>
        <line x1="296" y1="38" x2="296" y2="80" stroke="var(--accent)" stroke-width="3"/>
        <line x1="165" y1="40" x2="165" y2="78" stroke="var(--warning)" stroke-width="2" stroke-dasharray="3 2"/>
        <line x1="34" y1="48" x2="132" y2="48" stroke="var(--success)" stroke-width="2.2"/>
        <line x1="34" y1="70" x2="132" y2="70" stroke="var(--success)" stroke-width="2.2"/>
        <line x1="198" y1="48" x2="296" y2="48" stroke="var(--success)" stroke-width="2.2"/>
        <line x1="198" y1="70" x2="296" y2="70" stroke="var(--success)" stroke-width="2.2"/>
        <line x1="88" y1="59" x2="242" y2="59" stroke="var(--danger)" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="34" y1="59" x2="88" y2="59" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="2 2"/>
        <line x1="242" y1="59" x2="296" y2="59" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="2 2"/>
        <text x="34" y="91" text-anchor="middle" font-size="7.4" font-weight="800" fill="var(--accent)">Z</text>
        <text x="61" y="91" text-anchor="middle" font-size="7.3" font-weight="700" fill="var(--success)">I (אקטין)</text>
        <text x="165" y="91" text-anchor="middle" font-size="7.4" font-weight="800" fill="var(--danger)">A (מיוזין · H במרכז · M) · 6:1 הקסגונלי</text>
        <text x="296" y="91" text-anchor="middle" font-size="7.4" font-weight="800" fill="var(--accent)">Z</text>
        <text x="266" y="42" text-anchor="middle" font-size="6.9" font-weight="700" fill="var(--warning)" direction="ltr">Titin (&gt;3000kDa)</text>

        <rect x="169" y="103" width="145" height="44" rx="7" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="241" y="117" text-anchor="middle" ${fitTxt('אורכית + טריאדה', 132, 8.0)} font-weight="800" fill="var(--accent)">אורכית + טריאדה</text>
        <text x="241" y="130" text-anchor="middle" ${fitTxt('Myotendinous junction לגיד', 134, 7.2)} font-weight="700" fill="var(--label)">Myotendinous junction לגיד</text>
        <text x="241" y="142" text-anchor="middle" ${fitTxt('Triad בגבול A-I (15 nm) + SERCA', 134, 7.0)} font-weight="600" fill="var(--label2)">Triad בגבול A-I (15 nm) + SERCA</text>

        <rect x="16" y="103" width="145" height="44" rx="7" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.2"/>
        <text x="88" y="117" text-anchor="middle" ${fitTxt('רוחבית: Costameres / DGC', 134, 8.0)} font-weight="800" fill="var(--danger)">רוחבית: Costameres / DGC</text>
        <text x="88" y="130" text-anchor="middle" ${fitTxt('ייצוב סרקולמה (Dystrophin 427kDa)', 134, 7.1)} font-weight="700" fill="var(--label)">ייצוב סרקולמה (Dystrophin 427kDa)</text>
        <text x="88" y="142" text-anchor="middle" ${fitTxt('חסר → דושן (X-linked · nNOSµ)', 134, 7.0)} font-weight="800" fill="var(--danger)">חסר → דושן (X-linked · nNOSµ)</text>

        <text x="165" y="162" text-anchor="middle" ${fitTxt('Desmin מיישר קווי Z · מיוזין ביפולרי (Essential + Regulatory LC) · אקטין 7 ב-Tropomyosin', 298, 7.4)} font-weight="700" fill="var(--label2)">Desmin מיישר קווי Z · מיוזין ביפולרי (Essential + Regulatory LC) · אקטין 7 ב-Tropomyosin</text>
      </svg>
    `;
  },

  physio_ch12_unit2_ecc_and_crossbridge(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="צימוד EC בטריאדה, מחזור גשר רוחבי ופתולוגיות Ca++">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('EC-Coupling (5 חלבונים), מחזור הגשר הרוחבי ופתולוגיות (Figs. 12.9, 12.11)', 298, 9.2)} font-weight="800" fill="var(--label2)">EC-Coupling (5 חלבונים), מחזור הגשר הרוחבי ופתולוגיות (Figs. 12.9, 12.11)</text>

        <rect x="169" y="29" width="145" height="114" rx="9" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="241" y="44" text-anchor="middle" ${fitTxt('טריאדה (צימוד מכני ישיר ✓)', 134, 8.2)} font-weight="800" fill="var(--accent)">טריאדה (צימוד מכני ישיר ✓)</text>
        <text x="241" y="59" text-anchor="middle" ${fitTxt('CaV1.1 + β1a + STAC3 +', 132, 7.4)} font-weight="700" fill="var(--label)" direction="ltr">CaV1.1 + β1a + STAC3 +</text>
        <text x="241" y="72" text-anchor="middle" ${fitTxt('RYR1 + Junctiphilin (15nm)', 132, 7.4)} font-weight="700" fill="var(--accent)" direction="ltr">RYR1 + Junctiphilin (15nm)</text>
        <text x="241" y="86" text-anchor="middle" ${fitTxt('✗ אין צורך בכניסת Ca²⁺ מבחוץ!', 134, 7.3)} font-weight="800" fill="var(--danger)">✗ אין צורך בכניסת Ca²⁺ מבחוץ!</text>
        <text x="241" y="101" text-anchor="middle" ${fitTxt('SERCA: 2 Ca²⁺/ATP ↔ 2 H⁺', 134, 7.3)} font-weight="700" fill="var(--success)" direction="ltr">SERCA: 2 Ca²⁺/ATP ↔ 2 H⁺</text>
        <text x="241" y="116" text-anchor="middle" ${fitTxt('MH (RYR1) → Dantrolene', 134, 7.2)} font-weight="800" fill="var(--danger)" direction="ltr">MH (RYR1) → Dantrolene</text>
        <text x="241" y="130" text-anchor="middle" ${fitTxt('Brody (SERCA1) · Myotonia (CLCN1)', 134, 6.8)} font-weight="700" fill="var(--label2)" direction="ltr">Brody (SERCA1) · Myotonia (CLCN1)</text>

        <rect x="16" y="29" width="145" height="114" rx="9" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="88" y="44" text-anchor="middle" ${fitTxt('מחזור הגשר הרוחבי (a–d)', 134, 8.4)} font-weight="800" fill="var(--success)">מחזור הגשר הרוחבי (a–d)</text>
        <text x="88" y="60" text-anchor="middle" ${fitTxt('a: M·ADP·Pi ("טעון")', 132, 7.4)} font-weight="700" fill="var(--label)">a: M·ADP·Pi ("טעון")</text>
        <text x="88" y="75" text-anchor="middle" ${fitTxt('b: Ca²⁺→TnC ← קישור לאקטין', 132, 7.4)} font-weight="700" fill="var(--accent)">b: Ca²⁺→TnC ← קישור לאקטין</text>
        <text x="88" y="90" text-anchor="middle" ${fitTxt('c: שחרור ADP+Pi = משיכה 10nm', 134, 7.3)} font-weight="800" fill="var(--success)">c: שחרור ADP+Pi = משיכה 10nm</text>
        <text x="88" y="106" text-anchor="middle" ${fitTxt('d: קישור ATP חדש מנתק גשר', 134, 7.4)} font-weight="800" fill="var(--warning)">d: קישור ATP חדש מנתק גשר</text>
        <text x="88" y="122" text-anchor="middle" ${fitTxt('חוסר ATP במוות = Rigor mortis', 134, 7.4)} font-weight="800" fill="var(--danger)">חוסר ATP במוות = Rigor mortis</text>
        <text x="88" y="135" text-anchor="middle" ${fitTxt('(תקוע במצב c · נצילות ~65%)', 134, 6.9)} font-weight="600" fill="var(--label2)">(תקוע במצב c · נצילות ~65%)</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('כורי SR: Calsequestrin (Triadin/Junctin) · וסתים: Phospholamban / Sarcolipin / Myoregulin', 298, 7.4)} font-weight="700" fill="var(--label2)">כורי SR: Calsequestrin (Triadin/Junctin) · וסתים: Phospholamban / Sarcolipin / Myoregulin</text>
      </svg>
    `;
  },

  physio_ch12_unit3_fiber_types(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="סוגי סיבי שריר I, IIa, IIx, עקרון הגודל ורגישות Ca++">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('סוגי סיבים אנושיים (Tables 12.1–12.2) ו-Size Principle (Fig. 12.14)', 298, 9.3)} font-weight="800" fill="var(--label2)">סוגי סיבים אנושיים (Tables 12.1–12.2) ו-Size Principle (Fig. 12.14)</text>

        <rect x="218" y="30" width="96" height="90" rx="8" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="266" y="45" text-anchor="middle" ${fitTxt('Type I (MYH7)', 88, 8.3)} font-weight="800" fill="var(--success)" direction="ltr">Type I (MYH7)</text>
        <text x="266" y="59" text-anchor="middle" ${fitTxt('Slow-Oxidative', 88, 7.3)} font-weight="700" fill="var(--label)" direction="ltr">Slow-Oxidative</text>
        <text x="266" y="73" text-anchor="middle" ${fitTxt('Soleus 90 ms · יציבה', 88, 7.2)} font-weight="700" fill="var(--success)">Soleus 90 ms · יציבה</text>
        <text x="266" y="87" text-anchor="middle" ${fitTxt('סף נוירון נמוך ←', 88, 7.3)} font-weight="800" fill="var(--label)">סף נוירון נמוך ←</text>
        <text x="266" y="100" text-anchor="middle" ${fitTxt('מגויס ראשון!', 88, 7.6)} font-weight="800" fill="var(--success)">מגויס ראשון!</text>
        <text x="266" y="113" text-anchor="middle" ${fitTxt('רגיש ל-[Ca²⁺] נמוך', 88, 7.1)} font-weight="700" fill="var(--label2)">רגיש ל-[Ca²⁺] נמוך</text>

        <rect x="117" y="30" width="95" height="90" rx="8" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="164" y="45" text-anchor="middle" ${fitTxt('Type IIa (MYH2)', 86, 8.3)} font-weight="800" fill="var(--accent)" direction="ltr">Type IIa (MYH2)</text>
        <text x="164" y="59" text-anchor="middle" ${fitTxt('Fast-Oxidative', 86, 7.3)} font-weight="700" fill="var(--label)" direction="ltr">Fast-Oxidative</text>
        <text x="164" y="73" text-anchor="middle" ${fitTxt('תנועה מהירה ממושכת', 86, 7.2)} font-weight="700" fill="var(--accent)">תנועה מהירה ממושכת</text>
        <text x="164" y="88" text-anchor="middle" ${fitTxt('ATPase מהיר +', 86, 7.3)} font-weight="700" fill="var(--label)">ATPase מהיר +</text>
        <text x="164" y="101" text-anchor="middle" ${fitTxt('חמצון & גליקוליזה ↑', 86, 7.3)} font-weight="700" fill="var(--label)">חמצון &amp; גליקוליזה ↑</text>
        <text x="164" y="114" text-anchor="middle" ${fitTxt('IIx ↔ IIa ↔ I', 86, 7.3)} font-weight="800" fill="var(--accent)" direction="ltr">IIx ↔ IIa ↔ I</text>

        <rect x="16" y="30" width="95" height="90" rx="8" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.3"/>
        <text x="63" y="45" text-anchor="middle" ${fitTxt('Type IIx (MYH1)', 86, 8.3)} font-weight="800" fill="var(--danger)" direction="ltr">Type IIx (MYH1)</text>
        <text x="63" y="59" text-anchor="middle" ${fitTxt('Fast-Intermediate', 86, 7.2)} font-weight="700" fill="var(--label)" direction="ltr">Fast-Intermediate</text>
        <text x="63" y="73" text-anchor="middle" ${fitTxt('מהיר + SR עשיר', 86, 7.3)} font-weight="700" fill="var(--danger)">מהיר + SR עשיר</text>
        <text x="63" y="87" text-anchor="middle" ${fitTxt('חמצון & קפילרות ↓', 86, 7.3)} font-weight="700" fill="var(--label)">חמצון &amp; קפילרות ↓</text>
        <text x="63" y="101" text-anchor="middle" ${fitTxt('NMJ SF↑ (נופל מהר)', 86, 7.1)} font-weight="700" fill="var(--label2)">NMJ SF↑ (נופל מהר)</text>
        <text x="63" y="114" text-anchor="middle" ${fitTxt('Lateral rectus 8ms', 86, 6.9)} font-weight="600" fill="var(--label2)" direction="ltr">Lateral rectus 8ms</text>

        <rect x="16" y="126" width="298" height="34" rx="7" fill="var(--surface2)" stroke="var(--warning)" stroke-width="1.1"/>
        <text x="165" y="140" text-anchor="middle" ${fitTxt('★ Type IIb (MYH4): במכרסמים — נדיר/נעדר כמעט לחלוטין בשריר שלד אנושי (fn. a)', 286, 7.6)} font-weight="800" fill="var(--warning)">★ Type IIb (MYH4): במכרסמים — נדיר/נעדר כמעט לחלוטין בשריר שלד אנושי (fn. a)</text>
        <text x="165" y="153" text-anchor="middle" ${fitTxt('מהירות ATPase עולה: I → IIa → IIx · גיוס לפי עקרון הגודל (Size principle)', 286, 7.4)} font-weight="700" fill="var(--label2)">מהירות ATPase עולה: I → IIa → IIx · גיוס לפי עקרון הגודל (Size principle)</text>
      </svg>
    `;
  },

  physio_ch12_unit4_recruitment_tetany(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="גיוס יחידות, טטנוס והרכיב האלסטי הטורי">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('ויסות כוח הכיווץ: Recruitment ו-Tetany (Figs. 12.15–12.16)', 296, 9.6)} font-weight="800" fill="var(--label2)">ויסות כוח הכיווץ: Recruitment ו-Tetany (Figs. 12.15–12.16)</text>

        <rect x="169" y="29" width="145" height="114" rx="9" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="241" y="45" text-anchor="middle" ${fitTxt('1. Recruitment (מרחבי)', 134, 8.3)} font-weight="800" fill="var(--accent)">1. Recruitment (מרחבי)</text>
        <text x="241" y="62" text-anchor="middle" ${fitTxt('Spatial summation', 132, 7.6)} font-weight="700" fill="var(--label)" direction="ltr">Spatial summation</text>
        <rect x="178" y="69" width="127" height="24" rx="5" fill="var(--tint-success)"/>
        <text x="241" y="84" text-anchor="middle" ${fitTxt('ראשית: Type I (100–500 סיבים)', 122, 7.3)} font-weight="800" fill="var(--success)">ראשית: Type I (100–500 סיבים)</text>
        <rect x="178" y="97" width="127" height="24" rx="5" fill="var(--tint-danger)"/>
        <text x="241" y="112" text-anchor="middle" ${fitTxt('המשך: Type II (1000–2000)', 122, 7.3)} font-weight="800" fill="var(--danger)">המשך: Type II (1000–2000)</text>
        <text x="241" y="135" text-anchor="middle" ${fitTxt('כוח Type I (ל-CSA) קטן ב-~20%', 134, 7.0)} font-weight="700" fill="var(--label2)">כוח Type I (ל-CSA) קטן ב-~20%</text>

        <rect x="16" y="29" width="145" height="114" rx="9" fill="var(--surface2)" stroke="var(--warning)" stroke-width="1.3"/>
        <text x="88" y="45" text-anchor="middle" ${fitTxt('2. Tetany (זמני) וקפיץ טורי', 134, 8.2)} font-weight="800" fill="var(--warning)">2. Tetany (זמני) וקפיץ טורי</text>
        <polyline points="24,100 32,88 40,100" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
        <polyline points="48,100 56,82 62,88 70,74 76,82 84,68" fill="none" stroke="var(--warning)" stroke-width="1.8"/>
        <polyline points="92,100 100,56 146,56 154,100" fill="none" stroke="var(--danger)" stroke-width="2.2"/>
        <text x="32" y="112" text-anchor="middle" font-size="6.8" fill="var(--accent)">Twitch</text>
        <text x="72" y="112" text-anchor="middle" font-size="6.8" fill="var(--warning)">Incomp.</text>
        <text x="122" y="112" text-anchor="middle" font-size="7.2" font-weight="800" fill="var(--danger)">Complete Tetany</text>
        <text x="88" y="126" text-anchor="middle" ${fitTxt('טטנוס מותח במלואו את ה-Series Elastic', 134, 6.9)} font-weight="700" fill="var(--label)">טטנוס מותח במלואו את ה-Series Elastic</text>
        <text x="88" y="137" text-anchor="middle" ${fitTxt('סיבים איטיים ← טטנוס בתדר נמוך יותר', 134, 6.9)} font-weight="800" fill="var(--success)">סיבים איטיים ← טטנוס בתדר נמוך יותר</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('למרות שיא Ca²⁺ דומה, ב-Twitch הזמן קצר מכדי למתוח את הרכיב האלסטי הטורי (טיטין/מיוזין/חיבור)', 298, 7.3)} font-weight="700" fill="var(--label2)">למרות שיא Ca²⁺ דומה, ב-Twitch הזמן קצר מכדי למתוח את הרכיב האלסטי הטורי (טיטין/מיוזין/חיבור)</text>
      </svg>
    `;
  },

  physio_ch12_unit5_muscle_tone(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="טונוס שריר השלד במנוחה והתלותו בקשת רפלקס סנסורית">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('טונוס שריר השלד (Skeletal Muscle Tone, PDF pp. 676–677)', 296, 9.6)} font-weight="800" fill="var(--label2)">טונוס שריר השלד (Skeletal Muscle Tone, PDF pp. 676–677)</text>

        <rect x="169" y="31" width="145" height="106" rx="9" fill="var(--tint-success)" stroke="var(--success)" stroke-width="1.3"/>
        <text x="241" y="47" text-anchor="middle" ${fitTxt('מצב תקין בגוף (Firmness)', 134, 8.6)} font-weight="800" fill="var(--success)">מצב תקין בגוף (Firmness)</text>
        <text x="241" y="65" text-anchor="middle" ${fitTxt('1. קשת רפלקס מכישור השריר', 134, 7.6)} font-weight="700" fill="var(--label)">1. קשת רפלקס מכישור השריר</text>
        <text x="241" y="81" text-anchor="middle" ${fitTxt('2. אפרנט סנסורי → חוט שדרה', 134, 7.6)} font-weight="700" fill="var(--accent)">2. אפרנט סנסורי → חוט שדרה</text>
        <text x="241" y="97" text-anchor="middle" ${fitTxt('3. פעילות נמוכה של יחידות מוטוריות', 134, 7.4)} font-weight="700" fill="var(--label)">3. פעילות נמוכה של יחידות מוטוריות</text>
        <text x="241" y="115" text-anchor="middle" ${fitTxt('→ תמיכה ביציבה בעלות אנרגיה נמוכה', 134, 7.3)} font-weight="800" fill="var(--success)">→ תמיכה ביציבה בעלות אנרגיה נמוכה</text>

        <rect x="16" y="31" width="145" height="106" rx="9" fill="var(--tint-danger)" stroke="var(--danger)" stroke-width="1.3"/>
        <text x="88" y="47" text-anchor="middle" ${fitTxt('חיתוך אפרנט סנסורי / דנרווציה', 134, 8.3)} font-weight="800" fill="var(--danger)">חיתוך אפרנט סנסורי / דנרווציה</text>
        <text x="88" y="70" text-anchor="middle" ${fitTxt('✗ ניתוק האפרנט התחושתי', 132, 7.8)} font-weight="800" fill="var(--danger)">✗ ניתוק האפרנט התחושתי</text>
        <text x="88" y="88" text-anchor="middle" ${fitTxt('מבטל את טונוס המנוחה לחלוטין!', 134, 7.6)} font-weight="700" fill="var(--label)">מבטל את טונוס המנוחה לחלוטין!</text>
        <rect x="34" y="102" width="108" height="22" rx="6" fill="var(--danger)"/>
        <text x="88" y="116" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fff">שריר רפוי (Flaccid)</text>

        <text x="165" y="157" text-anchor="middle" ${fitTxt('הבחנה: טונוס רפלקסי של שריר שלד שונה מהותית מה״טונוס״ העצמוני של השריר החלק', 298, 7.7)} font-weight="700" fill="var(--label2)">הבחנה: טונוס רפלקסי של שריר שלד שונה מהותית מה״טונוס״ העצמוני של השריר החלק</text>
      </svg>
    `;
  },

  physio_ch12_unit6_length_tension_force_velocity(fitTxt) {
    return `
      <svg viewBox="0 0 330 175" role="img" aria-label="עקומות אורך-מתח וכוח-מהירות והספק של שריר שלד">
        <rect x="6" y="6" width="318" height="163" rx="12" fill="var(--surface)" stroke="var(--sep)" stroke-width="1"/>
        <text x="165" y="21" text-anchor="middle" ${fitTxt('ביופיזיקה: אורך-מתח (Fig. 12.23) וכוח-מהירות (Fig. 12.24)', 296, 9.5)} font-weight="800" fill="var(--label2)">ביופיזיקה: אורך-מתח (Fig. 12.23) וכוח-מהירות (Fig. 12.24)</text>

        <rect x="169" y="29" width="145" height="114" rx="9" fill="var(--surface2)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="241" y="44" text-anchor="middle" ${fitTxt('אורך-מתח (Isometric)', 132, 8.4)} font-weight="800" fill="var(--accent)">אורך-מתח (Isometric)</text>
        <path d="M180,104 Q244,104 298,66" fill="none" stroke="var(--label3)" stroke-width="1.5" stroke-dasharray="3 2"/>
        <path d="M184,102 L202,60 L240,60 L292,102" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
        <circle cx="222" cy="60" r="3" fill="var(--success)"/>
        <text x="222" y="54" text-anchor="middle" font-size="7.3" font-weight="800" fill="var(--success)">L₀ (שיא)</text>
        <text x="211" y="117" text-anchor="middle" font-size="5.9" font-weight="700" fill="var(--warning)">מתחת ל-2µm: התנגשות</text>
        <text x="282" y="117" text-anchor="middle" font-size="6.9" font-weight="700" fill="var(--danger)">3.7µm (0)</text>
        <text x="241" y="135" text-anchor="middle" ${fitTxt('Active = Total − Passive', 132, 7.5)} font-weight="700" fill="var(--label)" direction="ltr">Active = Total − Passive</text>

        <rect x="16" y="29" width="145" height="114" rx="9" fill="var(--surface2)" stroke="var(--danger)" stroke-width="1.3"/>
        <text x="88" y="44" text-anchor="middle" ${fitTxt('כוח-מהירות (Isotonic) & Power', 134, 8.1)} font-weight="800" fill="var(--danger)">כוח-מהירות (Isotonic) &amp; Power</text>
        <line x1="28" y1="54" x2="28" y2="112" stroke="var(--label2)" stroke-width="1.3"/>
        <line x1="28" y1="100" x2="152" y2="100" stroke="var(--label2)" stroke-width="1.3"/>
        <path d="M28,56 Q56,94 114,100 L144,114" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
        <path d="M28,100 Q54,68 114,100" fill="none" stroke="var(--danger)" stroke-width="2"/>
        <text x="56" y="56" text-anchor="start" font-size="7.2" font-weight="800" fill="var(--accent)" direction="ltr">V₀ (ATPase)</text>
        <text x="82" y="72" text-anchor="start" font-size="7.1" font-weight="800" fill="var(--danger)" direction="ltr">Power (F×V)</text>
        <text x="88" y="124" text-anchor="middle" ${fitTxt('שיא Power ב-~30% מתח מרבי', 134, 7.2)} font-weight="800" fill="var(--danger)">שיא Power ב-~30% מתח מרבי</text>
        <text x="88" y="136" text-anchor="middle" ${fitTxt('V=0 באיזומטרי · מעל מקסימום = מתיחה (-)', 134, 6.7)} font-weight="700" fill="var(--label2)">V=0 באיזומטרי · מעל מקסימום = מתיחה (-)</text>

        <text x="165" y="159" text-anchor="middle" ${fitTxt('איזומטרי: אורך קבוע · איזוטוני: עומס קבוע · V₀ גבוה יותר ב-Type II מאשר ב-Type I', 298, 7.5)} font-weight="700" fill="var(--label2)">איזומטרי: אורך קבוע · איזוטוני: עומס קבוע · V₀ גבוה יותר ב-Type II מאשר ב-Type I</text>
      </svg>
    `;
  },
};
