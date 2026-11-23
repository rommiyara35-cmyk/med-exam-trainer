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

;(function () {
  function isolateSvgLtr(str) {
    const s = String(str || '');
    if (!/[\u0590-\u05FF]/.test(s)) return s;
    const saved = [];
    const hold = (tok) => {
      const i = saved.length;
      saved.push({
        raw: tok,
        wrapped: `<tspan direction="ltr" unicode-bidi="isolate">${tok}</tspan>`,
      });
      return String.fromCharCode(0xE200 + i);
    };
    const expandRaw = (txt) => txt.replace(/[\uE200-\uE2FF]/g, ch => {
      const entry = saved[ch.charCodeAt(0) - 0xE200];
      return entry ? expandRaw(entry.raw) : ch;
    });
    let out = s;
    // 0. Keep key formulas intact: ΔG₀ = ..., Resolution = 0.61 λ / (n sin θ), 1 - exp(-t/τX), √N, ∝ NA⁴
    out = out.replace(/Δ[A-Za-zα-ωΑ-Ω₀-₉′']+\s*[=≈]\s*[+-]?[A-Za-z0-9α-ωΑ-ΩΔ¹²³⁰-⁹₀-₉ᵢ⁺⁻′'().,\/+\-]+/g, m => hold(m));
    out = out.replace(/(?:[A-Za-z]+\s*=\s*)?\d+(?:\.\d+)?\s*λ\s*\/\s*\([^)\u0590-\u05FF]+\)/g, m => hold(m));
    out = out.replace(/1\s*[\-–−]\s*exp\([^)\u0590-\u05FF]+\)/g, m => hold(m));
    out = out.replace(/√[A-Za-z0-9α-ωΑ-ΩΔ()]+/g, m => hold(m));
    out = out.replace(/∝\s*[A-Za-zα-ωΑ-ΩΔ0-9¹²³⁰-⁹⁻⁺/()]+/g, m => hold(m));
    // 0b. Keep prime polarity/chemical tokens (5′→3′, 3′→5′, 5′–P, 3′–OH, 2′–O–Me, 2′–OH, 5′) & numbered chemicals (5-methyl-C→T, 11-β)
    out = out.replace(/\d+['′’](?:(?:\s*[→↔⇌]\s*\d+['′’])|(?:[\-–][A-Za-zα-ωΑ-ΩΔ0-9]+)+)?/g, m => hold(m));
    out = out.replace(/\d+(?:,\d+)*[\-–][A-Za-zα-ωΑ-ΩΔ][A-Za-z0-9α-ωΑ-ΩΔ¹²³⁰-⁹₀-₉⁺⁻′'’\-–→↔]*(?:→[A-Za-z0-9]+)?/g, m => hold(m));
    // 1. Standalone parenthesized pure-LTR runs (supporting 1 level of balanced inner parens)
    out = out.replace(/(?:^|(?<=[\s,:;→←↔\-–]))\((?:[^()\u0590-\u05FF\uE200-\uE2FF]|\([^()\u0590-\u05FF\uE200-\uE2FF]*\))*\)/g, m => {
      const inner = m.slice(1, -1);
      return /[A-Za-z0-9α-ωΑ-ΩΔ\u00C5¹²³⁰-⁹₀-₉ᵢ\u00BC-\u00BE\uE200-\uE2FF±+\-−/%]/.test(inner) ? hold(m) : m;
    });
    // 2. Functional/chemical notation with attached parens: PI(4,5)P₂, Cc(−), Cc(+), Cc(D), Cc(T)
    out = out.replace(/[A-Za-z][A-Za-z0-9]*\([0-9,+−\-A-Za-z]{1,6}\)[A-Za-z0-9¹²³₀-₉⁰-⁹ᵢ⁺⁻]*/g, m => hold(m));
    // 3. Inline signed numbers / equations / Latin runs / comma lists / pathway chains (never bridging across '←')
    out = out.replace(
      /(?:^|(?<=[\s(\[=→←:,]))[+\-−±]\d+(?:[.,]\d+)?(?:\.\.[+\-−]?\d+(?:[.,]\d+)?)?(?:\s*(?:kJ\/mole?|kcal\/mole?|mV|kV|V|mM|µM|μM|nM|pM|kDa|Da|nm|µm|μm|mm|cm|m|Å|%|°C|°))?|(?:^|(?<=[\s(\[,]))−[A-Z][A-Za-z0-9²³⁺⁻]*|(?:[~≤≥×↓↑]?\d+(?:[.,]\d+)?×?(?:\s*\/\s*|[ \t]*)(?=[A-Za-zα-ωΑ-ΩΔ\u00C5]))?[~≤≥×↓↑]?[A-Za-zα-ωΑ-ΩΔ\u00C5\uE200-\uE2FF][A-Za-z0-9α-ωΑ-ΩΔ\u00C5¹²³⁰-⁹₀-₉ᵢ⁺⁻\u00BC-\u00BE•°′'’=≈~×↑↓\-–\/.,+%&≫≪\uE200-\uE2FF]*(?:(?:[ \t]*,[ \t]*(?=[A-Za-z0-9α-ωΑ-ΩΔ\u00C5+\-\uE200-\uE2FF])|[ \t]*(?:[↔→⇌⊣=≈+·\/×&≫≪][ \t]*(?=[A-Za-z0-9α-ωΑ-ΩΔ\u00C5+\-\uE200-\uE2FF])|[ \t]+(?=[A-Za-z0-9α-ωΑ-ΩΔ\u00C5+\-\uE200-\uE2FF])))[A-Za-z0-9α-ωΑ-ΩΔ\u00C5¹²³⁰-⁹₀-₉ᵢ⁺⁻\u00BC-\u00BE•°′'’=≈~×↑↓\-–\/.+%&≫≪\uE200-\uE2FF]+)*(?=(?:[↔→←⇌⊣]*[\s,.;:!?()'"״׳]|[\-–](?=[\u0590-\u05FF])|$))|[~≤≥×±]?\d+(?:[.,]\d+)?(?:\/\d+)*(?:[¹²³⁰-⁹⁻⁺]+)?(?:\.\.\d+(?:[.,]\d+)?)?(?:[–\-]\d+(?:[.,]\d+)?)?(?:\s*[×])?(?:\s*(?:%|nm|µm|μm|mm|cm|Å|kDa|Da|mV|kV|V|kJ\/mol|kcal\/mol|rpm|aa|bp|kb|Mb|Gb|nt|zL|fs|ns|µs|μs|ms|µL|μL|mL|L|ng|µg|μg|mg|g|kg|ATP|H⁺|e⁻\/nm²|e⁻|S|h|min|m|s|atm|°C|°))?/g,
      m => {
        const tr = m.match(/((?:\s*[↔→←⇌⊣]|(?<!•)[\-–]|[.,:;])+|(?<!\+|\))\s+\+)$/);
        let body = m;
        let tail = '';
        if (tr) {
          body = m.slice(0, -tr[1].length);
          tail = tr[1];
        }
        if (!body) return m;
        const expanded = expandRaw(body);
        const idx = saved.length;
        saved.push({
          raw: expanded,
          wrapped: `<tspan direction="ltr" unicode-bidi="isolate">${expanded}</tspan>`,
        });
        return String.fromCharCode(0xE200 + idx) + tail;
      }
    );
    out = out.replace(/[\uE200-\uE2FF]/g, ch => {
      const entry = saved[ch.charCodeAt(0) - 0xE200];
      return entry ? entry.wrapped : ch;
    });
    return out;
  }

  function svgWrap(fitTxt, title, body) {
    const isHeb = /[\u0590-\u05FF]/.test(title);
    const titleRendered = isHeb ? isolateSvgLtr(title) : title;
    const titleDir = isHeb ? 'direction="rtl"' : 'direction="ltr"';
    return `<svg viewBox="0 0 330 175" width="100%" style="max-width:100%;height:auto;display:block" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="w2a-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>
    </marker>
    <marker id="w2a-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--success)"/>
    </marker>
    <marker id="w2a-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warning)"/>
    </marker>
  </defs>
  <rect x="1" y="1" width="328" height="173" rx="10" fill="var(--surface2)" stroke="var(--sep)" stroke-width="1"/>
  <text x="165" y="18" text-anchor="middle" ${titleDir} ${fitTxt(title, 304, 10.0)} font-weight="700" fill="var(--label)">${titleRendered}</text>
  ${body}
</svg>`;
  }

  function box(x, y, w, h, fill, stroke, rx) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 6}" fill="var(--${fill})" stroke="var(--${stroke})" stroke-width="1.2"/>`;
  }

  function txt(fitTxt, str, x, y, maxW, size, color, weight, anchor) {
    const isHeb = /[\u0590-\u05FF]/.test(str);
    const dirAttr = isHeb ? 'direction="rtl"' : 'direction="ltr"';
    const content = isHeb ? isolateSvgLtr(str) : str;
    return `<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}" ${dirAttr} ${fitTxt(str, maxW || 95, size || 8.6)} font-weight="${weight || 600}" fill="var(--${color || 'label'})">${content}</text>`;
  }

  function lineArr(x1, y1, x2, y2, color, marker) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--${color || 'accent'})" stroke-width="1.5" marker-end="url(#${marker || 'w2a-arr'})"/>`;
  }

  function bilayerHeads(xStart, count, yTop, yBot, step) {
    let out = '';
    for (let i = 0; i < count; i++) {
      const cx = xStart + i * (step || 13);
      out += `<circle cx="${cx}" cy="${yTop}" r="4.2" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1"/>`;
      out += `<line x1="${cx - 1.5}" y1="${yTop + 4}" x2="${cx - 1.5}" y2="${yTop + 17}" stroke="var(--label3)" stroke-width="1"/>`;
      out += `<line x1="${cx + 1.5}" y1="${yTop + 4}" x2="${cx + 1.5}" y2="${yTop + 17}" stroke="var(--label3)" stroke-width="1"/>`;
      out += `<circle cx="${cx}" cy="${yBot}" r="4.2" fill="var(--tint-accent)" stroke="var(--accent)" stroke-width="1"/>`;
      out += `<line x1="${cx - 1.5}" y1="${yBot - 4}" x2="${cx - 1.5}" y2="${yBot - 17}" stroke="var(--label3)" stroke-width="1"/>`;
      out += `<line x1="${cx + 1.5}" y1="${yBot - 4}" x2="${cx + 1.5}" y2="${yBot - 17}" stroke="var(--label3)" stroke-width="1"/>`;
    }
    return out;
  }

  window.WAVE_SVG_HELPERS = { isolateSvgLtr, svgWrap, box, txt, lineArr };

  Object.assign(window.WAVE_DIAGRAM_RENDERERS, {
    cell_ch10_unit1_bilayer_lipids_fluidity(fitTxt) {
      return svgWrap(fitTxt, 'דו-שכבה (~5 nm): ליפידים, כולסטרול ונזילות', [
        box(12, 26, 178, 108, 'surface', 'sep'),
        bilayerHeads(26, 12, 54, 104, 13),
        `<rect x="74" y="60" width="7" height="17" rx="2" fill="var(--warning)" stroke="var(--label2)" stroke-width="0.6"/>`,
        `<rect x="126" y="81" width="7" height="17" rx="2" fill="var(--warning)" stroke="var(--label2)" stroke-width="0.6"/>`,
        txt(fitTxt, 'עלה חיצוני: PC, SM · כולסטרול מקשיח CH₂', 101, 41, 165, 8.1, 'accent', 700),
        txt(fitTxt, 'עלה פנימי: PE, PS(-), PI', 101, 124, 165, 8.1, 'label2', 600),
        box(198, 26, 120, 48, 'tint-accent', 'accent'),
        txt(fitTxt, 'דיפוזיה לטרלית מהירה (~10⁷/s)', 258, 43, 110, 8.2, 'accent', 700),
        txt(fitTxt, 'קשר cis כפול מונע קפיאה', 258, 56, 110, 7.9, 'label', 500),
        txt(fitTxt, 'Flip-flop דורש Flippase', 258, 68, 110, 7.9, 'label2', 500),
        box(198, 82, 120, 52, 'tint-success', 'success'),
        txt(fitTxt, 'אפקט הידרופובי + מים', 258, 99, 110, 8.3, 'success', 700),
        txt(fitTxt, 'איטום ספונטני של קצוות', 258, 113, 110, 7.9, 'label', 500),
        txt(fitTxt, 'עובי יריעה ~5 nm', 258, 126, 110, 7.9, 'label2', 600),
        box(12, 141, 306, 25, 'surface', 'sep'),
        txt(fitTxt, 'פוספוגליצרידים · ספינגומיאלין (ללא גליצרול) · כולסטרול', 165, 157, 290, 8.1, 'label', 600),
      ].join(''));
    },

    cell_ch10_unit2_domains_droplets_asymmetry(fitTxt) {
      return svgWrap(fitTxt, 'אסימטריית עלונים, Lipid Rafts וטיפת שומן (Monolayer)', [
        box(12, 27, 152, 92, 'tint-accent', 'accent'),
        txt(fitTxt, 'עלה חיצוני (Non-cytosolic)', 88, 42, 140, 8.3, 'accent', 700),
        txt(fitTxt, 'PC, SM וגליקוקליקס (GM1)', 88, 57, 140, 7.9, 'label', 600),
        `<line x1="20" y1="68" x2="156" y2="68" stroke="var(--sep)" stroke-dasharray="3,2"/>`,
        txt(fitTxt, 'עלה פנימי (Cytosolic)', 88, 82, 140, 8.3, 'warning', 700),
        txt(fitTxt, 'PS(-), PE, PI (איתות פנימי)', 88, 96, 140, 7.9, 'label', 500),
        txt(fitTxt, 'חשיפת PS(-) החוצה = אפופטוזיס', 88, 110, 140, 7.8, 'danger', 700),
        box(172, 27, 146, 44, 'tint-success', 'success'),
        txt(fitTxt, 'Lipid Rafts (כולסטרול + SM)', 245, 43, 134, 8.3, 'success', 700),
        txt(fitTxt, 'זנבות רוויים ארוכים · עוגני GPI', 245, 58, 134, 7.9, 'label', 500),
        box(172, 77, 146, 42, 'tint-warning', 'warning'),
        `<circle cx="198" cy="98" r="13" fill="var(--surface)" stroke="var(--warning)" stroke-width="1.8" stroke-dasharray="2,1"/>`,
        txt(fitTxt, 'טיפת שומן (ER, Seipin)', 260, 93, 98, 8.0, 'warning', 700),
        txt(fitTxt, 'חד-שכבה! ליבת TAG/CE', 260, 107, 98, 7.8, 'label', 600),
        box(12, 126, 306, 40, 'surface', 'sep'),
        txt(fitTxt, 'ER Scramblase אקראי ← Golgi Flippase תלוי-ATP ממקד', 165, 142, 290, 7.9, 'label', 600),
        txt(fitTxt, 'גליקוליפידים וגנגליוזידים (GM1 לכולרה) פונים תמיד החוצה', 165, 156, 290, 7.9, 'label2', 500),
      ].join(''));
    },

    cell_ch10_unit3_membrane_proteins_structure(fitTxt) {
      return svgWrap(fitTxt, 'חלבוני ממברנה: עוגנים, α-הליקס, β-barrel ודטרגנטים', [
        box(12, 26, 152, 84, 'surface', 'sep'),
        txt(fitTxt, 'אינטגרליים ועוגנים קוולנטיים', 88, 41, 140, 8.3, 'accent', 700),
        txt(fitTxt, 'Multipass α (הליקס ~20aa, בקטריורודופסין)', 88, 56, 140, 7.7, 'label', 500),
        txt(fitTxt, 'β-barrel (פורינים ו-Maltoporin)', 88, 70, 140, 7.8, 'label', 500),
        txt(fitTxt, 'פנים: Myristoyl(14), Palmitoyl, Farnesyl(15)', 88, 84, 140, 7.5, 'label2', 500),
        txt(fitTxt, 'חוץ: עוגן GPI · היקפי: מוסר במלח/pH', 88, 98, 140, 7.6, 'success', 600),
        box(172, 26, 146, 84, 'tint-accent', 'accent'),
        txt(fitTxt, 'מיצוי ושימור (מעל CMC)', 245, 41, 134, 8.3, 'accent', 700),
        txt(fitTxt, 'SDS יוני = דנטורציה (SDS-PAGE)', 245, 57, 134, 7.8, 'danger', 700),
        txt(fitTxt, 'Triton X-100 / Octylglucoside = עדין', 245, 72, 134, 7.7, 'success', 700),
        txt(fitTxt, 'שחזור לליפוזום (משאבות ATP)', 245, 86, 134, 7.8, 'label', 500),
        txt(fitTxt, 'Nanodiscs (חגורת HDL) למבנה EM', 245, 100, 134, 7.8, 'label', 600),
        box(12, 117, 306, 48, 'tint-warning', 'warning'),
        txt(fitTxt, 'גליקוקליקס וקשרי S–S אך ורק בצד החוץ-תאי', 165, 134, 290, 8.0, 'warning', 700),
        txt(fitTxt, 'סוכרי ABO ו-Lectins מתווכים היצמדות תא-תא (כגון בדלקת)', 165, 150, 290, 7.8, 'label', 500),
      ].join(''));
    },

    cell_ch10_unit4_protein_mobility_domains_cortex(fitTxt) {
      return svgWrap(fitTxt, 'ניידות חלבונים (FRAP/SPT), שלד RBC וכיפוף ממברנה', [
        box(12, 26, 150, 74, 'surface', 'sep'),
        txt(fitTxt, 'קורטקס RBC (רשת Spectrin)', 87, 41, 138, 8.3, 'danger', 700),
        txt(fitTxt, 'Spectrin α/β + Actin קצר (Band 4.1)', 87, 56, 138, 7.7, 'label', 600),
        txt(fitTxt, 'Ankyrin ← Band 3 · Glycophorin', 87, 70, 138, 7.7, 'label', 600),
        txt(fitTxt, 'פגם גורם לאנמיה וכדוריות שבריריות', 87, 85, 138, 7.6, 'danger', 600),
        box(168, 26, 150, 74, 'tint-accent', 'accent'),
        txt(fitTxt, 'מכלאות (Corrals): FRAP מול SPT', 243, 41, 138, 8.2, 'accent', 700),
        txt(fitTxt, 'FRAP מודד ממוצע תנועתיות באוכלוסייה', 243, 56, 138, 7.7, 'label', 500),
        txt(fitTxt, 'SPT חושף דיפוזיה מהירה במכלאה וקפיצות', 243, 70, 138, 7.7, 'label', 500),
        txt(fitTxt, 'Heterokaryon (~40 דק׳) · Tight junctions', 243, 85, 138, 7.7, 'label2', 500),
        box(12, 108, 306, 58, 'tint-success', 'success'),
        txt(fitTxt, 'שלושה מנגנוני כיפוף ממברנה (Bending)', 165, 123, 290, 8.3, 'success', 700),
        txt(fitTxt, 'טריז שומני/חלבוני · פיגומי חלבון מעוקלים (מעיל/קשת) · משיכת שלד תאי', 165, 139, 290, 7.8, 'label', 500),
        txt(fitTxt, 'הגבלות ניידות: אגרגציה, שלד תאי, מטריצה חוץ-תאית (ECM) ומגעי תא-תא', 165, 154, 290, 7.7, 'label2', 500),
      ].join(''));
    },

    cell_ch12_unit1_compartments_condensates(fitTxt) {
      return svgWrap(fitTxt, 'טופולוגיית מדורים, LLPS Condensates ומנגנוני מיון', [
        box(12, 26, 98, 76, 'tint-accent', 'accent'),
        txt(fitTxt, 'משפחה A: גרעין', 61, 41, 88, 8.3, 'accent', 700),
        txt(fitTxt, 'NPC (שינוע סגור)', 61, 56, 88, 7.9, 'label', 600),
        txt(fitTxt, 'חלבון מקופל', 61, 70, 88, 7.8, 'label2', 500),
        txt(fitTxt, 'גרעין ↔ ציטוזול', 61, 86, 88, 7.8, 'label', 500),
        box(116, 26, 98, 76, 'tint-success', 'success'),
        txt(fitTxt, 'משפחה B: סודרני', 165, 41, 88, 8.3, 'success', 700),
        txt(fitTxt, 'ER, גולג׳י, ליזוזום', 165, 56, 88, 7.9, 'label', 600),
        txt(fitTxt, 'שינוע בשלפוחיות', 165, 70, 88, 7.8, 'label2', 500),
        txt(fitTxt, 'שווה טופולוגית לחוץ', 165, 86, 88, 7.8, 'success', 600),
        box(220, 26, 98, 76, 'tint-warning', 'warning'),
        txt(fitTxt, 'משפחה C: מבודדים', 269, 41, 88, 8.3, 'warning', 700),
        txt(fitTxt, 'מיטו, פלסטיד, פרוקסי', 269, 56, 88, 7.9, 'label', 600),
        txt(fitTxt, 'טרנסלוקטורים', 269, 70, 88, 7.8, 'label2', 500),
        txt(fitTxt, 'ממברנה עצמאית', 269, 86, 88, 7.8, 'label', 500),
        box(12, 110, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'אברונים נטולי ממברנה — הפרדת פאזה (LLPS, דה-נובו!)', 165, 126, 290, 8.2, 'label', 700),
        txt(fitTxt, 'גרעינון, P-bodies וגרגירי עקה ← קשרים חלשים בין IDRs', 165, 142, 290, 7.8, 'label2', 500),
        txt(fitTxt, 'Signal peptide (רצף קצה) מול Signal patch (אזור מקופל תלת-ממדי)', 165, 156, 290, 7.8, 'accent', 600),
      ].join(''));
    },

    cell_ch12_unit2_er_translocation_qc_upr(fitTxt) {
      return svgWrap(fitTxt, 'ייבוא ל-ER (SRP/Sec61), טופולוגיה, QC/ERAD ו-UPR', [
        box(12, 26, 148, 76, 'surface', 'sep'),
        txt(fitTxt, 'כרוך-תרגום: SRP ← Sec61', 86, 41, 136, 8.3, 'accent', 700),
        txt(fitTxt, 'SRP מאט תרגום · GTP פותח תעלה', 86, 56, 136, 7.7, 'label', 500),
        txt(fitTxt, 'זנב C-טרמינלי: Get3 (פוסט-תרגום)', 86, 70, 136, 7.7, 'label2', 500),
        txt(fitTxt, 'טופולוגיה: מטען חיובי בציטוזול · Stop-transfer', 86, 84, 136, 7.5, 'success', 600),
        box(168, 26, 150, 76, 'tint-warning', 'warning'),
        txt(fitTxt, 'בקרת איכות ו-ERAD', 243, 41, 138, 8.3, 'warning', 700),
        txt(fitTxt, 'Dolichol 14-סוכר (OST על Asn-X-S/T)', 243, 56, 138, 7.6, 'label', 600),
        txt(fitTxt, 'Calnexin וטיימר Mannosidase → ERAD', 243, 70, 138, 7.6, 'label', 500),
        txt(fitTxt, 'יצוא, N-glycanase ← פרוטאוזום', 243, 84, 138, 7.7, 'danger', 600),
        box(12, 110, 306, 56, 'tint-accent', 'accent'),
        txt(fitTxt, 'תגובת העקה UPR וגדילת ממברנת ה-ER', 165, 126, 290, 8.2, 'accent', 700),
        txt(fitTxt, 'חיישנים: IRE1 (שחבור mRNA בציטוזול) · PERK (האטת תרגום) · ATF6 (גולג׳י)', 165, 141, 290, 7.7, 'label', 500),
        txt(fitTxt, 'Scramblase מאזן שומנים אקראית ללא ATP · קשרי S–S בעזרת PDI ו-Ero1', 165, 156, 290, 7.7, 'label2', 500),
      ].join(''));
    },

    cell_ch12_unit3_peroxisomes_import(fitTxt) {
      return svgWrap(fitTxt, 'פרוקסיזום: מטבוליזם, ייבוא מקופל (Pex5) ומחלת זלווגר', [
        box(14, 28, 142, 88, 'tint-success', 'success'),
        txt(fitTxt, 'מטבוליזם ותגובת Catalase', 85, 44, 130, 8.3, 'success', 700),
        txt(fitTxt, 'חמצון חומצות שומן ארוכות', 85, 60, 130, 7.9, 'label', 600),
        txt(fitTxt, 'RH₂ + O₂ → R + H₂O₂', 85, 74, 130, 7.9, 'warning', 700),
        txt(fitTxt, 'Catalase: 2 H₂O₂ → 2 H₂O + O₂', 85, 89, 130, 7.8, 'success', 700),
        txt(fitTxt, 'ייצור Plasmalogens (מיאלין מוח)', 85, 103, 130, 7.7, 'accent', 600),
        box(164, 28, 152, 88, 'surface', 'sep'),
        txt(fitTxt, 'ייבוא חלבון מקופל ואוליגומרים', 240, 44, 140, 8.2, 'accent', 700),
        txt(fitTxt, 'אות PTS1 (SKL) ← קולטן Pex5', 240, 60, 140, 7.8, 'label', 600),
        txt(fitTxt, 'Pex5 יוצר נקבובית חולפת בקרום', 240, 74, 140, 7.8, 'label', 500),
        txt(fitTxt, 'ללא פריסת חלבון! נכנס מקופל שלם', 240, 88, 140, 7.8, 'success', 600),
        txt(fitTxt, 'מיחזור Pex5 בעזרת Pex1–Pex6 (ATP)', 240, 102, 140, 7.7, 'label2', 600),
        box(14, 124, 302, 42, 'tint-danger', 'danger'),
        txt(fitTxt, 'תסמונת Zellweger (מוטציות PEX — שלפוחיות ריקות)', 165, 140, 288, 8.2, 'danger', 700),
        txt(fitTxt, 'ללא ייבוא מטריקס ← חוסר מיאלין, פיגור ופגיעה בכבד ובכליות', 165, 155, 288, 7.8, 'label', 500),
      ].join(''));
    },

    cell_ch12_unit4_mitochondria_chloroplast_import(fitTxt) {
      return svgWrap(fitTxt, 'ייבוא למיטוכונדריה (TOM/TIM + Δψ) ולכלורופלסט', [
        box(12, 26, 150, 92, 'tint-warning', 'warning'),
        txt(fitTxt, 'מיטוכונדריון (פרוס + Δψ + ATP)', 87, 42, 138, 8.2, 'warning', 700),
        txt(fitTxt, 'TOM → SAM (חלבוני β-barrel)', 87, 57, 138, 7.8, 'label', 600),
        txt(fitTxt, 'MIA: לכידה בחלל בקשרי S–S', 87, 71, 138, 7.8, 'label', 500),
        txt(fitTxt, 'TIM23 (מפל Δψ) + mtHsp70 (ATP)', 87, 85, 138, 7.7, 'danger', 700),
        txt(fitTxt, 'TIM22 (נשאים) · OXA (מן המטריצה)', 87, 99, 138, 7.6, 'label2', 500),
        txt(fitTxt, 'ניסוי DHFR + Methotrexate = תקוע', 87, 112, 138, 7.6, 'accent', 700),
        box(168, 26, 150, 92, 'tint-success', 'success'),
        txt(fitTxt, 'כלורופלסט (TOC/TIC: GTP + ATP)', 243, 42, 138, 8.1, 'success', 700),
        txt(fitTxt, 'אין מפל Δψ על הקרום הפנימי!', 243, 57, 138, 7.8, 'danger', 600),
        txt(fitTxt, 'TOC (GTP) + TIC (Ycf2/FtsHi ATP)', 243, 72, 138, 7.6, 'label', 600),
        txt(fitTxt, 'ניתוב דו-שלבי אל התילקואיד:', 243, 86, 138, 7.7, 'label2', 600),
        txt(fitTxt, 'שלב א׳: כניסה לסטרומה וחיתוך SPP', 243, 99, 138, 7.6, 'label', 500),
        txt(fitTxt, 'שלב ב׳: Sec / TAT (ΔpH) / cpSRP סטרומלי', 243, 112, 138, 7.5, 'success', 700),
        box(12, 125, 306, 40, 'surface', 'sep'),
        txt(fitTxt, 'שפרוני Hsp70/90 בציטוזול מונעים קיפול מוקדם של חלבונים מיועדי-מטרה', 165, 141, 290, 7.8, 'label', 600),
        txt(fitTxt, 'אבולוציה: קרום פנימי פרוקריוטי (OXA/Sec/TAT) מול חיצוני מאיקריוט', 165, 155, 290, 7.8, 'label2', 500),
      ].join(''));
    },

    cell_ch12_unit5_npc_ran_mitosis(fitTxt) {
      return svgWrap(fitTxt, 'שינוע גרעיני: NPC, מחזור Ran-GTP↔GDP ומיטוזה', [
        box(12, 26, 92, 86, 'tint-accent', 'accent'),
        txt(fitTxt, 'ציטוזול', 58, 41, 84, 8.6, 'accent', 700),
        txt(fitTxt, 'Ran-GAP פעיל', 58, 56, 84, 7.8, 'label', 700),
        txt(fitTxt, 'מצב Ran-GDP', 58, 70, 84, 7.8, 'label2', 600),
        txt(fitTxt, 'ייבוא: טעינת NLS', 58, 85, 84, 7.6, 'success', 600),
        txt(fitTxt, 'יצוא: שחרור מטען', 58, 99, 84, 7.6, 'label', 500),
        box(118, 30, 94, 78, 'surface', 'sep'),
        txt(fitTxt, 'NPC (שער מתומן)', 165, 45, 86, 8.1, 'label', 700),
        txt(fitTxt, 'סימטריה של 8 יחידות', 165, 59, 86, 7.5, 'label2', 500),
        txt(fitTxt, 'רשת ג׳ל FG-repeats', 165, 73, 86, 7.5, 'warning', 700),
        txt(fitTxt, 'קוטר פנימי ~40 nm', 165, 87, 86, 7.5, 'label', 600),
        txt(fitTxt, 'חופשי עד ~5 kDa', 165, 100, 86, 7.4, 'label2', 500),
        lineArr(105, 56, 116, 56, 'success', 'w2a-arr-ok'),
        lineArr(224, 82, 213, 82, 'accent', 'w2a-arr'),
        box(226, 26, 92, 86, 'tint-success', 'success'),
        txt(fitTxt, 'גרעין', 272, 41, 84, 8.6, 'success', 700),
        txt(fitTxt, 'RCC1 (Ran-GEF)', 272, 56, 84, 7.8, 'label', 700),
        txt(fitTxt, 'מצב Ran-GTP', 272, 70, 84, 7.8, 'success', 600),
        txt(fitTxt, 'מפרק Importin + NLS', 272, 85, 84, 7.5, 'label', 500),
        txt(fitTxt, 'מרכיב Exportin + NES', 272, 99, 84, 7.5, 'label', 500),
        box(12, 120, 306, 46, 'tint-warning', 'warning'),
        txt(fitTxt, 'בקרה: NF-AT (Calcineurin / Cyclosporin A) ו-SREBP–SCAP–INSIG', 165, 136, 290, 7.8, 'warning', 700),
        txt(fitTxt, 'יצוא mRNA ב-ATP הליקאז · במיטוזה Cdk מפרק NPC וה-NLS השלם חוזר פנימה', 165, 152, 290, 7.6, 'label', 500),
      ].join(''));
    },

    cell_ch13_unit1_coats_rabs_snares(fitTxt) {
      return svgWrap(fitTxt, 'נביטת שלפוחיות (Clathrin/COPI/COPII), Rabs ו-SNAREs', [
        box(12, 26, 98, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'Clathrin / AP', 61, 41, 88, 8.2, 'accent', 700),
        txt(fitTxt, 'גולג׳י ↔ PM · PI(4,5)P₂', 61, 56, 88, 7.6, 'label', 500),
        txt(fitTxt, 'חיתוך בעזרת Dynamin', 61, 70, 88, 7.6, 'danger', 600),
        txt(fitTxt, 'הסרת מעיל: Hsc70', 61, 83, 88, 7.5, 'label2', 500),
        box(116, 26, 98, 66, 'tint-warning', 'warning'),
        txt(fitTxt, 'COPI (הובלה חוזרת)', 165, 41, 88, 8.1, 'warning', 700),
        txt(fitTxt, 'עגינת ARF1-GTP', 165, 56, 88, 7.7, 'label', 600),
        txt(fitTxt, 'גולג׳י ← ER וציסטרנות', 165, 70, 88, 7.6, 'label', 500),
        txt(fitTxt, 'GAP מופעל בעקמומיות', 165, 83, 88, 7.5, 'label2', 500),
        box(220, 26, 98, 66, 'tint-success', 'success'),
        txt(fitTxt, 'COPII (יציאה מ-ER)', 269, 41, 88, 8.1, 'success', 700),
        txt(fitTxt, 'Sar1-GTP + Sec23/24', 269, 56, 88, 7.7, 'label', 600),
        txt(fitTxt, 'כלוב Sec13/31 לפיתול', 269, 70, 88, 7.6, 'label', 500),
        txt(fitTxt, 'חלבוני אריזה למטען גדול', 269, 83, 88, 7.5, 'label2', 500),
        box(12, 100, 306, 66, 'surface', 'sep'),
        txt(fitTxt, 'כתובת היעד (Address) ומיזוג קרומים (Fusion)', 165, 116, 290, 8.3, 'label', 700),
        txt(fitTxt, 'קשירה מרחוק: מעל 60 חלבוני Rab-GTP + פוספואינוזיטידים + Tethers (~200 nm)', 165, 132, 290, 7.7, 'accent', 600),
        txt(fitTxt, 'מיזוג: צרור 4 סלילי v-SNARE + t-SNARE דוחק מים (מול חלבון נגיפי יחיד)', 165, 146, 290, 7.7, 'success', 600),
        txt(fitTxt, 'פירוק לשימוש חוזר: cis-SNARE ע״י ATPase NSF + חלבוני עזר (Accessory proteins)', 165, 159, 290, 7.5, 'label2', 500),
      ].join(''));
    },

    cell_ch13_unit2_er_golgi_glycosylation(fitTxt) {
      return svgWrap(fitTxt, 'ER ← VTC ← גולג׳י: החזרה (KDEL/KKXX) ועיבוד סוכרים', [
        box(12, 28, 72, 74, 'tint-accent', 'accent'),
        txt(fitTxt, 'ER (ERES)', 48, 44, 64, 8.3, 'accent', 700),
        txt(fitTxt, 'יצוא COPII', 48, 59, 64, 7.6, 'label', 500),
        txt(fitTxt, 'BiP + Calnexin', 48, 73, 64, 7.6, 'label2', 500),
        txt(fitTxt, 'Factor V/VIII', 48, 87, 64, 7.6, 'success', 600),
        lineArr(86, 54, 110, 54, 'success', 'w2a-arr-ok'),
        lineArr(110, 76, 86, 76, 'warning', 'w2a-arr-warn'),
        box(112, 28, 88, 74, 'surface', 'sep'),
        txt(fitTxt, 'VTCs (איחוי)', 156, 44, 78, 8.2, 'label', 700),
        txt(fitTxt, 'מעבר אל גולג׳י', 156, 58, 78, 7.6, 'success', 600),
        txt(fitTxt, 'החזרה ב-COPI', 156, 72, 78, 7.6, 'warning', 700),
        txt(fitTxt, 'KDEL / KKXX', 156, 86, 78, 7.7, 'accent', 600),
        lineArr(202, 54, 224, 54, 'success', 'w2a-arr-ok'),
        lineArr(224, 76, 202, 76, 'warning', 'w2a-arr-warn'),
        box(226, 28, 92, 74, 'tint-success', 'success'),
        txt(fitTxt, 'גולג׳י (cis→trans)', 272, 44, 82, 8.1, 'success', 700),
        txt(fitTxt, 'KDEL קושר ב-pH', 272, 59, 82, 7.6, 'label', 600),
        txt(fitTxt, 'נמוך יותר בגולג׳י', 272, 72, 82, 7.6, 'label', 500),
        txt(fitTxt, 'עמידות Endo H (שלב 4)', 272, 87, 82, 7.5, 'danger', 700),
        box(12, 110, 306, 56, 'tint-warning', 'warning'),
        txt(fitTxt, 'עיבוד סוכרים: N-linked מול O-linked ו-GAGs בגולג׳י', 165, 126, 290, 8.1, 'warning', 700),
        txt(fitTxt, 'עמידות Endo H רק אחרי Golgi mannosidase II (שלב 4 ← Complex)', 165, 141, 290, 7.7, 'label', 600),
        txt(fitTxt, 'O-גליקוזילציה על Ser/Thr וגופרול GAGs · נשא Cl⁻ פגום נעצר ב-ER', 165, 155, 290, 7.6, 'label2', 500),
      ].join(''));
    },

    cell_ch13_unit3_tgn_lysosome_secretion_polarity(fitTxt) {
      return svgWrap(fitTxt, 'TGN: מסלול M6P לליזוזום, הפרשה מבוקרת וקוטביות אפיתל', [
        box(12, 26, 98, 76, 'tint-danger', 'danger'),
        txt(fitTxt, 'מיון ליזוזומי (M6P)', 61, 41, 88, 8.1, 'danger', 700),
        txt(fitTxt, 'GlcNAc-P-transferase', 61, 56, 88, 7.4, 'label', 600),
        txt(fitTxt, 'M6PR קושר ב-pH ~6.5', 61, 70, 88, 7.5, 'label', 500),
        txt(fitTxt, 'פורק בחומצה (I-cell)', 61, 85, 88, 7.5, 'danger', 600),
        box(116, 26, 98, 76, 'tint-warning', 'warning'),
        txt(fitTxt, 'הפרשה מבוקרת', 165, 41, 88, 8.2, 'warning', 700),
        txt(fitTxt, 'דחיסת אינסולין (Zn²⁺)', 165, 56, 88, 7.5, 'label', 500),
        txt(fitTxt, 'Complexin מקפיא איחוי', 165, 70, 88, 7.5, 'label', 500),
        txt(fitTxt, 'Ca²⁺ + Synaptotagmin', 165, 85, 88, 7.6, 'success', 700),
        box(220, 26, 98, 76, 'tint-accent', 'accent'),
        txt(fitTxt, 'קוטביות אפיתל', 269, 41, 88, 8.2, 'accent', 700),
        txt(fitTxt, 'Apical: GPI + Rafts', 269, 56, 88, 7.6, 'label', 600),
        txt(fitTxt, 'Basolateral: אותות TGN', 269, 70, 88, 7.5, 'label', 500),
        txt(fitTxt, 'בכבד: טרנסציטוזה עקיפה', 269, 85, 88, 7.5, 'accent', 600),
        box(12, 110, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'פגמי מיון והפרשה: מחלת I-cell מול תיקון ממברנה', 165, 126, 290, 8.1, 'label', 700),
        txt(fitTxt, 'ב-I-cell ההידרולאזות אובדות לדם · שחרור קונסטיטוטיבי ללא גירוי · טלאי ליזוזום ב-Ca²⁺', 165, 141, 290, 7.6, 'label2', 500),
        txt(fitTxt, 'שלפוחית סינפטית: 70 Synaptobrevin, 1–2 V-ATPase וכ-1,800 מולקולות גלוטמט', 165, 155, 290, 7.6, 'success', 600),
      ].join(''));
    },

    cell_ch13_unit4_endocytosis_rabs_escrt(fitTxt) {
      return svgWrap(fitTxt, 'אנדוציטוזה (LDL מול Transferrin), Rabs והבשלת MVBs', [
        box(12, 26, 150, 76, 'tint-accent', 'accent'),
        txt(fitTxt, 'אנדוציטוזה תלויית-קולטן (RME)', 87, 41, 138, 8.1, 'accent', 700),
        txt(fitTxt, 'LDL מפורק בליזוזום · קולטן ממוחזר', 87, 56, 138, 7.6, 'label', 500),
        txt(fitTxt, 'Transferrin משחרר Fe³⁺ ב-pH ~6.0', 87, 70, 138, 7.6, 'warning', 700),
        txt(fitTxt, 'Apo-Tf + TfR חוזרים שלמים (pH 7.4)', 87, 84, 138, 7.6, 'success', 600),
        box(168, 26, 150, 76, 'tint-success', 'success'),
        txt(fitTxt, 'הבשלת אנדוזום: Rab5 → Rab7', 243, 41, 138, 8.1, 'success', 700),
        txt(fitTxt, 'אנדוזום מוקדם (Rab5) · Retromer לגולג׳י', 243, 56, 138, 7.6, 'label', 500),
        txt(fitTxt, 'מפלי המרה: Rab5 מפעיל Rab7 ונסוג', 243, 70, 138, 7.6, 'label', 600),
        txt(fitTxt, 'ESCRT-0..III + Vps4: הנצה פנימה → MVB', 243, 84, 138, 7.6, 'danger', 600),
        box(12, 110, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'מסלולי בליעה אלטרנטיביים, אקסוזומים והנצת HIV', 165, 126, 290, 8.1, 'label', 700),
        txt(fitTxt, 'מקרופינוציטוזה (Actin) · קוועולות (Caveolin) · מנגנון ESCRT גם בהנצת HIV', 165, 141, 290, 7.6, 'label2', 500),
        txt(fitTxt, 'קולטן EGF מתויג ב-Ub נבלע ל-ILVs בתוך MVB לכיבוי סופי בליזוזום', 165, 155, 290, 7.6, 'accent', 600),
      ].join(''));
    },

    cell_ch13_unit5_lysosomes_phagocytosis_autophagy(fitTxt) {
      return svgWrap(fitTxt, 'ליזוזום, פגוציטוזה ובקרת mTORC1 במאקרו-אוטופגיה', [
        box(12, 26, 98, 82, 'tint-danger', 'danger'),
        txt(fitTxt, 'ליזוזום (pH 4.5–5)', 61, 42, 88, 8.1, 'danger', 700),
        txt(fitTxt, 'משאבת V-ATPase H⁺', 61, 57, 88, 7.6, 'label', 600),
        txt(fitTxt, '~40–50 הידרולאזות', 61, 71, 88, 7.6, 'label', 500),
        txt(fitTxt, 'שריון סוכרי LAMP', 61, 85, 88, 7.6, 'warning', 700),
        txt(fitTxt, 'יצוא ח״א וסוכרים', 61, 98, 88, 7.5, 'label2', 500),
        box(116, 26, 98, 82, 'tint-warning', 'warning'),
        txt(fitTxt, 'פגוציטוזה (מקרופאג)', 165, 42, 88, 8.1, 'warning', 700),
        txt(fitTxt, 'זיהוי IgG Fc / PS(-)', 165, 57, 88, 7.5, 'label', 600),
        txt(fitTxt, 'פגוזום → ליזוזום', 165, 71, 88, 7.6, 'label', 500),
        txt(fitTxt, 'חיידק Legionella עוצר', 165, 85, 88, 7.5, 'danger', 700),
        txt(fitTxt, 'איחוי פגוזום-ליזוזום!', 165, 98, 88, 7.5, 'danger', 600),
        box(220, 26, 98, 82, 'tint-success', 'success'),
        txt(fitTxt, 'מאקרו-אוטופגיה', 269, 42, 88, 8.1, 'success', 700),
        txt(fitTxt, 'הרעבה ← עיכוב mTORC1', 269, 57, 88, 7.5, 'danger', 600),
        txt(fitTxt, 'Atg1 + PI3P ← LC3', 269, 71, 88, 7.6, 'success', 600),
        txt(fitTxt, 'פגופור דו-קרומי', 269, 85, 88, 7.6, 'label', 500),
        txt(fitTxt, 'איחוי ל-Autolysosome', 269, 98, 88, 7.5, 'label2', 600),
        box(12, 116, 306, 48, 'surface', 'sep'),
        txt(fitTxt, 'התנקזות מסלולי הפירוק (אנדוציטוזה, פגוציטוזה ואוטופגיה)', 165, 133, 290, 8.0, 'label', 700),
        txt(fitTxt, 'בשובע mTORC1 פעיל ובולם אוטופגיה · בהרעבה פירוק אברונים פגומים מציל את התא', 165, 149, 290, 7.6, 'label2', 500),
      ].join(''));
    },

    cell_ch14_unit1_mitochondrion_chemiosmosis(fitTxt) {
      return svgWrap(fitTxt, 'מיטוכונדריה: קרומים, קריסטות, דינמיקה ו-PMF ~180 mV', [
        box(12, 26, 150, 78, 'tint-accent', 'accent'),
        txt(fitTxt, 'OMM מול IMM (ממברנה פנימית)', 87, 41, 138, 8.0, 'accent', 700),
        txt(fitTxt, 'חיצוני: Porins עד 5,000 Da (ללא מפל)', 87, 56, 138, 7.6, 'label', 500),
        txt(fitTxt, 'פנימי: 75% חלבון · Cardiolipin (4 זנבות)', 87, 70, 138, 7.5, 'label', 600),
        txt(fitTxt, 'מפל ~180 mV: בעיקר ΔV ~150 mV (-)', 87, 84, 138, 7.5, 'danger', 700),
        txt(fitTxt, 'מטריצה בסיסית (pH ~7.9 מול ~7.2 בחלל)', 87, 97, 138, 7.4, 'label2', 500),
        box(168, 26, 150, 78, 'tint-warning', 'warning'),
        txt(fitTxt, 'ביקוע, איחוי ומחלת פרקינסון', 243, 41, 138, 8.1, 'warning', 700),
        txt(fitTxt, 'ביקוע: Dynamin מבחוץ במגע ER (GTP)', 243, 56, 138, 7.6, 'label', 500),
        txt(fitTxt, 'איחוי: שתי מכונות (GTP + מפל Δψ)', 243, 70, 138, 7.6, 'label', 600),
        txt(fitTxt, 'אובדן מפל ← פרגמנטציה ← Pink1 בחוץ', 243, 84, 138, 7.5, 'danger', 600),
        txt(fitTxt, 'זרחון Ub + Parkin ← מיטופגיה', 243, 97, 138, 7.6, 'danger', 700),
        box(12, 112, 306, 54, 'surface', 'sep'),
        txt(fitTxt, 'תפקידים מטבוליים חיוניים (גם בתאים גליקוליטיים!)', 165, 128, 290, 8.1, 'label', 700),
        txt(fitTxt, 'ייצור Fe–S ליציבות הגנום · שאטל NAD⁺ · יצוא ציטרט · מעגל אוריאה · אגירת Ca²⁺', 165, 143, 290, 7.5, 'success', 600),
        txt(fitTxt, 'חמצון אירובי מניב פי ~15 יותר ATP מגליקוליזה בזכות צימוד כימיוסמוטי', 165, 157, 290, 7.6, 'label2', 500),
      ].join(''));
    },

    cell_ch14_unit2_etc_redox_supercomplex(fitTxt) {
      return svgWrap(fitTxt, 'שרשרת הנשימה: I–IV, Q-cycle, ציאניד ו-Proton Wires', [
        box(12, 26, 67, 74, 'tint-accent', 'accent'),
        txt(fitTxt, 'Complex I', 45, 42, 60, 8.1, 'accent', 700),
        txt(fitTxt, 'NADH -320 mV', 45, 56, 60, 7.3, 'label', 500),
        txt(fitTxt, 'הליקס 6 nm', 45, 70, 60, 7.4, 'label2', 500),
        txt(fitTxt, 'שאיבת 4 H⁺', 45, 86, 60, 8.0, 'danger', 700),
        lineArr(80, 62, 88, 62, 'accent', 'w2a-arr'),
        box(89, 26, 67, 74, 'surface', 'sep'),
        txt(fitTxt, 'II (FADH₂)', 122, 42, 60, 8.1, 'label', 700),
        txt(fitTxt, 'Succinate→Q', 122, 56, 60, 7.3, 'label2', 500),
        txt(fitTxt, 'נשא Q בשומן', 122, 70, 60, 7.3, 'label', 500),
        txt(fitTxt, 'אפס H⁺', 122, 86, 60, 8.0, 'warning', 700),
        lineArr(157, 62, 165, 62, 'accent', 'w2a-arr'),
        box(166, 26, 67, 74, 'tint-warning', 'warning'),
        txt(fitTxt, 'Complex III', 199, 42, 60, 8.1, 'warning', 700),
        txt(fitTxt, 'מחזור Q כפול', 199, 56, 60, 7.4, 'label', 600),
        txt(fitTxt, 'Rieske → Cyt c', 199, 70, 60, 7.3, 'label2', 500),
        txt(fitTxt, 'שאיבה כפולה', 199, 86, 60, 7.8, 'danger', 700),
        lineArr(234, 62, 242, 62, 'accent', 'w2a-arr'),
        box(243, 26, 75, 74, 'tint-danger', 'danger'),
        txt(fitTxt, 'Complex IV', 280, 42, 68, 8.1, 'danger', 700),
        txt(fitTxt, 'heme a₃–Cu', 280, 56, 68, 7.5, 'label', 600),
        txt(fitTxt, 'O₂ (+820)→H₂O', 280, 70, 68, 7.3, 'label', 500),
        txt(fitTxt, 'נחסם בציאניד!', 280, 86, 68, 7.6, 'danger', 700),
        box(12, 108, 306, 58, 'tint-success', 'success'),
        txt(fitTxt, 'ΔG₀ = -n(0.096)ΔE′₀ (-109 kJ/e⁻) · מניעת רדיקל O₂•⁻', 165, 125, 290, 8.0, 'success', 700),
        txt(fitTxt, 'סופרקומפלקסים עם Cardiolipin · חוטי Proton wires (פי 40 מהר ממים)', 165, 141, 290, 7.6, 'label', 500),
        txt(fitTxt, 'קומפלקס IV אחראי לכ-90% מצריכת ה-O₂ (ציאניד משתק את ברזל ההם)', 165, 155, 290, 7.6, 'label2', 500),
      ].join(''));
    },

    cell_ch14_unit3_atp_synthase_carriers_evolution(fitTxt) {
      return svgWrap(fitTxt, 'F₁F₀ ATP Synthase (c-ring, דימרים, ΔG) מול UCP ונשאי ΔV', [
        box(12, 26, 154, 88, 'tint-accent', 'accent'),
        txt(fitTxt, 'טורבינת F₁F₀ (~8,000 rpm)', 89, 41, 142, 8.1, 'accent', 700),
        txt(fitTxt, 'סטאטור: α₃β₃ + גבעול היקפי δ + a', 89, 55, 142, 7.5, 'label', 600),
        txt(fitTxt, 'רוטור: טבעת c + ציר γ/ε (3 ATP/סיבוב)', 89, 69, 142, 7.5, 'label', 500),
        txt(fitTxt, 'יונקים c=8 (~3 H⁺) · כלורופלסט 14 (~5)', 89, 83, 142, 7.4, 'success', 700),
        txt(fitTxt, 'שורות דימרים: עקמומיות ו-Proton sink', 89, 98, 142, 7.5, 'warning', 600),
        box(172, 26, 146, 88, 'tint-warning', 'warning'),
        txt(fitTxt, 'ΔG, נשאים והפרדת התרה', 245, 41, 134, 8.1, 'warning', 700),
        txt(fitTxt, 'ΔG בתא -46..-54 מול ΔG₀ -30.5', 245, 56, 134, 7.5, 'danger', 700),
        txt(fitTxt, 'נשא ADP³⁻ / ATP⁴⁻ מונע ממתח ΔV', 245, 70, 134, 7.5, 'label', 600),
        txt(fitTxt, 'UCP בשומן חום = חום (DNP רעיל)', 245, 84, 134, 7.5, 'danger', 600),
        txt(fitTxt, 'חיידקים אלקליפילים = מפל Na⁺', 245, 98, 134, 7.5, 'success', 600),
        box(12, 121, 306, 44, 'surface', 'sep'),
        txt(fitTxt, 'תשואת גלוקוז מלאה: כ-30 ATP (יחס 2.5 ל-NADH ו-1.5 ל-FADH₂)', 165, 138, 290, 7.8, 'label', 700),
        txt(fitTxt, 'מכונה הפיכה: בירידת מפל פועלת כמשאבת H⁺ תלויית-ATP (כמו V-ATPase)', 165, 154, 290, 7.6, 'label2', 500),
      ].join(''));
    },

    cell_ch14_unit4_chloroplasts_calvin_zscheme(fitTxt) {
      return svgWrap(fitTxt, 'כלורופלסט: Z-scheme, זרימה מעגלית, קלווין/C₄ ו-O₂ ימי', [
        box(12, 26, 198, 78, 'tint-success', 'success'),
        txt(fitTxt, 'Z-scheme בתילקואיד (ΔpH 2–3 יחידות!)', 111, 41, 186, 8.0, 'success', 700),
        txt(fitTxt, 'H₂O (Mn₄Ca) → PSII → PQ → Cyt b6-f → pC', 111, 56, 186, 7.5, 'label', 600),
        txt(fitTxt, '→ PSI (P700, A₀ -1000 mV) → Fd → FNR', 111, 70, 186, 7.5, 'accent', 600),
        txt(fitTxt, 'זרימה מעגלית (Fd → b6-f): רק ATP נוסף', 111, 84, 186, 7.6, 'warning', 700),
        txt(fitTxt, 'אנטנות LHC מעבירות תהודה (ללא e⁻)', 111, 97, 186, 7.5, 'label2', 500),
        box(216, 26, 102, 78, 'tint-accent', 'accent'),
        txt(fitTxt, 'קלווין בסטרומה', 267, 41, 92, 8.1, 'accent', 700),
        txt(fitTxt, 'מעטפת אטומה ל-ATP', 267, 56, 92, 7.5, 'danger', 600),
        txt(fitTxt, '9 ATP + 6 NADPH → G3P', 267, 70, 92, 7.4, 'label', 600),
        txt(fitTxt, 'אגירת עמילן / סוכרוז', 267, 84, 92, 7.5, 'success', 700),
        txt(fitTxt, 'C₄ (Bundle) · Pyrenoid', 267, 97, 92, 7.4, 'label2', 500),
        box(12, 111, 306, 55, 'surface', 'sep'),
        txt(fitTxt, 'nH₂O + nCO₂ + Light → (CH₂O)ₙ + nO₂', 165, 128, 290, 8.1, 'label', 700),
        txt(fitTxt, 'ציאנובקטריה (~3 מיליארד שנה) חמצנו Fe²⁺ ימי לפני הצטברות O₂ (~2 מיליארד)', 165, 144, 290, 7.5, 'label2', 500),
        txt(fitTxt, 'Rubisco (~50% מחלבון הכלורופלסט) מוגן מפוטורספירציה בצמחי C₄ (תירס)', 165, 158, 290, 7.5, 'success', 600),
      ].join(''));
    },

    cell_ch14_unit5_organelle_genetics_inheritance(fitTxt) {
      return svgWrap(fitTxt, 'גנומיקת אברונים (mtDNA מול cpDNA) והורשה אמהית', [
        box(12, 26, 150, 78, 'tint-danger', 'danger'),
        txt(fitTxt, 'mtDNA אנושי (16,569 bp)', 87, 41, 138, 8.1, 'danger', 700),
        txt(fitTxt, '13 חלבונים, 2 rRNA, 22 tRNA', 87, 56, 138, 7.6, 'label', 600),
        txt(fitTxt, '"2/3" wobble (טריפנוזומים: 0)', 87, 70, 138, 7.5, 'label', 500),
        txt(fitTxt, 'קוד שונה: UGA=Trp, AGA/AGG=STOP', 87, 84, 138, 7.4, 'warning', 700),
        txt(fitTxt, 'חלוקת Dynamin מבחוץ (×100 מוטציות)', 87, 97, 138, 7.5, 'danger', 600),
        box(168, 26, 150, 78, 'tint-success', 'success'),
        txt(fitTxt, 'כלורופלסט cpDNA (70–200 kb)', 243, 41, 138, 8.0, 'success', 700),
        txt(fitTxt, '80–90 חלבונים, ≥37 tRNA (מעל 95% מהגרעין)', 243, 56, 138, 7.4, 'label', 600),
        txt(fitTxt, 'התחלת fMet · רגיש לאנטיביוטיקה', 243, 70, 138, 7.5, 'label', 500),
        txt(fitTxt, 'עריכת RNA (C → U) מן הפונדקאי', 243, 84, 138, 7.5, 'accent', 700),
        txt(fitTxt, 'חלוקה מבפנים בטבעת FtsZ', 243, 97, 138, 7.5, 'success', 600),
        box(12, 112, 306, 54, 'surface', 'sep'),
        txt(fitTxt, 'תורשה אמהית (ביצית ~100,000 עותקים · זרע מושמד באוטופגיה)', 165, 128, 290, 7.9, 'label', 700),
        txt(fitTxt, 'אם חולה מורישה לבנים ולבנות, רק בנות ממשיכות · הפרדה מיטוטית → שריר ומוח', 165, 143, 290, 7.5, 'danger', 600),
        txt(fitTxt, 'פגם בגן מיטוכונדריאלי גרעיני מורש מנדליאנית · בצמחים עלים מנומרים', 165, 157, 290, 7.5, 'label2', 500),
      ].join(''));
    },

    cell_ch15_unit1_principles_switches_feedback(fitTxt) {
      return svgWrap(fitTxt, 'עקרונות איתות, תחומי SH2/SH3/PH, Turnover ומשובים', [
        box(12, 26, 148, 78, 'tint-accent', 'accent'),
        txt(fitTxt, 'מתגים ומודולים בשער AND', 86, 41, 136, 8.1, 'accent', 700),
        txt(fitTxt, 'ACh: לב ורוק (אותו GPCR) מול שלד', 86, 55, 136, 7.5, 'label', 600),
        txt(fitTxt, 'זרחון (אין Tyr-קינאז בשמרים) · GEF/GAP', 86, 69, 136, 7.4, 'label', 500),
        txt(fitTxt, 'SH2/PTB→pTyr · SH3→Pro · PH→PIP', 86, 83, 136, 7.6, 'success', 700),
        txt(fitTxt, 'איתות: מגע, פאראקריני, סינפטי, אנדוקריני', 86, 96, 136, 7.4, 'label2', 500),
        box(166, 26, 152, 78, 'tint-warning', 'warning'),
        txt(fitTxt, 'דינמיקה: Turnover ומשובים', 242, 41, 140, 8.1, 'warning', 700),
        txt(fitTxt, 't½ קצר מזרז עלייה וגם כיבוי!', 242, 56, 140, 7.7, 'danger', 700),
        txt(fitTxt, 'משוב חיובי חזק = בי-סטבילי (0% / 100%)', 242, 70, 140, 7.5, 'label', 600),
        txt(fitTxt, 'ממוצע אוכלוסייה מסווה סף בודד', 242, 83, 140, 7.5, 'label2', 500),
        txt(fitTxt, 'משוב שלילי: קצר=הסתגלות · ארוך=תנודות', 242, 97, 140, 7.4, 'success', 600),
        box(12, 111, 306, 55, 'surface', 'sep'),
        txt(fitTxt, 'הסתגלות (Adaptation) לאורך 4–6 סדרי גודל (מתילציה וקינאזות)', 165, 128, 290, 7.9, 'label', 700),
        txt(fitTxt, 'ריכוז GTP פי ~10 מ-GDP · כ-30–50% מחלבוני התא מזורחנים · גלאי צירוף', 165, 144, 290, 7.6, 'label2', 500),
      ].join(''));
    },

    cell_ch15_unit2_gpcrs_camp_ca_vision_no(fitTxt) {
      return svgWrap(fitTxt, 'GPCRs: רעלני Gs/Gi, Ca²⁺/CaMKII, ריח/ראייה ו-NO', [
        box(12, 26, 98, 76, 'tint-danger', 'danger'),
        txt(fitTxt, 'Gs / Gi + cAMP', 61, 41, 88, 8.1, 'danger', 700),
        txt(fitTxt, 'כולרה: Gαs-GTP דולק', 61, 56, 88, 7.5, 'danger', 600),
        txt(fitTxt, 'שעלת: Gαi-GDP כבוי', 61, 70, 88, 7.5, 'label', 600),
        txt(fitTxt, 'RGS=GAP · PKA/AKAP', 61, 84, 88, 7.4, 'label2', 500),
        box(116, 26, 98, 76, 'tint-warning', 'warning'),
        txt(fitTxt, 'Gq → PLCβ → Ca²⁺', 165, 41, 88, 8.1, 'warning', 700),
        txt(fitTxt, 'IP₃ (CICR) + DAG/PKC', 165, 56, 88, 7.5, 'label', 600),
        txt(fitTxt, 'גלים ← CaMKII (12 יח׳)', 165, 70, 88, 7.5, 'warning', 700),
        txt(fitTxt, 'זיכרון באוטופוספורילציה', 165, 84, 88, 7.4, 'label2', 500),
        box(220, 26, 98, 76, 'tint-accent', 'accent'),
        txt(fitTxt, 'קצב לב, ריח וראייה', 269, 41, 88, 8.1, 'accent', 700),
        txt(fitTxt, 'לב: Gi Gβγ פותח K⁺', 269, 56, 88, 7.5, 'label', 600),
        txt(fitTxt, 'ריח: ↑cAMP (דפולריזציה)', 269, 70, 88, 7.5, 'success', 600),
        txt(fitTxt, 'ראייה: ↓cGMP (היפר!)', 269, 84, 88, 7.5, 'danger', 700),
        box(12, 110, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'גז NO (ניטרוגליצרין) וכיבוי GPCR (GRK + Arrestin)', 165, 126, 290, 8.0, 'label', 700),
        txt(fitTxt, 'NO קושר Fe ב-sGC ← ↑cGMP (Viagra חוסמת PDE) · GRK + Arrestin (קלתרין)', 165, 141, 290, 7.6, 'label2', 500),
        txt(fitTxt, 'בראייה: ↓Ca²⁺ מכבה תגובת אור דרך GC לשיקום cGMP לצד RK ו-Arrestin', 165, 155, 290, 7.6, 'accent', 600),
      ].join(''));
    },

    cell_ch15_unit3_rtks_ras_pi3k_jak_tgfb(fitTxt) {
      return svgWrap(fitTxt, 'RTKs (EGFR), Ras/MAPK, PI3K/mTOR, JAK–STAT ו-TGFβ', [
        box(12, 26, 150, 78, 'tint-accent', 'accent'),
        txt(fitTxt, 'RTKs → Ras → MAPK ו-PI3K', 87, 41, 138, 8.0, 'accent', 700),
        txt(fitTxt, 'EGFR א-סימטרי: Activator→Receiver', 87, 56, 138, 7.5, 'label', 600),
        txt(fitTxt, 'c-Cbl (פירוק) מול NGF–TrkA אקסוני', 87, 70, 138, 7.5, 'label2', 500),
        txt(fitTxt, 'Grb2/Sos→Ras (30% סרטן)→Raf/Mek/Erk', 87, 84, 138, 7.4, 'danger', 600),
        txt(fitTxt, 'PI3K→PIP₃ (PTEN)→mTORC2+PDK1→Akt', 87, 97, 138, 7.4, 'success', 700),
        box(168, 26, 150, 78, 'tint-warning', 'warning'),
        txt(fitTxt, 'ליזוזום mTORC1, JAK ו-TGFβ', 243, 41, 138, 8.0, 'warning', 700),
        txt(fitTxt, 'mTORC1 (רגיש רפמיצין): Rag + Rheb', 243, 56, 138, 7.5, 'warning', 700),
        txt(fitTxt, 'Akt מזרחן Bad → 14-3-3 → שחרור Bcl2', 243, 70, 138, 7.4, 'label', 500),
        txt(fitTxt, 'ציטוקין JAK→STAT (דימר SH2–pY)', 243, 84, 138, 7.5, 'label', 600),
        txt(fitTxt, 'TGFβ Ser/Thr: SARA (+) מול Smurf (-)', 243, 97, 138, 7.4, 'accent', 600),
        box(12, 112, 306, 54, 'surface', 'sep'),
        txt(fitTxt, 'בקרות ואינטגרציה תוך-תאית (הצלבת מסלולים ופיגומים)', 165, 128, 290, 8.0, 'label', 700),
        txt(fitTxt, 'mTORC2 (rictor) עמיד לרפמיצין · PTEN הורס PIP₃ (PLC לא חותכת) · FAK/Src', 165, 143, 290, 7.5, 'label2', 500),
        txt(fitTxt, 'דילוג Smads גרעין↔ציטוזול קורא מינון ומשך · Eph–Ephexin–RhoA מקריס קונוס', 165, 157, 290, 7.5, 'label', 500),
      ].join(''));
    },

    cell_ch15_unit4_notch_wnt_hh_nfkb_nuclear_clock(fitTxt) {
      return svgWrap(fitTxt, 'מסלולי היפוך מדיכוי (Notch/Wnt/Hh), NFκB ושעונים', [
        box(12, 26, 98, 76, 'tint-accent', 'accent'),
        txt(fitTxt, 'Notch (מגע)', 61, 41, 88, 8.2, 'accent', 700),
        txt(fitTxt, 'שלושה חיתוכים קבועים', 61, 56, 88, 7.5, 'label', 600),
        txt(fitTxt, 'γ-secretase (Presenilin)', 61, 70, 88, 7.4, 'danger', 600),
        txt(fitTxt, 'אלצהיימר · Rbpsuh', 61, 84, 88, 7.5, 'label2', 500),
        box(116, 26, 98, 76, 'tint-warning', 'warning'),
        txt(fitTxt, 'Wnt (קשור-שומן)', 165, 41, 88, 8.1, 'warning', 700),
        txt(fitTxt, 'מעכב APC/Axin/GSK3', 165, 56, 88, 7.5, 'label', 600),
        txt(fitTxt, 'מציל β-catenin (Groucho)', 165, 70, 88, 7.4, 'label', 500),
        txt(fitTxt, 'APC ב-80% סרטן מעי', 165, 84, 88, 7.5, 'danger', 700),
        box(220, 26, 98, 76, 'tint-success', 'success'),
        txt(fitTxt, 'Hedgehog (שערה)', 269, 41, 88, 8.1, 'success', 700),
        txt(fitTxt, 'Patched (כולסטרול)→Smo', 269, 56, 88, 7.4, 'label', 600),
        txt(fitTxt, 'חסר Patched → BCC', 269, 70, 88, 7.5, 'danger', 600),
        txt(fitTxt, 'Cyclopamine · Gli2', 269, 84, 88, 7.5, 'accent', 600),
        box(12, 110, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'תנודות NFκB (TNFα ממושך) ושעון צירקדי (24h)', 165, 126, 290, 8.0, 'label', 700),
        txt(fitTxt, 'IKK הורס IκB ← NFκB משעתק IκBα ← תנודות לגן B · קולטני גרעין ו-PPARs', 165, 141, 290, 7.5, 'label2', 500),
        txt(fitTxt, 'זבוב: שעתוק Tim–Per (איפוס Cryptochrome) · ציאנובקטריה במבחנה: KaiA/B/C + ATP', 165, 155, 290, 7.5, 'success', 600),
      ].join(''));
    },

    cell_ch15_unit5_plant_signaling_hormones_light(fitTxt) {
      return svgWrap(fitTxt, 'צמחים: חסרים, Bri1, היפוך אתילן, אוקסין ואור', [
        box(12, 26, 150, 76, 'tint-danger', 'danger'),
        txt(fitTxt, 'חסרים מול מעל 300 Ser/Thr', 87, 41, 138, 8.0, 'danger', 700),
        txt(fitTxt, 'חסרי cAMP, קולטני גרעין, JAK/STAT,', 87, 56, 138, 7.4, 'label', 500),
        txt(fitTxt, 'TGFβ, Notch, Wnt, Hh (RTK נדיר)', 87, 69, 138, 7.4, 'label', 500),
        txt(fitTxt, 'סטרואיד ברסינוסטרואיד נקלט ב-Bri1', 87, 83, 138, 7.5, 'success', 700),
        txt(fitTxt, 'אתילן (ER): ריק מדליק CTR1 להרס EIN3', 87, 96, 138, 7.4, 'accent', 600),
        box(168, 26, 150, 76, 'tint-success', 'success'),
        txt(fitTxt, 'אוקסין בשורש וחישת אור', 243, 41, 138, 8.0, 'success', 700),
        txt(fitTxt, 'קולטן גרעין לא-הומולוגי: Aux/IAA → ARF', 243, 56, 138, 7.4, 'label', 600),
        txt(fitTxt, 'נשאי ייצוא מסיטים אוקסין לתחתית השורש', 243, 70, 138, 7.4, 'label2', 500),
        txt(fitTxt, 'מעכב התארכות למטה ← מתכופף מטה', 243, 83, 138, 7.5, 'warning', 700),
        txt(fitTxt, 'Phytochrome (צמחים בלבד) = אדום/תת-אדום', 243, 96, 138, 7.4, 'danger', 600),
        box(12, 110, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'פוטופרוטאינים באור כחול: Phototropin ו-Cryptochrome', 165, 127, 290, 8.0, 'label', 700),
        txt(fitTxt, 'Phototropin לפוטוטרופיזם · Cryptochrome צאצא פוטוליאז ללא תיקון DNA (גם בחיות)', 165, 143, 290, 7.5, 'label2', 500),
        txt(fitTxt, 'צמחים פורחים וחיות התפתחו לרב-תאיות עצמאית (פטריות קרובות בהרבה לחיות)', 165, 157, 290, 7.5, 'accent', 600),
      ].join(''));
    },
  });
})();
// === WAVE 2B SVGS START ===
;(function () {
  const { svgWrap, box, txt, lineArr } = window.WAVE_SVG_HELPERS;

  Object.assign(window.WAVE_DIAGRAM_RENDERERS, {
    // ── Ch. 16: The Cytoskeleton (5 diagrams) ──
    cell_ch16_unit1_dynamics_treadmilling_drugs(fitTxt) {
      return svgWrap(fitTxt, 'שלד התא (Re~10⁻⁴): שלוש מערכות, Treadmilling ורעלים', [
        box(12, 26, 94, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'Actin (8 nm, ATP)', 59, 41, 86, 8.0, 'accent', 700),
        txt(fitTxt, 'קורטקס · נדידה', 59, 55, 86, 7.6, 'label', 500),
        txt(fitTxt, 'גמיש יחסית', 59, 69, 86, 7.4, 'label2', 500),
        txt(fitTxt, 'Phalloidin · Cytochalasin', 59, 83, 86, 7.1, 'success', 600),
        box(118, 26, 94, 66, 'tint-warning', 'warning'),
        txt(fitTxt, 'MT (25 nm, GTP)', 165, 41, 86, 8.0, 'warning', 700),
        txt(fitTxt, 'קשיחים פי מעל 10', 165, 55, 86, 7.5, 'label', 600),
        txt(fitTxt, 'כישור · אברונים', 165, 69, 86, 7.4, 'label2', 500),
        txt(fitTxt, 'Taxol · Colchicine', 165, 83, 86, 7.3, 'danger', 600),
        box(224, 26, 94, 66, 'tint-success', 'success'),
        txt(fitTxt, 'IF (~10 nm, ללא ATP)', 271, 41, 86, 7.8, 'success', 700),
        txt(fitTxt, 'אלסטי פי 3 · כבל', 271, 55, 86, 7.5, 'label', 500),
        txt(fitTxt, 'א-קוטבי (32 סלילים)', 271, 69, 86, 7.3, 'label2', 500),
        txt(fitTxt, 'ללא התרופות הנ״ל', 271, 83, 86, 7.3, 'label2', 500),
        box(12, 102, 306, 64, 'surface', 'sep'),
        txt(fitTxt, 'במצב אחיד: Cc(−) = Cc(+), אך הידרוליזה יוצרת Cc(D) מעל Cc(T)', 165, 117, 294, 7.9, 'label', 700),
        `<line x1="80" y1="133" x2="118" y2="133" stroke="var(--danger)" stroke-width="2.5" stroke-linecap="round"/>`,
        `<line x1="212" y1="133" x2="250" y2="133" stroke="var(--success)" stroke-width="2.5" stroke-linecap="round"/>`,
        `<rect x="122" y="125" width="86" height="16" rx="4" fill="var(--accent)"/>`,
        txt(fitTxt, 'מינוס D מתפרק', 44, 136, 62, 7.6, 'danger', 700),
        txt(fitTxt, 'Treadmilling', 165, 136, 80, 7.8, 'surface', 700),
        txt(fitTxt, 'פלוס T גדל', 286, 136, 60, 7.6, 'success', 700),
        txt(fitTxt, 'מייצבים: Phalloidin, Taxol · מפרקים: Cytochalasin B, Latrunculin, Colchicine', 165, 156, 294, 7.4, 'label2', 600),
      ].join(''));
    },

    cell_ch16_unit2_actin_arp_formin_migration(fitTxt) {
      return svgWrap(fitTxt, 'נוקלאטורים (Arp2/3 vs Formin), מווסתים ונדידה', [
        box(12, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'Arp2/3 (+ NPF / ActA)', 86, 40, 138, 8.1, 'accent', 700),
        txt(fitTxt, 'יושב בקצה המינוס · ענף 70°', 86, 54, 138, 7.6, 'label', 600),
        txt(fitTxt, 'Listeria + כיפה + Cofilin', 86, 68, 138, 7.4, 'label2', 500),
        txt(fitTxt, 'מזין Lamellipodia / אמבואיד', 86, 83, 138, 7.4, 'success', 600),
        box(170, 26, 148, 68, 'tint-success', 'success'),
        txt(fitTxt, 'Formin + Profilin vs Thymosin', 244, 40, 138, 8.0, 'success', 700),
        txt(fitTxt, 'רוכב על הפלוס · סיב ישר', 244, 54, 138, 7.6, 'label', 600),
        txt(fitTxt, 'Cofilin (ADP), CapZ(+), Tropomodulin(−)', 244, 68, 138, 7.3, 'label2', 500),
        txt(fitTxt, 'צולבים: Fimbrin · α-actinin · Filamin', 244, 83, 138, 7.3, 'warning', 600),
        box(12, 104, 94, 62, 'surface', 'sep'),
        txt(fitTxt, 'מזנכימלית', 59, 120, 86, 8.1, 'label', 700),
        txt(fitTxt, 'פחות מ-1 µm/min', 59, 135, 86, 7.5, 'danger', 600),
        txt(fitTxt, 'Focal adhesions חזקים', 59, 151, 86, 7.3, 'label2', 500),
        box(118, 104, 94, 62, 'tint-accent', 'accent'),
        txt(fitTxt, 'אמבואידית', 165, 120, 86, 8.1, 'accent', 700),
        txt(fitTxt, 'מהירה פי מאות (3D)', 165, 135, 86, 7.5, 'success', 600),
        txt(fitTxt, 'Pseudopodia של Arp2/3', 165, 151, 86, 7.3, 'label2', 500),
        box(224, 104, 94, 62, 'tint-warning', 'warning'),
        txt(fitTxt, 'Blebbing', 271, 120, 86, 8.1, 'warning', 700),
        txt(fitTxt, 'לחץ הידרוסטטי אחורי', 271, 135, 86, 7.5, 'label', 600),
        txt(fitTxt, 'התנתקות קרום מקורטקס', 271, 151, 86, 7.3, 'label2', 500),
      ].join(''));
    },

    cell_ch16_unit3_myosin_cycle_sarcomere_reg(fitTxt) {
      return svgWrap(fitTxt, 'מחזור Myosin II (~5% מגע), סרקומר מול שריר חלק', [
        box(12, 26, 200, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'מחזור Myosin II (כ-300 ראשים לעבה)', 112, 40, 190, 8.0, 'accent', 700),
        txt(fitTxt, 'ATP ← ניתוק מ-Rigor ← הידרוליזת דריכה', 112, 55, 190, 7.6, 'label', 600),
        txt(fitTxt, 'יציאת Pᵢ ← Power stroke (~5 nm)', 112, 70, 190, 7.8, 'success', 700),
        txt(fitTxt, 'Myosin V (30–40 nm רציף) · VI (מינוס בלבד)', 112, 84, 190, 7.3, 'warning', 700),
        box(222, 26, 96, 68, 'surface', 'sep'),
        txt(fitTxt, 'סרקומר (2.2 µm)', 270, 40, 88, 8.0, 'label', 700),
        txt(fitTxt, 'Z: CapZ + α-actinin', 270, 54, 88, 7.4, 'label2', 500),
        txt(fitTxt, 'Nebulin (אורך) · Tropomodulin', 270, 68, 88, 7.2, 'label2', 500),
        txt(fitTxt, 'Titin מ-Z ל-M (קפיץ)', 270, 83, 88, 7.4, 'accent', 600),
        box(12, 104, 148, 62, 'tint-success', 'success'),
        txt(fitTxt, 'שריר שלד ולב (מהיר · ms)', 86, 120, 138, 8.0, 'success', 700),
        txt(fitTxt, '4 Ca²⁺ → Troponin C', 86, 136, 138, 7.6, 'label', 600),
        txt(fitTxt, 'שחרור I והזזת Tropomyosin', 86, 152, 138, 7.5, 'label2', 500),
        box(170, 104, 148, 62, 'tint-warning', 'warning'),
        txt(fitTxt, 'שריר חלק (ללא Troponin · 10× איטי)', 244, 120, 138, 7.9, 'warning', 700),
        txt(fitTxt, 'Ca²⁺/Calmodulin → MLCK', 244, 136, 138, 7.6, 'label', 600),
        txt(fitTxt, 'זרחון מיוזין לפתיחה והתלכדות', 244, 152, 138, 7.4, 'label2', 500),
      ].join(''));
    },

    cell_ch16_unit4_microtubules_dynamic_motors_cilia(fitTxt) {
      return svgWrap(fitTxt, 'מיקרוטובולים (13), מווסתי דינמיקה, מנועים ו-9+2', [
        box(12, 26, 306, 62, 'surface', 'sep'),
        txt(fitTxt, '13 פרוטופילמנטים (Seam): מינוס α ב-γ-TuRC (צנטריול SAS-6; צמח Augmin)', 165, 41, 294, 7.8, 'accent', 700),
        txt(fitTxt, 'פלוס β עם כיפת GTP: EB1 גדל · XMAP215 מאיץ · Kinesin-13 קטסטרופה', 165, 57, 294, 7.5, 'label', 600),
        txt(fitTxt, 'Stathmin (כובל 2 דימרים) · Katanin (קוטע אך יוצר איי GTP ל-Rescue)', 165, 73, 294, 7.5, 'success', 600),
        box(12, 98, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'Kinesins מול Dyneins', 86, 113, 138, 8.1, 'accent', 700),
        txt(fitTxt, 'Kinesin-1 (+, 8 nm) · Kinesin-5', 86, 128, 138, 7.5, 'label', 500),
        txt(fitTxt, 'חריג: Kinesin-14 למינוס', 86, 142, 138, 7.6, 'warning', 700),
        txt(fitTxt, 'Dynein (+Dynactin) למינוס (אין 1 בצמח)', 86, 156, 138, 7.2, 'danger', 600),
        box(170, 98, 148, 68, 'tint-danger', 'danger'),
        txt(fitTxt, 'סיליית 9+2 ותסמונת קרטגנר', 244, 113, 138, 8.0, 'danger', 700),
        txt(fitTxt, 'Basal body (9 שלשות) ← 9+2', 244, 128, 138, 7.5, 'label', 600),
        txt(fitTxt, 'פגם Axonemal dynein (PCD):', 244, 142, 138, 7.5, 'label', 600),
        txt(fitTxt, 'Situs inversus · עקרות · ריאות', 244, 156, 138, 7.4, 'accent', 600),
      ].join(''));
    },

    cell_ch16_unit5_ifs_septins_polarity_rac_rho(fitTxt) {
      return svgWrap(fitTxt, 'סיבי ביניים (32), חיידקים וקוטביות התא (PAR / Rac–Rho)', [
        box(12, 26, 148, 66, 'tint-success', 'success'),
        txt(fitTxt, 'IF (70 גנים, ללא ATP, אין בחרקים)', 86, 40, 138, 7.8, 'success', 700),
        txt(fitTxt, 'דימר ← טטרמר א-קוטבי ← 8 (32)', 86, 54, 138, 7.5, 'label', 600),
        txt(fitTxt, 'קרטין (EBS) · NF (ALS) · Desmin', 86, 68, 138, 7.4, 'label2', 500),
        txt(fitTxt, 'Plectin + גשר גרעין SUN–KASH', 86, 82, 138, 7.4, 'accent', 600),
        box(170, 26, 148, 66, 'surface', 'sep'),
        txt(fitTxt, 'Septins ופרוקריוטים', 244, 40, 138, 8.1, 'label', 700),
        txt(fitTxt, 'Septin (GTP; שמר/שערה, אין בצמח)', 244, 54, 138, 7.3, 'label2', 500),
        txt(fitTxt, 'MreB / ParM (אקטין) · Crescentin', 244, 68, 138, 7.4, 'label', 600),
        txt(fitTxt, 'FtsZ (טובולין בחיידק וכלורופלסט)', 244, 82, 138, 7.4, 'warning', 700),
        box(12, 102, 306, 64, 'tint-accent', 'accent'),
        txt(fitTxt, 'קוטביות: Cdc42→PAK→GEF (ניצן יחיד) · אפיתל: PAR+Crumbs ⊣⊢ Scribble', 165, 118, 294, 7.7, 'accent', 700),
        box(22, 128, 128, 30, 'tint-success', 'success', 5),
        txt(fitTxt, 'חזית: Gi→PIP₃→Rac→WAVE', 86, 141, 120, 7.4, 'success', 700),
        txt(fitTxt, 'Arp2/3 + Cdc42 + מצפן +TIPs', 86, 152, 120, 7.1, 'label2', 500),
        lineArr(152, 143, 178, 143, 'danger'),
        box(180, 128, 128, 30, 'tint-danger', 'danger', 5),
        txt(fitTxt, 'אחור: G₁₂/₁₃→Rho→ROCK', 244, 141, 120, 7.4, 'danger', 700),
        txt(fitTxt, 'LIMK⊣Cofilin + כיווץ Myosin II', 244, 152, 120, 7.1, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 17: The Cell Cycle (5 diagrams) ──
    cell_ch17_unit1_phases_cdk_switches(fitTxt) {
      return svgWrap(fitTxt, 'שעון 24 שעות ומתג M-Cdk ↔ PP2A-B55 ו-APC/C', [
        box(12, 26, 148, 66, 'surface', 'sep'),
        txt(fitTxt, '23h אינטרפאזה + M מתחת לשעה', 86, 40, 138, 7.9, 'accent', 700),
        txt(fitTxt, 'G1 (Start/G0) → S (10–12h, 35% EdU)', 86, 55, 138, 7.4, 'label', 600),
        txt(fitTxt, 'Fucci: Geminin (APC/C) vs Cdt1', 86, 69, 138, 7.3, 'label2', 500),
        txt(fitTxt, 'Cyclin D/E/A/B (רמת Cdk קבועה)', 86, 83, 138, 7.4, 'success', 600),
        box(170, 26, 148, 66, 'tint-warning', 'warning'),
        txt(fitTxt, 'משוב כפול בכניסה למיטוזה', 244, 40, 138, 8.0, 'warning', 700),
        txt(fitTxt, 'M-Cdk מדליק Cdc25 ומכבה Wee1', 244, 55, 138, 7.5, 'label', 600),
        txt(fitTxt, 'M-Cdk → Greatwall → Ensa', 244, 69, 138, 7.5, 'danger', 600),
        txt(fitTxt, 'משתק PP2A-B55 (ואנטגוניזם הפוך)', 244, 83, 138, 7.3, 'label2', 500),
        box(12, 102, 148, 64, 'tint-accent', 'accent'),
        txt(fitTxt, 'APC/C–Cdc20 ← APC/C–Cdh1', 86, 118, 138, 7.9, 'accent', 700),
        txt(fitTxt, 'M-Cdk מדליק Cdc20 (Securin, Cyclins)', 86, 134, 138, 7.3, 'label', 500),
        txt(fitTxt, 'ירידת Cdk ← Cdh1 + p27/Sic1 ב-G1', 86, 150, 138, 7.3, 'success', 600),
        box(170, 102, 148, 64, 'tint-success', 'success'),
        txt(fitTxt, 'SCF, CKIs ו-CAK', 244, 118, 138, 8.0, 'success', 700),
        txt(fitTxt, 'SCF פעיל תמיד (F-box ליעד מזורחן)', 244, 134, 138, 7.3, 'label', 600),
        txt(fitTxt, 'CAK פותח T-loop · p27 חוסם ATP', 244, 150, 138, 7.3, 'label2', 500),
      ].join(''));
    },

    cell_ch17_unit2_sphase_licensing_cohesin(fitTxt) {
      return svgWrap(fitTxt, 'שלב S: רישוי ב-G1 מול הצתה ב-S, Cohesin וצנטרוזום', [
        box(12, 26, 142, 74, 'tint-success', 'success'),
        txt(fitTxt, '1. רישוי (M מאוחרת / G1)', 83, 41, 132, 8.0, 'success', 700),
        txt(fitTxt, 'Cdk כבוי · APC/C–Cdh1 הורס Geminin', 83, 56, 132, 7.3, 'label', 600),
        txt(fitTxt, 'ORC + Cdc6 + Cdt1 טוענים 2×Mcm', 83, 71, 132, 7.5, 'accent', 700),
        txt(fitTxt, 'מקור מוכן אך לא פעיל (ATP)', 83, 86, 132, 7.3, 'label2', 500),
        lineArr(155, 63, 175, 63, 'accent'),
        box(176, 26, 142, 74, 'tint-warning', 'warning'),
        txt(fitTxt, '2. ירי וחסימה (שלב S)', 247, 41, 132, 8.0, 'warning', 700),
        txt(fitTxt, 'S-Cdk + DDK → CMG (Cdc45-Mcm-GINS)', 247, 56, 132, 7.2, 'label', 600),
        txt(fitTxt, 'חסימת רישוי: זרחון ORC ו-Cdc6', 247, 71, 132, 7.3, 'danger', 600),
        txt(fitTxt, 'צבירת Geminin + הרס Cdt1 ב-CRL4–Cdt2', 247, 86, 132, 7.1, 'danger', 600),
        box(12, 110, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'טבעת Cohesin (Smc1/3–Scc1/3) ומחזור הצנטרוזום', 165, 125, 294, 8.0, 'accent', 700),
        txt(fitTxt, 'טעינה לפני S + אצטילציית Smc3 ב-S (Scc1 מאוחר נכשל!) + התרה ב-Topo II', 165, 141, 294, 7.4, 'label', 600),
        txt(fitTxt, 'צנטרוזום: G1/S-Cdk + Plk4 משכפל פעם 1 · דורש Disengagement במיטוזה לרישוי הבא', 165, 156, 294, 7.3, 'label2', 500),
      ].join(''));
    },

    cell_ch17_unit3_mitosis_spindle_sac_anaphase(fitTxt) {
      return svgWrap(fitTxt, 'מיטוזה: כישור Ran-GTP, מתח Aurora-B ו-SAC → Separase', [
        box(12, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'הרכבת כישור עצמית (גם בלי צנטרוזום)', 86, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'Condensin (Smc2/4) · פירוק NE', 86, 55, 138, 7.4, 'label', 600),
        txt(fitTxt, 'כרומטין: Ran-GTP → TPX2 → Aurora-A', 86, 70, 138, 7.3, 'success', 600),
        txt(fitTxt, 'Kin-5/14/4,10 + Dynein (ללא Aster)', 86, 84, 138, 7.2, 'label2', 500),
        box(170, 26, 148, 68, 'tint-danger', 'danger'),
        txt(fitTxt, 'חישת מתח ותיקון (Bi-orientation)', 244, 40, 138, 7.9, 'danger', 700),
        txt(fitTxt, 'מתח נמוך ← Aurora-B מזרחן Ndc80 ← ניתוק', 244, 56, 138, 7.3, 'label', 600),
        txt(fitTxt, 'מתח גבוה מרחיק Ndc80 מ-Aurora-B ← נעילה', 244, 71, 138, 7.3, 'success', 600),
        txt(fitTxt, 'K-fibers (10–40 בחיה; 1 בשמר על CENP-A)', 244, 85, 138, 7.1, 'label2', 500),
        box(12, 104, 142, 62, 'tint-warning', 'warning'),
        txt(fitTxt, 'SAC: קינטוכור פנוי', 83, 119, 132, 7.9, 'warning', 700),
        txt(fitTxt, 'Mad2 חוסם APC/C–Cdc20', 83, 135, 132, 7.6, 'danger', 700),
        txt(fitTxt, 'עוצר קולכיצין · ~20m מהאחרון', 83, 151, 132, 7.2, 'label2', 500),
        lineArr(155, 135, 175, 135, 'success'),
        box(176, 104, 142, 62, 'tint-success', 'success'),
        txt(fitTxt, 'Securin ← Separase ← Scc1', 247, 119, 132, 7.8, 'success', 700),
        txt(fitTxt, 'Anaphase A: פלוס ללא ATP + Flux', 247, 135, 132, 7.3, 'label', 600),
        txt(fitTxt, 'Anaphase B: Dynein+Kin-5 (2× מול 15×)', 247, 151, 132, 7.2, 'accent', 600),
      ].join(''));
    },

    cell_ch17_unit4_cytokinesis_meiosis_shugoshin(fitTxt) {
      return svgWrap(fitTxt, 'ציטוקינזיס (RhoA / Cell plate) ומיוזה I (Shugoshin)', [
        box(12, 26, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'ציטוקינזיס: Aurora-B + Centralspindlin (Cyk4) → Ect2 → RhoA-GTP → Formin + ROCK', 165, 41, 294, 7.5, 'accent', 700),
        txt(fitTxt, 'טבעת כיווץ ← גזירת Midbody ב-ESCRT-III (אין עצירה ב-Cytochalasin D; Drosophila 13 סינציטיום)', 165, 57, 294, 7.2, 'label', 600),
        txt(fitTxt, 'צמחים: Preprophase band → Phragmoplast (Syntaxin) ← Cell plate מבפנים החוצה', 165, 73, 294, 7.4, 'success', 600),
        box(12, 96, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'Prophase I (5 שלבים · 92 כרומטידות)', 86, 111, 138, 7.6, 'accent', 700),
        txt(fitTxt, 'Leptotene → Zygotene (SC 100 nm)', 86, 126, 138, 7.3, 'label', 600),
        txt(fitTxt, 'Pachytene → Diplotene (Chiasmata)', 86, 141, 138, 7.3, 'danger', 700),
        txt(fitTxt, 'עצירת ביצית לשנים ← Diakinesis', 86, 156, 138, 7.3, 'label2', 500),
        box(170, 96, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, '3 חידושי Meiosis I ו-Shugoshin', 244, 111, 138, 7.9, 'warning', 700),
        txt(fitTxt, '1. קינטוכורים אחים מאוחים יחד', 244, 126, 138, 7.4, 'label', 600),
        txt(fitTxt, '2. Chiasmata + קוהזין זרועות (2–3)', 244, 141, 138, 7.4, 'label', 600),
        txt(fitTxt, '3. Shugoshin שומר צנטרומר עד II (דאון 21)', 244, 156, 138, 7.1, 'danger', 600),
      ].join(''));
    },

    cell_ch17_unit5_mitogens_dna_damage_mtorc1(fitTxt) {
      return svgWrap(fitTxt, 'שלושת צירי הבקרה: מיטוגן (Rb–E2F), נזק DNA (p53) ו-mTORC1', [
        box(12, 26, 306, 42, 'tint-accent', 'accent'),
        txt(fitTxt, 'חלוקה: מיטוגן (PDGF/EGF/Epo מול TGFβ) → Ras/MAPK → Myc → Cyclin D (Cdk4/6)', 165, 41, 294, 7.6, 'accent', 700),
        txt(fitTxt, 'מזרחן Rb ← שחרור E2F ← Cyclin E/A (עמידים ל-Cdh1 ומכבים את Cdh1)', 165, 57, 294, 7.5, 'label', 600),
        box(12, 76, 148, 90, 'tint-danger', 'danger'),
        txt(fitTxt, 'נזק DNA וטלומר (25–50 הכפלות)', 86, 91, 138, 7.8, 'danger', 700),
        txt(fitTxt, 'ATM/ATR (AT) → Chk1/Chk2', 86, 107, 138, 7.5, 'label', 600),
        txt(fitTxt, '1. ניתוק p53 מ-Mdm2 → p21 (G1)', 86, 123, 138, 7.4, 'label', 600),
        txt(fitTxt, '2. עיכוב Cdc25 ← מעצר G2/M', 86, 139, 138, 7.4, 'warning', 700),
        txt(fitTxt, 'בלי Telomerase · p53 ב-≥50% סרטנים', 86, 154, 138, 7.1, 'label2', 500),
        box(170, 76, 148, 90, 'tint-success', 'success'),
        txt(fitTxt, 'גדילה: GF (PI 3-K) + ח׳ אמינו', 244, 91, 138, 7.8, 'success', 700),
        txt(fitTxt, 'הפעלת קומפלקס mTORC1', 244, 107, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'S6K1 / 4EBP (eIF4E/B) ← חלבון↑', 244, 123, 138, 7.4, 'label', 600),
        txt(fitTxt, 'Lipin → SREBP ← שומנים↑ · ⊣ Ulk1', 244, 139, 138, 7.3, 'label', 600),
        txt(fitTxt, 'נוירון G0: נפח לפי NGF מהמטרה', 244, 154, 138, 7.2, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 18: Cell Death (5 diagrams) ──
    cell_ch18_unit1_apoptosis_vs_necrosis_caspases(fitTxt) {
      return svgWrap(fitTxt, 'אפופטוזיס מול נקרוזיס ומפל הקספאזות (יוזמים ← מוציאים לפועל)', [
        box(12, 26, 148, 60, 'tint-danger', 'danger'),
        txt(fitTxt, 'נקרוזיס (חבלה / חוסר דם)', 86, 40, 138, 8.0, 'danger', 700),
        txt(fitTxt, 'התנפחות והתפוצצות תאית', 86, 55, 138, 7.5, 'label', 600),
        txt(fitTxt, 'שפיכת תוכן ← תגובה דלקתית', 86, 71, 138, 7.4, 'label2', 500),
        box(170, 26, 148, 60, 'tint-success', 'success'),
        txt(fitTxt, 'אפופטוזיס (≥10⁶/שנייה, רק בחיות)', 244, 40, 138, 7.8, 'success', 700),
        txt(fitTxt, 'כיווץ, Blebs, בליעה ללא דלקת', 244, 55, 138, 7.5, 'label', 600),
        txt(fitTxt, 'אצבעות, זנב ראשן, כבד פנוברביטל', 244, 71, 138, 7.2, 'label2', 500),
        box(12, 96, 142, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'יוזמים: Caspase-8, -9', 83, 111, 132, 8.0, 'accent', 700),
        txt(fitTxt, 'קיימים מראש כמונומרים', 83, 127, 132, 7.5, 'label', 600),
        txt(fitTxt, 'דימריזציה במתווך + חיתוך הדדי', 83, 143, 132, 7.3, 'label2', 500),
        txt(fitTxt, '(Cys חותך Asp · 1 בדלקת)', 83, 157, 132, 7.2, 'label2', 500),
        lineArr(155, 131, 175, 131, 'accent'),
        box(176, 96, 142, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'מוציאים לפועל: 3, 6, 7 (דימרים)', 247, 111, 132, 7.8, 'warning', 700),
        txt(fitTxt, 'מופעלים בחיתוך ← הגברה', 247, 127, 132, 7.5, 'label', 600),
        txt(fitTxt, '6 ← למינים · 3 ← iCAD → CAD', 247, 143, 132, 7.4, 'danger', 700),
        txt(fitTxt, 'מניעת מטרה 1 אינה עוצרת מוות', 247, 157, 132, 7.2, 'label2', 500),
      ].join(''));
    },

    cell_ch18_unit2_extrinsic_disc_vs_intrinsic_apoptosome(fitTxt) {
      return svgWrap(fitTxt, 'חיצוני (Fas–FADD–DISC) מול פנימי (Cyt c + Apaf1 = Apoptosome)', [
        box(12, 26, 148, 96, 'tint-accent', 'accent'),
        txt(fitTxt, 'המסלול החיצוני (Death Receptors)', 86, 41, 138, 7.9, 'accent', 700),
        txt(fitTxt, 'טרימר FasL מקבץ טרימרי Fas', 86, 56, 138, 7.5, 'label', 600),
        txt(fitTxt, 'Death domain ← FADD (DED)', 86, 71, 138, 7.5, 'label', 600),
        txt(fitTxt, 'סליל עד 8 Caspase-8 ב-DISC', 86, 86, 138, 7.6, 'success', 700),
        txt(fitTxt, 'חסום ב-FLIP (ללא ציסטאין)', 86, 100, 138, 7.3, 'danger', 600),
        txt(fitTxt, 'ALPS: מוטנט מותיר 1/8 תקין', 86, 114, 138, 7.3, 'warning', 700),
        box(170, 26, 148, 96, 'tint-warning', 'warning'),
        txt(fitTxt, 'המסלול הפנימי (רוב חולייתנים)', 244, 41, 138, 7.9, 'warning', 700),
        txt(fitTxt, 'MOMP במיטוכונדריה', 244, 56, 138, 7.6, 'danger', 700),
        txt(fitTxt, 'שחרור Cyt c (~6–8m בתא, אסינכרוני)', 244, 71, 138, 7.2, 'label', 600),
        txt(fitTxt, 'Cyt c + Apaf1 + dATP → dADP', 244, 86, 138, 7.5, 'label', 600),
        txt(fitTxt, 'הפטמר גלגלי (CARD) + Caspase-9', 244, 100, 138, 7.4, 'accent', 700),
        txt(fitTxt, '= Apoptosome (מחוץ לנשימה)', 244, 114, 138, 7.3, 'label2', 500),
        lineArr(86, 123, 132, 137, 'accent'),
        lineArr(244, 123, 198, 137, 'warning'),
        box(92, 138, 146, 28, 'surface', 'sep'),
        txt(fitTxt, 'Caspase-3/7 מוציאות לפועל', 165, 155, 136, 8.1, 'danger', 700),
      ].join(''));
    },

    cell_ch18_unit3_bcl2_momp_bid_xiap_smac(fitTxt) {
      return svgWrap(fitTxt, 'בקרת MOMP (Bcl2 / Bak / Bax / BH3-only) ו-XIAP מול Smac/Omi', [
        box(12, 26, 306, 68, 'surface', 'sep'),
        txt(fitTxt, 'משפחת Bcl2 (רק תחום BH3 משותף לכולם!)', 165, 40, 294, 8.0, 'accent', 700),
        txt(fitTxt, 'אנטי-אפופטוטיים: Bcl2/BclxL/Mcl1 (BH1–4, על OMM) — כולאים BH3 של Bak/Bax', 165, 55, 294, 7.3, 'success', 600),
        txt(fitTxt, 'אפקטורים (ללא BH4): Bak ב-OMM, Bax ציטוזולי ← OMM (חסר כפול Bak⁻/⁻Bax⁻/⁻ ← ללא MOMP)', 165, 70, 294, 7.2, 'danger', 700),
        txt(fitTxt, 'BH3-only: Bad (חוסם BclxL) מול Bim/Bid (מדליקים Bak/Bax) · p53 → Puma/Noxa', 165, 85, 294, 7.2, 'warning', 600),
        box(12, 104, 142, 62, 'tint-danger', 'danger'),
        txt(fitTxt, 'מחסום XIAP בציטוזול', 83, 119, 132, 7.9, 'danger', 700),
        txt(fitTxt, 'ה-IAP היחיד שחוסם 9, 3, 7', 83, 134, 132, 7.4, 'label', 600),
        txt(fitTxt, 'וגם Ubiquitin-ligase לפרוטאוזום', 83, 149, 132, 7.2, 'label2', 500),
        lineArr(155, 135, 175, 135, 'success'),
        box(176, 104, 142, 62, 'tint-success', 'success'),
        txt(fitTxt, 'גשר Casp-8→Bid ← MOMP', 247, 119, 132, 7.8, 'success', 700),
        txt(fitTxt, 'משחרר Smac ו-Omi מהמרווח', 247, 134, 132, 7.4, 'label', 600),
        txt(fitTxt, 'מנטרלים XIAP ← הפעלת קספאזות', 247, 149, 132, 7.3, 'accent', 600),
      ].join(''));
    },

    cell_ch18_unit4_survival_akt_ps_phagocytosis(fitTxt) {
      return svgWrap(fitTxt, 'פקטורי הישרדות (Akt / נוירונים) והפיכת PS מול "Don\'t eat me"', [
        box(12, 26, 306, 62, 'tint-accent', 'accent'),
        txt(fitTxt, 'שלושה מנגנוני הישרדות (מתחרים נוירונים עודפים על כמות מוגבלת)', 165, 41, 294, 7.8, 'accent', 700),
        txt(fitTxt, '1. עליית שעתוק Bcl2/BclxL · 2. Akt מזרחן/משתק Bad וחוסם שעתוק Bim', 165, 57, 294, 7.4, 'label', 600),
        txt(fitTxt, '3. קולטני תלות בנוירונים: ריק ממית באופן פעיל, והגעת פקטור מכבה מוות', 165, 73, 294, 7.3, 'warning', 700),
        box(12, 98, 142, 68, 'tint-success', 'success'),
        txt(fitTxt, 'תא בריא (לפני אפופטוזיס)', 83, 113, 132, 7.9, 'success', 700),
        txt(fitTxt, 'Flippase (ATP) שואב PS פנימה', 83, 129, 132, 7.3, 'label', 600),
        txt(fitTxt, 'Scramblase כבוי · אות "Don\'t eat me"', 83, 144, 132, 7.2, 'label2', 500),
        txt(fitTxt, '(מגן על טסיות ותאי T פעילים)', 83, 158, 132, 7.1, 'label2', 500),
        lineArr(155, 132, 175, 132, 'danger'),
        box(176, 98, 142, 68, 'tint-danger', 'danger'),
        txt(fitTxt, 'חיתוכי Caspase-3/7 לבליעה', 247, 113, 132, 7.8, 'danger', 700),
        txt(fitTxt, '1. משבית Flippase (ATP11C)', 247, 129, 132, 7.4, 'label', 600),
        txt(fitTxt, '2. מפעיל Scramblase (Xkr8) ← PS', 247, 144, 132, 7.3, 'label', 600),
        txt(fitTxt, '+ הסרת "Don\'t eat me" ← מקרופאג', 247, 158, 132, 7.1, 'accent', 700),
      ].join(''));
    },

    cell_ch18_unit5_apoptosis_disease_venetoclax(fitTxt) {
      return svgWrap(fitTxt, 'פתולוגיה: עודף אפופטוזיס (שחזור זרימה) מול חסר ו-Venetoclax', [
        box(12, 26, 148, 72, 'tint-warning', 'warning'),
        txt(fitTxt, 'עודף אפופטוזיס', 86, 41, 138, 8.1, 'warning', 700),
        txt(fitTxt, 'חסימת דם בלב/מוח ← נקרוזיס', 86, 56, 138, 7.4, 'label', 600),
        txt(fitTxt, 'פתיחה בצנתור / ממיס קריש:', 86, 71, 138, 7.4, 'accent', 600),
        txt(fitTxt, 'אפופטוזיס קוטל שורדים היפוקסיים', 86, 86, 138, 7.2, 'danger', 700),
        box(170, 26, 148, 72, 'tint-danger', 'danger'),
        txt(fitTxt, 'חסר אפופטוזיס וסרטן', 244, 41, 138, 8.1, 'danger', 700),
        txt(fitTxt, 'אובדן Fas/FasL ← אוטואימוניות + לימפומה', 244, 56, 138, 7.2, 'label', 600),
        txt(fitTxt, 'טרנסלוקציית Bcl2 בלימפומת תאי B', 244, 71, 138, 7.3, 'label', 600),
        txt(fitTxt, 'p53 מוטנטי (~50% סרטנים) ← עמידות', 244, 86, 138, 7.2, 'label2', 500),
        box(12, 108, 306, 58, 'tint-success', 'success'),
        txt(fitTxt, 'טיפול ממוקד: BH3-mimetics (Venetoclax)', 165, 124, 294, 8.1, 'success', 700),
        txt(fitTxt, 'נקשר ישירות לחריץ ה-BH3 של Bcl2 ומשחרר פרו-אפופטוטיים ב-CLL', 165, 140, 294, 7.5, 'label', 600),
        txt(fitTxt, 'משיב אפופטוזיס בתאים התלויים בהגנת Bcl2', 165, 155, 294, 7.4, 'accent', 600),
      ].join(''));
    },

    // ── Ch. 19: Cell Junctions & ECM (5 diagrams) ──
    cell_ch19_unit1_cadherins_adherens_desmosomes(fitTxt) {
      return svgWrap(fitTxt, 'קדהרינים: תלויי Ca²⁺ (מעל 180), Adherens (Vinculin) ו-Desmosomes', [
        box(12, 26, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'בחיות ו-Choanoflagellates (לא בצמחים): הומופיליה תלויית Ca²⁺ ו-Velcro', 165, 41, 294, 7.4, 'accent', 700),
        txt(fitTxt, 'מגע ראשון: Rac↑ Rho↓ (מוריד מתח) ← מיוזין II מותח α-catenin ← אתר Vinculin', 165, 57, 294, 7.3, 'label', 600),
        txt(fitTxt, 'התכווצות Zonula adherens מקפלת צינור עצב · אינטרקלציה ב-Endocytosis קלתרין', 165, 73, 294, 7.2, 'label2', 500),
        box(12, 92, 148, 74, 'tint-accent', 'accent'),
        txt(fitTxt, 'Adherens Junction', 86, 108, 138, 8.1, 'accent', 700),
        txt(fitTxt, 'E/N/P-cadherin (5×EC)', 86, 123, 138, 7.5, 'label', 600),
        txt(fitTxt, 'p120 + β-catenin + α-catenin', 86, 138, 138, 7.4, 'label', 600),
        txt(fitTxt, 'מעוגן לסיבי אקטין (שלד)', 86, 154, 138, 7.6, 'success', 700),
        box(170, 92, 148, 74, 'tint-warning', 'warning'),
        txt(fitTxt, 'Desmosomes (אין בדרוזופילה)', 244, 108, 138, 7.9, 'warning', 700),
        txt(fitTxt, 'Desmoglein / Desmocollin', 244, 123, 138, 7.5, 'label', 600),
        txt(fitTxt, 'Plakoglobin/Plakophilin/Desmoplakin', 244, 138, 138, 7.1, 'label2', 500),
        txt(fitTxt, 'לקרטין/דזמין (Pemphigus)', 244, 154, 138, 7.3, 'danger', 700),
      ].join(''));
    },

    cell_ch19_unit2_tight_gap_plasmodesmata_selectins(fitTxt) {
      return svgWrap(fitTxt, 'Tight, Gap (1.4 nm), Plasmodesmata ו-Selectins מול IgSF', [
        box(12, 26, 94, 74, 'tint-accent', 'accent'),
        txt(fitTxt, 'Tight (אטימה + גדר)', 59, 41, 86, 7.8, 'accent', 700),
        txt(fitTxt, 'Claudins ×24 (עור/Mg)', 59, 56, 86, 7.2, 'label', 600),
        txt(fitTxt, 'Occludin · Tricellulin', 59, 71, 86, 7.2, 'label2', 500),
        txt(fitTxt, 'ZO (PDZ) ← מעי 10⁴×', 59, 86, 86, 7.2, 'success', 600),
        box(118, 26, 94, 74, 'tint-success', 'success'),
        txt(fitTxt, 'Gap (מרווח 2–4 nm)', 165, 41, 86, 7.8, 'success', 700),
        txt(fitTxt, '6× Connexin (או Innexin)', 165, 56, 86, 7.2, 'label', 600),
        txt(fitTxt, 'נקב 1.4 nm (עד 1,000 Da)', 165, 71, 86, 7.2, 'label', 600),
        txt(fitTxt, 'תחלופה שעות (היקף→מרכז)', 165, 86, 86, 7.0, 'label2', 500),
        box(224, 26, 94, 74, 'tint-warning', 'warning'),
        txt(fitTxt, 'Plasmodesmata', 271, 41, 86, 7.9, 'warning', 700),
        txt(fitTxt, 'צמחים (20–40 nm)', 271, 56, 86, 7.3, 'label', 600),
        txt(fitTxt, 'Desmotubule (ER חלק)', 271, 71, 86, 7.2, 'label', 600),
        txt(fitTxt, 'מעבר עד ~800 Da', 271, 86, 86, 7.3, 'label2', 500),
        box(12, 110, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'בדיקת תלות ב-Ca²⁺ / Mg²⁺ (גיוס לויקוציטים בדלקת):', 165, 125, 294, 8.0, 'label', 700),
        txt(fitTxt, 'תלויי Ca²⁺: Cadherins, Integrins, Selectins (L/P/E — גלגול חלש ע״י סוכר)', 165, 141, 294, 7.4, 'danger', 600),
        txt(fitTxt, 'ללא צורך ב-Ca²⁺: Ig superfamily (ICAM1←LFA1, NCAM, Nectin) לעצירה קשיחה!', 165, 156, 294, 7.4, 'success', 700),
      ].join(''));
    },

    cell_ch19_unit3_ecm_gags_collagen_elastin_lamina(fitTxt) {
      return svgWrap(fitTxt, 'מטריצת החי (~300 ליבה): GAGs, קולגן, אלסטין ו-Basal Lamina', [
        box(12, 26, 94, 72, 'tint-accent', 'accent'),
        txt(fitTxt, 'דחיסה: GAGs (-)', 59, 41, 86, 7.9, 'accent', 700),
        txt(fitTxt, 'סופח Na⁺+מים (Heparin)', 59, 55, 86, 7.1, 'label', 600),
        txt(fitTxt, 'Hyaluronan: אין סולפט/ליבה', 59, 69, 86, 6.9, 'success', 700),
        txt(fitTxt, 'נטווה ב-PM + Aggrecan', 59, 83, 86, 7.0, 'label2', 500),
        box(118, 26, 94, 72, 'tint-warning', 'warning'),
        txt(fitTxt, 'מתיחה: Collagen 25%', 165, 41, 86, 7.8, 'warning', 700),
        txt(fitTxt, 'Gly-X-Y · 300 nm (OI I)', 165, 55, 86, 7.2, 'label', 600),
        txt(fitTxt, 'Vit C (ER) → Scurvy', 165, 69, 86, 7.3, 'danger', 700),
        txt(fitTxt, 'צליבת Lys (+ אלסטין)', 165, 83, 86, 7.1, 'label2', 500),
        box(224, 26, 94, 72, 'tint-success', 'success'),
        txt(fitTxt, 'גמישות: Elastin', 271, 41, 86, 7.9, 'success', 700),
        txt(fitTxt, '50% מאאורטה (D-Asp)', 271, 55, 86, 7.2, 'label', 600),
        txt(fitTxt, 'פיגום Fibrillin (10 nm)', 271, 69, 86, 7.2, 'label', 600),
        txt(fitTxt, 'מוטציה ← תס׳ Marfan', 271, 83, 86, 7.2, 'danger', 700),
        box(12, 108, 306, 58, 'surface', 'sep'),
        txt(fitTxt, 'Fibronectin (RGD במתח מכני) ו-Basal Lamina (40–120 nm, אפיתל+סטרומה)', 165, 123, 294, 7.6, 'accent', 700),
        txt(fitTxt, 'Laminin (JEB ב-332) + Type IV (מעל 20 קיטועים) + Perlecan/Agrin + Nidogen (Nid1/2 מחפים)', 165, 139, 294, 7.1, 'label', 600),
        txt(fitTxt, 'פגיעה באתר γ1 קטלנית · מעבר דרך הלמינה ע״י ~50 MMPs (Ca²⁺/Zn²⁺)', 165, 155, 294, 7.2, 'label2', 500),
      ].join(''));
    },

    cell_ch19_unit4_integrins_switch_hemidesmosome_fak(fitTxt) {
      return svgWrap(fitTxt, '24 אינטגרינים (Ca²⁺/Mg²⁺): המידזמוזום, מיתוג דו-כיווני ו-Talin/FAK', [
        box(12, 26, 148, 72, 'tint-accent', 'accent'),
        txt(fitTxt, 'מיתוג דו-כיווני (D723–R995)', 86, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'מקופל (לא פעיל; Alanine מפעיל)', 86, 55, 138, 7.2, 'label', 500),
        txt(fitTxt, 'Outside-in (RGD) vs Inside-out:', 86, 69, 138, 7.3, 'label', 600),
        txt(fitTxt, 'Thrombin→Rap1→RIAM→Talin+Kindlin', 86, 84, 138, 7.1, 'success', 700),
        box(170, 26, 148, 72, 'tint-success', 'success'),
        txt(fitTxt, 'איתות ומתיחה מכנית', 244, 40, 138, 8.0, 'success', 700),
        txt(fitTxt, 'מתיחת Talin (12 סלילים) ← Vinculin', 244, 55, 138, 7.3, 'label', 600),
        txt(fitTxt, 'צפיפות 10–100× ← FAK → Src', 244, 69, 138, 7.4, 'warning', 700),
        txt(fitTxt, 'שיתוף Ras–MAPK · Anchorage dep', 244, 84, 138, 7.2, 'danger', 600),
        box(12, 108, 148, 58, 'surface', 'sep'),
        txt(fitTxt, '23/24 לאקטין (Focal adhesions)', 86, 123, 138, 7.7, 'label', 700),
        txt(fitTxt, 'חסר β2 (לויקוציטים) ← LAD', 86, 139, 138, 7.5, 'danger', 600),
        txt(fitTxt, 'חסר αIIbβ3 (טסיות) ← Glanzmann', 86, 154, 138, 7.4, 'danger', 600),
        box(170, 108, 148, 58, 'tint-warning', 'warning'),
        txt(fitTxt, '1/24: Hemidesmosome (α6β4)', 244, 123, 138, 7.7, 'warning', 700),
        txt(fitTxt, 'עוגן ל-Laminin + Collagen XVII', 244, 139, 138, 7.3, 'label', 600),
        txt(fitTxt, 'Plectin + BP230 ← קרטין (Pemphigoid)', 244, 154, 138, 7.2, 'danger', 600),
      ].join(''));
    },

    cell_ch19_unit5_plant_cell_wall_rosettes_mt(fitTxt) {
      return svgWrap(fitTxt, 'דופן הצמח (ללא חנקן), טורגור, רוזטות צלולוז ומיקרוטובולים', [
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'מרוכב דל-חנקן (טורגור ≥10 atm)', 86, 41, 138, 7.8, 'success', 700),
        txt(fitTxt, 'מתיחה: 18 שרשראות β1,4-צלולוז + גליקנים', 86, 56, 138, 7.2, 'label', 600),
        txt(fitTxt, 'דחיסה: ג׳ל פקטין + Ca²⁺ (Middle lamella)', 86, 71, 138, 7.2, 'accent', 600),
        txt(fitTxt, 'שניונית בפנים: Lignin · התארכות בניצב', 86, 86, 138, 7.2, 'warning', 700),
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'רוזטות CESA (בקרום התא)', 244, 41, 138, 7.9, 'accent', 700),
        txt(fitTxt, 'אין יצוא צלולוז מהגולג׳י!', 244, 56, 138, 7.4, 'danger', 700),
        txt(fitTxt, '6 טרימרים ← UDP-glucose ציטוזולי', 244, 71, 138, 7.3, 'label', 600),
        txt(fitTxt, 'שכבה חדשה נטווית פנימית לקודמת', 244, 86, 138, 7.2, 'label2', 500),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'תעלות ההכוונה של המיקרוטובולים הקורטיקליים (~20 nm מתחת לקרום)', 165, 122, 294, 7.8, 'label', 700),
        `<line x1="56" y1="138" x2="274" y2="138" stroke="var(--accent)" stroke-width="3" stroke-dasharray="5,3"/>`,
        `<circle cx="165" cy="138" r="10.5" fill="var(--surface)" stroke="var(--success)" stroke-width="1.5"/>`,
        txt(fitTxt, '6×3', 165, 141, 18, 6.8, 'success', 700),
        txt(fitTxt, 'הריסת מיקרוטובולים אינה עוצרת ייצור — אך חוסמת כל החלפת כיוון לשכבה הבאה!', 165, 158, 294, 7.4, 'danger', 700),
      ].join(''));
    },
  });
})();
// === WAVE 3 SVGS START ===
;(function () {
  const { svgWrap, box, txt, lineArr } = window.WAVE_SVG_HELPERS;

  Object.assign(window.WAVE_DIAGRAM_RENDERERS, {
    // ── Ch. 01: Cells, Genomes, and the Diversity of Life (5 diagrams) ──
    molbio_ch01_unit1_universal_dna_rna_protein(fitTxt) {
      return svgWrap(fitTxt, 'אוניברסליות תורשתית (3.5–3.8 Gya) ומעגל האוטוקטליזה', [
        box(224, 28, 94, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'DNA (ארכיון)', 271, 43, 84, 8.1, 'accent', 700),
        txt(fitTxt, 'Deoxyribose + A,T,G,C', 271, 58, 84, 7.1, 'label', 600),
        txt(fitTxt, 'גב קוולנטי א-סימטרי', 271, 72, 84, 7.0, 'label2', 500),
        txt(fitTxt, 'קשרי מימן חלשים בזוגות', 271, 86, 84, 7.0, 'label2', 500),
        lineArr(222, 63, 212, 63, 'accent'),
        box(118, 28, 92, 70, 'tint-success', 'success'),
        txt(fitTxt, 'שעתוק ← RNA', 164, 43, 82, 8.1, 'success', 700),
        txt(fitTxt, 'Ribose + U (מול T)', 164, 58, 82, 7.2, 'label', 600),
        txt(fitTxt, '64 קודונים (4³)', 164, 72, 82, 7.2, 'accent', 600),
        txt(fitTxt, 'mRNA · tRNA · rRNA', 164, 86, 82, 7.0, 'label2', 500),
        lineArr(116, 63, 106, 63, 'success'),
        box(12, 28, 92, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'תרגום ← חלבון', 58, 43, 82, 8.1, 'warning', 700),
        txt(fitTxt, '20 חומצות אמינו', 58, 58, 82, 7.2, 'label', 600),
        txt(fitTxt, 'זרזים (Enzymes)', 58, 72, 82, 7.2, 'label', 600),
        txt(fitTxt, 'חוזרים לזרז DNA/RNA', 58, 86, 82, 7.0, 'danger', 700),
        box(12, 108, 306, 58, 'surface', 'sep'),
        txt(fitTxt, 'מעגל אוטוקטליטי סגור: מידע גנטי מייצר חלבונים — החלבונים משכפלים מידע', 165, 124, 294, 7.7, 'accent', 700),
        txt(fitTxt, 'הגדרת גן: מקטע DNA שמתועתק לחלבון או למולקולת RNA פונקציונלית', 165, 140, 294, 7.5, 'label', 600),
        txt(fitTxt, 'אותה שפה גנטית בכל היצורים (אך קצב מוטציות מתקדם מאב קדמון משותף)', 165, 155, 294, 7.2, 'label2', 500),
      ].join(''));
    },

    molbio_ch01_unit2_energy_membrane_brownian_minimal(fitTxt) {
      return svgWrap(fitTxt, 'תרמודינמיקה, קרום אמפיפילי, פיזיקת מיקרון וגנום מזערי', [
        box(218, 26, 100, 74, 'tint-accent', 'accent'),
        txt(fitTxt, 'קרום אמפיפילי', 268, 41, 90, 8.0, 'accent', 700),
        txt(fitTxt, 'ראש הידרופילי + 2 זנבות', 268, 56, 90, 7.1, 'label', 600),
        txt(fitTxt, 'שמן-מים: Monolayer', 268, 71, 90, 7.1, 'warning', 600),
        txt(fitTxt, 'במים: Bilayer → וזיקולה', 268, 86, 90, 7.1, 'success', 700),
        box(114, 26, 96, 74, 'tint-warning', 'warning'),
        txt(fitTxt, 'פיזיקת מיקרון (~1 µm)', 162, 41, 86, 7.8, 'warning', 700),
        txt(fitTxt, 'אין החלקה (צמיגות)', 162, 56, 86, 7.2, 'danger', 600),
        txt(fitTxt, 'תנודה תרמית ↔ מחגר:', 162, 71, 86, 7.1, 'label', 600),
        txt(fitTxt, 'אקטין נכנס ומונע חזרה', 162, 86, 86, 7.0, 'success', 700),
        box(12, 26, 94, 74, 'tint-success', 'success'),
        txt(fitTxt, 'המינימום לחיים', 59, 41, 84, 8.0, 'success', 700),
        txt(fitTxt, 'M. genitalium', 59, 56, 84, 7.5, 'label', 700),
        txt(fitTxt, '580,070 bp · 525 גנים', 59, 71, 84, 7.2, 'accent', 600),
        txt(fitTxt, '482 חלבון + 43 RNA', 59, 86, 84, 7.1, 'label2', 600),
        box(12, 110, 306, 56, 'surface', 'sep'),
        txt(fitTxt, 'החוק השני: יצירת סדר תאי ע״י פליטת חום (שמירה מתמשכת מחוץ לשיווי משקל)', 165, 126, 294, 7.6, 'label', 700),
        txt(fitTxt, 'אנרגיה חופשית ← ATP/NADPH · חלבוני מעבר סלקטיביים מגדירים פנים מול חוץ', 165, 142, 294, 7.3, 'label2', 500),
        txt(fitTxt, 'גם התא הפשוט ביותר אינו שורד בלי הובלת חומרים וקטליזה גנטית בסיסית', 165, 156, 294, 7.1, 'accent', 600),
      ].join(''));
    },

    molbio_ch01_unit3_domains_metabolism_homologs(fitTxt) {
      return svgWrap(fitTxt, 'עץ rRNA תלת-ממלכתי, ביומסה (550 Gt C) והתגוונות גנומית', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, '3 ממלכות לפי 16S/18S rRNA', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'Bacteria (4–6k גנים, המגוונת)', 244, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, 'Archaea ↔ Eukaryotes (קרוב יותר)', 244, 68, 138, 7.2, 'success', 700),
        txt(fitTxt, '264 משפחות שמורות (תרגום: 63)', 244, 83, 138, 7.1, 'warning', 700),
        box(12, 26, 148, 68, 'tint-success', 'success'),
        txt(fitTxt, 'ביומסה וטיפוסי אנרגיה', 86, 40, 138, 7.9, 'success', 700),
        txt(fitTxt, '~550 Gt C: צמחים 450 · חיידק 70', 86, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, 'חיות ~2 Gt C (0.4% בלבד!)', 86, 68, 138, 7.2, 'danger', 700),
        txt(fitTxt, 'Organo · Photo · Litho (Riftia)', 86, 83, 138, 7.1, 'label2', 500),
        box(170, 104, 148, 62, 'surface', 'sep'),
        txt(fitTxt, 'Orthologs מול Paralogs', 244, 119, 138, 7.9, 'label', 700),
        txt(fitTxt, 'Ortholog: פיצול מינים (אותו תפקיד)', 244, 135, 138, 7.2, 'accent', 600),
        txt(fitTxt, 'Paralog: הכפלה תוך-גנום (תפקיד חדש)', 244, 151, 138, 7.2, 'warning', 600),
        box(12, 104, 148, 62, 'tint-warning', 'warning'),
        txt(fitTxt, '4 מנגנוני חדשנות גנטית', 86, 119, 138, 7.9, 'warning', 700),
        txt(fitTxt, 'מוטציה תוך-גנית · הכפלת גן', 86, 135, 138, 7.2, 'label', 600),
        txt(fitTxt, 'ערבוב דומיינים · HGT בין תאים', 86, 151, 138, 7.2, 'label2', 600),
      ].join(''));
    },

    molbio_ch01_unit4_eukaryote_organelles_endosymbiosis_dev(fitTxt) {
      return svgWrap(fitTxt, 'אבולוציה אאוקריוטית (נפח ×1,000–10,000) ו-DNA בקרתי', [
        box(12, 26, 306, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'אנדוסימביוזה: ארכאון Asgard (~20 ימים הכפלה, אקטוסימביונטים)', 165, 41, 294, 7.7, 'accent', 700),
        txt(fitTxt, 'קפלי קרום ← גרעין/ER  +  בליעת חיידק אירובי ← מיטוכונדריון (16,569 bp, 13 חלבון)', 165, 57, 294, 7.2, 'label', 600),
        txt(fitTxt, 'פיצול ממלכות ← בצמח בליעת ציאנובקטריה ← כלורופלסט + נדידת רוב הגנים לגרעין', 165, 73, 294, 7.2, 'success', 700),
        txt(fitTxt, 'תוצאה: גנום אאוקריוטי היברידי + אורח חיים טורף, פרוקסיזומים, ליזוזום וריסונים', 165, 87, 294, 7.0, 'label2', 500),
        box(170, 104, 148, 62, 'tint-success', 'success'),
        txt(fitTxt, 'אדם (~3.1 Gb, ≥20k גנים)', 244, 119, 138, 7.8, 'success', 700),
        txt(fitTxt, '98.5% אינו מקודד לחלבון!', 244, 135, 138, 7.4, 'danger', 700),
        txt(fitTxt, 'DNA בקרתי + ncRNA ← התמיינות', 244, 151, 138, 7.2, 'label', 600),
        box(12, 104, 148, 62, 'surface', 'sep'),
        txt(fitTxt, 'פרוקריוט vs רב-תאיות', 86, 119, 138, 7.8, 'label', 700),
        txt(fitTxt, 'E. coli: רק ~11% לא מקודד', 86, 135, 138, 7.3, 'accent', 600),
        txt(fitTxt, 'אב טיפוס: Choanoflagellates', 86, 151, 138, 7.2, 'label2', 500),
      ].join(''));
    },

    molbio_ch01_unit5_models_phages_sarscov2_quant(fitTxt) {
      return svgWrap(fitTxt, '7 אורגניזמי מודל (Table 1–2), SARS-CoV-2 ומשוב כמותי', [
        box(170, 26, 148, 72, 'tint-accent', 'accent'),
        txt(fitTxt, 'מודלים מיקרוביאליים/חסרי חוליות', 244, 40, 138, 7.6, 'accent', 700),
        txt(fitTxt, 'E. coli: 4.6 Mb · 18% HGT · T4/λ', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'S. cerevisiae: 12.5 Mb · n ↔ 2n', 244, 68, 138, 7.1, 'label', 600),
        txt(fitTxt, 'C. elegans: 959 תאים · RNAi/מוות', 244, 83, 138, 7.1, 'success', 600),
        box(12, 26, 148, 72, 'tint-success', 'success'),
        txt(fitTxt, 'צמחים, זבוב ובעלי חוליות', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'Arabidopsis: 135 Mb · כלורופלסט', 86, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'Drosophila: 9d · Polytene', 86, 68, 138, 7.1, 'label', 600),
        txt(fitTxt, 'Xenopus/Danio · Mouse Kit/אדם 8B', 86, 83, 138, 7.1, 'warning', 700),
        box(170, 108, 148, 58, 'tint-danger', 'danger'),
        txt(fitTxt, 'SARS-CoV-2 (~30 kb ssRNA)', 244, 122, 138, 7.7, 'danger', 700),
        txt(fitTxt, '29 חלבונים: S / M / E / N', 244, 138, 138, 7.2, 'label', 600),
        txt(fitTxt, 'Nsp1/3/4/6/7/8/12 + Accessory', 244, 153, 138, 7.1, 'label2', 500),
        box(12, 108, 148, 58, 'surface', 'sep'),
        txt(fitTxt, 'בקרת מתג גנטית ומשוב', 86, 122, 138, 7.8, 'label', 700),
        txt(fitTxt, 'ספירה מול ריכוז בועית (P, D)', 86, 138, 138, 7.2, 'accent', 600),
        txt(fitTxt, 'קפיצת שיווי-משקל (הגדרות מודל)', 86, 153, 138, 7.1, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 04: DNA, Chromosomes, and Genomes (5 diagrams) ──
    molbio_ch04_unit1_dna_polarity_helix_nucleus(fitTxt) {
      return svgWrap(fitTxt, 'הוכחת DNA, קוטביות 5′→3′, סליל כפול וגרעין התא', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'סליל ימני (B-DNA) ואנטי-מקביל', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'קוטר 2 nm · סיבוב 10.4 bp', 244, 55, 138, 7.3, 'label', 600),
        txt(fitTxt, 'פסיעה 0.34 nm/בסיס · 5′–P ← 3′–OH', 244, 70, 138, 7.1, 'label2', 600),
        txt(fitTxt, 'פורין↔פירימידין: A=T (2) · G≡C (3)', 244, 85, 138, 7.1, 'success', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'מבנה מולקולרי ותפקוד', 86, 40, 138, 7.8, 'success', 700),
        txt(fitTxt, 'אברי/מקלאוד/מקארטי: S←R ב-DNA', 86, 55, 138, 7.2, 'label', 600),
        txt(fitTxt, 'Major/Minor groove לזיהוי חלבונים', 86, 70, 138, 7.1, 'label2', 600),
        txt(fitTxt, 'קשר פוספודיאסטרי ככיווניות גדיל', 86, 85, 138, 7.1, 'accent', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'הגרעין (~10% מנפח התא): קרום כפול (החיצוני רציף ל-ER ונושא ריבוזומים)', 165, 122, 294, 7.7, 'label', 700),
        txt(fitTxt, 'למינה גרעינית (IF) + Nuclear pore complexes: בקרת תנועת RNA וחלבונים', 165, 138, 294, 7.4, 'accent', 600),
        txt(fitTxt, 'קריוטיפ: זיהוי טרנסלוקציות ומספר כרומוזומים בצביעה צבעונית (M-FISH)', 165, 154, 294, 7.2, 'label2', 500),
      ].join(''));
    },

    molbio_ch04_unit2_genome_nucleosome_remodeler(fitTxt) {
      return svgWrap(fitTxt, 'גנום האדם (3.1 Gb), נוקלאוזום (147 bp) ורימודלרים', [
        box(12, 26, 306, 54, 'surface', 'sep'),
        txt(fitTxt, '3 תנאי כרומוזום: Origins · 1× Centromere · 2× Telomeres', 165, 40, 294, 7.8, 'accent', 700),
        txt(fitTxt, 'אדם: 3.1 Gb (~1% מקודד חלבון; אקסון ממוצע 131 bp מול אינטרון 1,747 bp)', 165, 55, 294, 7.2, 'label', 600),
        txt(fitTxt, '2 מטר DNA בגרעין (~6 µm): אריזת Interphase כרומוזום 22 פי מעל 7,000', 165, 69, 294, 7.2, 'label2', 500),
        box(170, 90, 148, 76, 'tint-accent', 'accent'),
        txt(fitTxt, 'אוקטמר הנוקלאוזום', 244, 104, 138, 7.9, 'accent', 700),
        txt(fitTxt, '2×(H3–H4) + 2×(H2A–H2B)', 244, 118, 138, 7.2, 'label', 600),
        txt(fitTxt, '147 bp · 1.7 כריכות שמאליות', 244, 132, 138, 7.2, 'success', 700),
        txt(fitTxt, 'מחזור ~200 bp · מעל 20% Lys/Arg', 244, 146, 138, 7.0, 'label2', 500),
        txt(fitTxt, 'AA/TT/TA פנימי + Histone H1 (1:1)', 244, 159, 138, 7.0, 'warning', 700),
        box(12, 90, 148, 76, 'tint-warning', 'warning'),
        txt(fitTxt, 'דינמיקה ורימודלינג', 86, 104, 138, 7.9, 'warning', 700),
        txt(fitTxt, 'נשימה ספונטנית (פי 4/שנייה)', 86, 120, 138, 7.2, 'label', 600),
        txt(fitTxt, 'מנוע ATP מחליק/מחליף H2A.Z', 86, 135, 138, 7.2, 'accent', 600),
        txt(fitTxt, 'או מסיר אוקטמר · זיגזג מזנב H4', 86, 152, 138, 7.1, 'label2', 500),
      ].join(''));
    },

    molbio_ch04_unit3_chromatin_epigenetics_pevs(fitTxt) {
      return svgWrap(fitTxt, 'קוד ההיסטונים (80% סגור), Reader–Writer וצנטרומר', [
        box(170, 26, 148, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'פילוח הכרומטין באדם', 244, 40, 138, 7.9, 'accent', 700),
        txt(fitTxt, '~20% פתוח · ~80% סגור:', 244, 54, 138, 7.3, 'label', 600),
        txt(fitTxt, 'H3K9me3 (25%, HP1) · H3K27me3 (13%, PRC2)', 244, 68, 138, 6.9, 'danger', 600),
        txt(fitTxt, 'תחרות זנבות: Lys-ac ↔ Lys-me', 244, 83, 138, 7.1, 'success', 600),
        box(12, 26, 148, 66, 'tint-success', 'success'),
        txt(fitTxt, 'התפשטות ומחסומים (PEV)', 86, 40, 138, 7.9, 'success', 700),
        txt(fitTxt, 'מעגל Reader–Writer ממלא פערים', 86, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, 'PEV בעין דרוזופילה (White)', 86, 68, 138, 7.2, 'label2', 600),
        txt(fitTxt, 'Barriers: HAT או נקבובית גרעין', 86, 83, 138, 7.1, 'warning', 700),
        box(170, 102, 148, 64, 'surface', 'sep'),
        txt(fitTxt, 'תורשה אפיגנטית ב-S', 244, 117, 138, 7.8, 'label', 700),
        txt(fitTxt, 'חלוקה שווה של טטרמר H3–H4', 244, 133, 138, 7.2, 'accent', 600),
        txt(fitTxt, 'השלמת שכנים ב-CENP-A/H3K9me3', 244, 149, 138, 7.1, 'label2', 500),
        box(12, 102, 148, 64, 'tint-danger', 'danger'),
        txt(fitTxt, 'צנטרומר ואונקו-היסטון', 86, 117, 138, 7.8, 'danger', 700),
        txt(fitTxt, 'Neocentromeres (אפיגנטי, CENP-A)', 86, 133, 138, 7.1, 'label', 600),
        txt(fitTxt, 'H3K27M (DIPG) ⊣ קומפלקס PRC2', 86, 149, 138, 7.2, 'danger', 700),
      ].join(''));
    },

    molbio_ch04_unit4_global_loops_hi_c_smc(fitTxt) {
      return svgWrap(fitTxt, 'לולאות ענק, טריטוריות גרעין, Hi-C TADs ומיטוזה', [
        box(170, 26, 148, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'תצפיות כרומטין פתוח', 244, 40, 138, 7.9, 'accent', 700),
        txt(fitTxt, 'Lampbrush (ביציות דו-חיים)', 244, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, 'Polytene (~3,700 פסים 95%, Puffs)', 244, 68, 138, 7.1, 'label', 600),
        txt(fitTxt, 'הפסקת שעתוק = קריסת לולאה', 244, 83, 138, 7.1, 'warning', 700),
        box(12, 26, 148, 66, 'surface', 'sep'),
        txt(fitTxt, '46 טריטוריות בגרעין', 86, 40, 138, 7.9, 'label', 700),
        txt(fitTxt, 'הטרוכרומטין מרוכז בלמינה/גרעינון', 86, 54, 138, 7.1, 'label2', 600),
        txt(fitTxt, 'גרעין הפוך בחיות לילה (עדשה)', 86, 68, 138, 7.2, 'accent', 600),
        txt(fitTxt, 'מעבר זורם למפעלים ולשחבור', 86, 83, 138, 7.1, 'label2', 500),
        box(170, 102, 148, 64, 'tint-success', 'success'),
        txt(fitTxt, 'Hi-C: ~10,000 TADs', 244, 117, 138, 7.9, 'success', 700),
        txt(fitTxt, 'טבעת Cohesin (ATP) שואבת לולאה', 244, 133, 138, 7.1, 'label', 600),
        txt(fitTxt, 'עצירה בדימר CTCF הפוך', 244, 149, 138, 7.2, 'accent', 700),
        box(12, 102, 148, 64, 'tint-warning', 'warning'),
        txt(fitTxt, 'דחיסת מיטוזה (10,000×)', 86, 117, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'פירוק קוהזין זרועות אינטרפאזי', 86, 133, 138, 7.1, 'label', 600),
        txt(fitTxt, 'ציר Condensin II+Topo II + Condensin I', 86, 149, 138, 7.0, 'danger', 700),
      ].join(''));
    },

    molbio_ch04_unit5_genome_evolution_synteny_snvs(fitTxt) {
      return svgWrap(fitTxt, 'שימור גנום (~10%), שעון מולקולרי, גלובינים ו-SNVs', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'שבר גנומי וגודל דינמי', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, '~50% טרנספוזונים · ~1% אקסונים', 244, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, '~10% שמור (4.5% מיני + 5% אנושי)', 244, 68, 138, 7.1, 'success', 700),
        txt(fitTxt, 'Fugu 0.4 Gb vs Lungfish 300× + Synteny', 244, 83, 138, 7.0, 'warning', 600),
        box(12, 26, 148, 68, 'surface', 'sep'),
        txt(fitTxt, 'שעון מולקולרי (חלון סלקציה)', 86, 40, 138, 7.8, 'label', 700),
        txt(fitTxt, 'מהיר: אינטרונים, פסאודוגנים, mtDNA', 86, 54, 138, 7.1, 'label2', 600),
        txt(fitTxt, 'איטי: rRNA, היסטונים · HAR1F במוח', 86, 68, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'גלובינים: α₂β₂ (500 Mya) ← צברים (300)', 86, 83, 138, 7.0, 'label2', 500),
        box(12, 104, 306, 62, 'tint-success', 'success'),
        txt(fitTxt, 'אבולוציה אנושית ומפגש פלילי/רפואי', 165, 119, 294, 7.9, 'success', 700),
        txt(fitTxt, 'קיבוע נייטרלי: סיכוי 1/(2N) בתוך ~4N דורות · רקומבינציה אינטרונית בבניית נוגדנים', 165, 136, 294, 7.2, 'label', 600),
        txt(fitTxt, '~2% DNA ניאנדרתלי · GWAS על SNVs נפוצים (~0.1%) · (CA)n בזיהוי פלילי', 165, 152, 294, 7.2, 'accent', 600),
      ].join(''));
    },

    // ── Ch. 05: DNA Replication, Repair, and Recombination (5 diagrams) ──
    molbio_ch05_unit1_replication_fork_fidelity(fitTxt) {
      return svgWrap(fitTxt, 'נאמנות 10⁻¹⁰, חד-כיווניות 5′→3′, מזלג אאוקריוטי ו-Topo', [
        box(12, 26, 306, 46, 'tint-accent', 'accent'),
        txt(fitTxt, 'מדרג הנאמנות (~10⁻¹⁰): פילמור 10⁵ × הגהה 3′→5′ 10² × MMR MutS/L 10³', 165, 41, 294, 7.7, 'accent', 700),
        txt(fitTxt, 'למה 5′→3′? מניעת קצה 5′ מת בהגהה! תחל RNA (~10 nt) "חשוד" מוחלף ונסגר ב-Ligase+ATP', 165, 58, 294, 7.1, 'label', 600),
        box(170, 82, 148, 84, 'tint-success', 'success'),
        txt(fitTxt, 'מזלג אאוקריוטי מול חיידק', 244, 96, 138, 7.8, 'success', 700),
        txt(fitTxt, 'הליקאז CMG (11 ת״י, על המוביל)', 244, 111, 138, 7.2, 'label', 600),
        txt(fitTxt, 'Pol ε מוביל · Pol α/δ+PCNA מאחר', 244, 125, 138, 7.1, 'label', 600),
        txt(fitTxt, 'אוקזקי 100–200 nt · RPA על ssDNA', 244, 139, 138, 7.1, 'label2', 500),
        txt(fitTxt, 'PCNA + פערים ← MMR (פגם: HNPCC)', 244, 154, 138, 7.0, 'danger', 700),
        box(12, 82, 148, 84, 'tint-warning', 'warning'),
        txt(fitTxt, 'DNA אינו עירום ו-Topo I/II', 86, 96, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'חיידק: מתילציית GATC ב-Dam ל-MMR', 86, 111, 138, 7.1, 'label', 600),
        txt(fitTxt, 'הוצאת rNTPs (Aicardi–Goutières)', 86, 125, 138, 7.1, 'label2', 600),
        txt(fitTxt, 'Topo I: נתק חד-גדילי ללא ATP', 86, 139, 138, 7.2, 'accent', 600),
        txt(fitTxt, 'Topo II: שער דו-גדילי (ATP, קוינולון)', 86, 154, 138, 7.0, 'danger', 700),
      ].join(''));
    },

    molbio_ch05_unit2_origins_histones_telomerase(fitTxt) {
      return svgWrap(fitTxt, 'רישוי מוצאים (G1→S), העברת נוקלאוזומים וטלומראז', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'מנעול G1→S (רישוי פעם למחזור)', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'G1: ORC+Cdc6+Cdt1 טוען 2×Mcm', 244, 55, 138, 7.1, 'label', 600),
        txt(fitTxt, 'S: קינאזות ← CMG + זרחון חוסם ORC', 244, 70, 138, 7.1, 'success', 700),
        txt(fitTxt, 'E. coli: ori יחיד (4.6 Mb), SeqA GATC×11', 244, 85, 138, 7.0, 'label2', 500),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'העברת כרומטין באוקזקי', 86, 40, 138, 7.8, 'success', 700),
        txt(fitTxt, '50 nt/s · 30–50 אלף מוצאים באדם', 86, 55, 138, 7.2, 'label', 600),
        txt(fitTxt, 'FACT מפריד · H3–H4 שווה (CAF1/PCNA)', 86, 70, 138, 7.0, 'label', 600),
        txt(fitTxt, 'H2A–H2B (NAP1) · הסרת CMG ב-Ub', 86, 85, 138, 7.1, 'warning', 700),
        box(12, 106, 306, 60, 'tint-warning', 'warning'),
        txt(fitTxt, 'פתרון קצה לינארי: Telomerase (10 ת״י + RNA 451 nt כמטריצה ל-RT)', 165, 121, 294, 7.7, 'warning', 700),
        txt(fitTxt, 'מאריך קצה 3′ ב-GGGTTA ← תבנית להשלמת אוקזקי ← הגנת Shelterin + t-loop', 165, 138, 294, 7.3, 'label', 600),
        txt(fitTxt, 'חסר בסומטי ← קיצור (~60 חלוקות סנסנציה) · פעיל ב-~90% מסרטני האדם', 165, 154, 294, 7.2, 'danger', 700),
      ].join(''));
    },

    molbio_ch05_unit3_dna_repair_pathways(fitTxt) {
      return svgWrap(fitTxt, 'כימיית נזקי בסיס (5mC→T), נתיבי BER/NER, TLS ושברי DSB', [
        box(170, 26, 148, 66, 'tint-danger', 'danger'),
        txt(fitTxt, 'נזק יומי וכימיית T מול 5mC', 244, 40, 138, 7.8, 'danger', 700),
        txt(fitTxt, '18,000 דה-פורינציות · 100 C→U/יום', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'C→U בר-זיהוי מול 5mC→T (שליש מחלות)', 244, 68, 138, 7.0, 'danger', 700),
        txt(fitTxt, 'היפוך ישיר חד-פעמי: O⁶-methylG', 244, 83, 138, 7.1, 'warning', 600),
        box(12, 26, 148, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'BER מול NER ונתיב TLS', 86, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'BER: Glycosylase (Flip) + AP endo', 86, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'NER: עיוות גס (~30 nt, XP / TC-NER)', 86, 68, 138, 7.1, 'success', 700),
        txt(fitTxt, 'TLS: PCNA-Ub, Pol η (ללא הגהה!)', 86, 83, 138, 7.1, 'warning', 700),
        box(170, 102, 148, 64, 'surface', 'sep'),
        txt(fitTxt, 'NHEJ (G1, מהיר אך מלוכלך)', 244, 117, 138, 7.7, 'label', 700),
        txt(fitTxt, 'הטרודימר Ku חובק קצוות + עיבוד', 244, 133, 138, 7.1, 'danger', 600),
        txt(fitTxt, 'מעל 2,000 צלקות בחיים + V(D)J', 244, 149, 138, 7.1, 'label2', 500),
        box(12, 102, 148, 64, 'tint-success', 'success'),
        txt(fitTxt, 'HR (S/G2) ובקרת ATM/ATR', 86, 117, 138, 7.7, 'success', 700),
        txt(fitTxt, 'העתק כרומטידית אחות (ללא טעות)', 86, 133, 138, 7.1, 'label', 600),
        txt(fitTxt, 'קינאזות ATM/ATR עוצרות מחזור/אפופטוזיס', 86, 149, 138, 7.1, 'accent', 600),
      ].join(''));
    },

    molbio_ch05_unit4_hr_reca_holliday(fitTxt) {
      return svgWrap(fitTxt, 'רקומבינציה הומולוגית: Mre11, שלשות Rad51, מזלג ומיוזה', [
        box(12, 26, 306, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'ציר S/G2: שבר ← כרסום Mre11 (5′→3′, בעידוד Brca1) ← קצוות 3′ חד-גדיליים', 165, 41, 294, 7.5, 'accent', 700),
        txt(fitTxt, 'ציפוי RPA ← טעינת RecA / Rad51 (ע״י Brca2) עם ATP במתיחת שלשות בסיסים', 165, 57, 294, 7.3, 'label', 600),
        txt(fitTxt, 'דגימה ללא הידרוליזת ATP · ייצוב של ≥15 nt זיווג ← הידרוליזת ATP לשחרור וסינתזה', 165, 73, 294, 7.2, 'success', 700),
        box(170, 102, 148, 64, 'tint-warning', 'warning'),
        txt(fitTxt, 'שיקום מזלג וסיכון LOH', 244, 117, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'הצלת שבר חד-צדדי + Fork reversal', 244, 133, 138, 7.1, 'label', 600),
        txt(fitTxt, 'חליפין שגוי עם הומולוג ← LOH', 244, 149, 138, 7.1, 'danger', 700),
        box(12, 102, 148, 64, 'tint-success', 'success'),
        txt(fitTxt, 'מיוזה (Spo11 וצמת הולידיי)', 86, 117, 138, 7.8, 'success', 700),
        txt(fitTxt, 'DSB יזום (Spo11) + נדידת RuvA/B', 86, 133, 138, 7.1, 'label', 600),
        txt(fitTxt, 'DHJ: ~90% אי-הצלבה · Gene conv 3:1', 86, 149, 138, 7.0, 'accent', 600),
      ].join(''));
    },

    molbio_ch05_unit5_transposons_virus_cre_lox(fitTxt) {
      return svgWrap(fitTxt, '3 מחלקות טרנספוזונים, HIV מול SARS-CoV-2 ו-Cre/LoxP', [
        box(170, 26, 148, 72, 'tint-accent', 'accent'),
        txt(fitTxt, 'טרנספוזונים (Table 5–4)', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, '1. DNA-only: הופכיות + Direct rep.', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, '   (AmpR, V(D)J RAG1/2, Helitrons)', 244, 68, 138, 7.0, 'label2', 500),
        txt(fitTxt, '2. LTR-RT · 3. L1/Alu (מעל 30% באדם)', 244, 83, 138, 7.1, 'warning', 700),
        box(12, 26, 148, 72, 'tint-danger', 'danger'),
        txt(fitTxt, 'HIV vs SARS-CoV-2', 86, 40, 138, 7.8, 'danger', 700),
        txt(fitTxt, 'HIV: רטרו-וירוס ← RT+Integrase לגרעין', 86, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'SARS-CoV-2: [+] ssRNA 30 kb, ממברנת ER', 86, 68, 138, 7.0, 'label', 600),
        txt(fitTxt, 'הגהה 3′→5′: דוחה Remdesivir (vs Moln.)', 86, 83, 138, 6.9, 'accent', 700),
        box(12, 108, 306, 58, 'tint-success', 'success'),
        txt(fitTxt, 'שחלוף שמרני תלוי-אתר (אינו תלוי בסינתזת DNA וברצף הומולוגי ממושך)', 165, 123, 294, 7.6, 'success', 700),
        txt(fitTxt, 'א. סלמונלה (היפוך מקטע H1/H2) · ב. אינטגרצית λ · ג. Cre/LoxP (כריתה מותנית ברקמה)', 165, 140, 294, 7.2, 'label', 600),
        txt(fitTxt, 'L1/Alu משתמש בקצה 3′–OH חתוך במטרה כפריימר + אנדונוקלאז + RT משלו', 165, 155, 294, 7.0, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 06: From DNA to Protein (5 diagrams) ──
    molbio_ch06_unit1_transcription_polii_ctd(fitTxt) {
      return svgWrap(fitTxt, 'בועת שעתוק (~9 bp), פרומוטר חיידקי מול Pol II + GTFs ו-CTD', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'כימיית השעתוק וחיידק', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, '5′→3′ על NTP בלי פריימר (~9 bp היבריד)', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'טעות ~1:10⁴ · 3–5% mRNA מול ~80% rRNA', 244, 68, 138, 7.0, 'label2', 500),
        txt(fitTxt, 'חיידק: σ (–35/–10) · Scrunching · Gyrase', 244, 83, 138, 7.0, 'success', 600),
        box(12, 26, 148, 70, 'surface', 'sep'),
        txt(fitTxt, 'Pol I / II / III (Table 6–2)', 86, 40, 138, 7.8, 'label', 700),
        txt(fitTxt, 'Pol I: 5.8S / 18S / 28S rRNA', 86, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, 'Pol II: mRNA + miRNA/snoRNA/lncRNA', 86, 68, 138, 7.1, 'accent', 700),
        txt(fitTxt, 'Pol III: tRNA, 5S rRNA, U6', 86, 83, 138, 7.2, 'warning', 600),
        box(12, 106, 306, 60, 'tint-success', 'success'),
        txt(fitTxt, 'הרכבת Pol II + GTFs על פרומוטר אאוקריוטי (TATA ב-–30)', 165, 121, 294, 7.7, 'success', 700),
        txt(fitTxt, 'TFIID (TBP מכופף TATA) ← TFIIB/A/F/E ← TFIIH (הליקאז ATP + זרחון Ser5 ב-52 CTD)', 165, 137, 294, 7.1, 'label', 600),
        txt(fitTxt, 'תרומת Mediator ורימודלרים ליצירת קומפלקס פרה-אתחול יציב ושחרור הפולימרז', 165, 153, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    molbio_ch06_unit2_capping_spliceosome_polya_nucleolus(fitTxt) {
      return svgWrap(fitTxt, 'קוד CTD: כיפת 7mG, ריבוזים הספלייסוזום, Poly-A וגרעינון', [
        box(218, 26, 100, 68, 'tint-accent', 'accent'),
        txt(fitTxt, '1. כיפה (Ser5-P)', 268, 40, 90, 7.7, 'accent', 700),
        txt(fitTxt, '7mG בקשר 5′–5′ הפוך', 268, 55, 90, 7.1, 'label', 600),
        txt(fitTxt, 'מתילציה 2′–O · CBC', 268, 69, 90, 7.0, 'label2', 500),
        txt(fitTxt, 'הגנה + שיוך תרגום', 268, 83, 90, 7.0, 'success', 600),
        lineArr(216, 60, 206, 60, 'accent'),
        box(114, 26, 90, 68, 'tint-warning', 'warning'),
        txt(fitTxt, '2. שחבור (Ser2-P)', 159, 40, 80, 7.5, 'warning', 700),
        txt(fitTxt, 'ריבוזים U2+U6 (2 Mg²⁺)', 159, 55, 80, 7.0, 'label', 600),
        txt(fitTxt, 'Lariat 2′–5′ · ~8 ATP', 159, 69, 80, 7.1, 'danger', 600),
        txt(fitTxt, 'EJC + SR/hnRNP (10%)', 159, 83, 80, 7.0, 'label2', 500),
        lineArr(112, 60, 102, 60, 'warning'),
        box(12, 26, 88, 68, 'tint-success', 'success'),
        txt(fitTxt, '3. 3′ Poly-A וטורפדו', 56, 40, 78, 7.5, 'success', 700),
        txt(fitTxt, 'CPSF (AAUAAA) + CstF', 56, 55, 78, 7.0, 'label', 600),
        txt(fitTxt, 'PAP (~200 A) + חלבוני Poly-A', 56, 69, 78, 6.9, 'label2', 500),
        txt(fitTxt, 'טורפדו 5′→3′ לשחרור', 56, 83, 78, 7.0, 'accent', 600),
        box(12, 104, 306, 62, 'surface', 'sep'),
        txt(fitTxt, 'בקרת ייצוא בגרעין: מתחת ל-40 kDa חופשי ב-NPC; mRNA דורש קולטן ייצוא + Exosome לפגום', 165, 120, 294, 7.3, 'label', 700),
        txt(fitTxt, 'גרעינון (Nucleolus): מופרד פאזית · שעתוק 35S rRNA + עיבוד snoRNAs (מתיל/פסאודו-U)', 165, 136, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'גופיפי Cajal ואבני-עיבוד גרעיניות מסייעים בהרכבת קומפלקסי snRNP ו-snoRNP', 165, 152, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    molbio_ch06_unit3_trna_ribosome_kozak_sd(fitTxt) {
      return svgWrap(fitTxt, 'טעינת tRNA, הגהה קינטית, ריבוזים 23S rRNA ו-Kozak vs SD', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'tRNA וטעינת Aminoacyl', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, '~80 nt בצורת L · I ב-Wobble', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'חיידק I מול U/C/A · אאוקריוט I מול U/C', 244, 68, 138, 6.9, 'label2', 500),
        txt(fitTxt, '20 סינתטאזות + עריכת Val/Ile (1:40k)', 244, 83, 138, 7.0, 'success', 700),
        box(12, 26, 148, 68, 'tint-success', 'success'),
        txt(fitTxt, 'ריבוזום (E / P / A) ואנרגיה', 86, 40, 138, 7.8, 'success', 700),
        txt(fitTxt, 'EF-Tu-GTP + 16S rRNA (הגהה קינטית)', 86, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, '23S rRNA ריבוזים (מעל 1.8 nm מחלבון)', 86, 68, 138, 7.0, 'warning', 700),
        txt(fitTxt, 'EF-G · ≥4 פוספטים/קשר · תעלה 10×1.5 nm', 86, 83, 138, 6.9, 'label2', 500),
        box(170, 104, 148, 62, 'surface', 'sep'),
        txt(fitTxt, 'אתחול באאוקריוט מול חיידק', 244, 119, 138, 7.7, 'label', 700),
        txt(fitTxt, 'Met-tRNAi מועמס ב-P · סריקת eIF4E/G', 244, 135, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'Kozak (מעגלי) vs Shine–Dalgarno (16S)', 244, 151, 138, 7.1, 'label2', 500),
        box(12, 104, 148, 62, 'tint-warning', 'warning'),
        txt(fitTxt, 'סיום, סלנוציסטאין והדבקה', 86, 119, 138, 7.7, 'warning', 700),
        txt(fitTxt, 'Release factors ב-A · UGA+Selenocysteine', 86, 135, 138, 7.0, 'label', 600),
        txt(fitTxt, 'חיתוך אינטרוני tRNA ע״י חלבון + ליגאז', 86, 151, 138, 7.0, 'label2', 500),
      ].join(''));
    },

    molbio_ch06_unit4_antibiotics_nmd_chaperones_proteasome(fitTxt) {
      return svgWrap(fitTxt, 'אנטיביוטיקה (Table 6–4), NMD/RQC, שפרונים ופרוטאזום 26S', [
        box(170, 26, 148, 72, 'tint-danger', 'danger'),
        txt(fitTxt, 'מפת תקיפה אנטיביוטית', 244, 40, 138, 7.8, 'danger', 700),
        txt(fitTxt, 'Tetracycline (A) · Streptomycin (שגיאה)', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'Chloramphenicol (PT חיידק + מיטוכונדריה)', 244, 68, 138, 6.9, 'warning', 600),
        txt(fitTxt, 'Erythromycin (יציאה) · Rifamycin (RNAP)', 244, 83, 138, 6.9, 'label2', 500),
        box(12, 26, 148, 72, 'tint-warning', 'warning'),
        txt(fitTxt, 'איכות תרגום וקיפול', 86, 40, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'NMD: קודון Stop לפני EJC ← Upf', 86, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'RQC בהתנגשות ריבוזומים (אוביקוויטין)', 86, 68, 138, 7.0, 'label', 600),
        txt(fitTxt, 'hsp70 (~5 aa) ← חבית hsp60/TRiC (~10 s)', 86, 83, 138, 7.0, 'success', 700),
        box(12, 108, 306, 58, 'tint-accent', 'accent'),
        txt(fitTxt, 'צומת פרוטאזום 26S: סימון Lys48–Ub על-ידי קומפלקס E2/E3 (זיהוי N-terminus שעבר אצטילציה)', 165, 123, 294, 7.3, 'accent', 700),
        txt(fitTxt, 'כיפת 19S (טבעת AAA-ATPase מפרידה Ub ומיישרת שרשרת) ← השחלה לגליל 20S', 165, 139, 294, 7.2, 'label', 600),
        txt(fitTxt, 'גליל 20S (4 טבעות הפטמריות) חותך לפפטידים · Puromycin חוסם חיידק וגם אאוקריוט', 165, 154, 294, 7.1, 'danger', 700),
      ].join(''));
    },

    molbio_ch06_unit5_rna_world_evolution_dna(fitTxt) {
      return svgWrap(fitTxt, 'עולם ה-RNA, ריבוזימים במבחנה (Table 6–5) והמעבר ל-DNA', [
        box(170, 26, 148, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'פרדוקס מידע-קטליזה ← RNA', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'שומר תבנית + מקופל כריבוזים:', 244, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, '23S rRNA (חלבון) · U2+U6 · RNase P', 244, 68, 138, 7.1, 'success', 700),
        txt(fitTxt, 'במבחנה: קשר Amide וביקוע RNA', 244, 83, 138, 7.1, 'label2', 500),
        box(12, 26, 148, 66, 'tint-warning', 'warning'),
        txt(fitTxt, 'שרשרת המוצא המוקדם', 86, 40, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'HCHO ← סוכר Ribose / rNTPs', 86, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, 'החלבון קדם להופעת ה-DNA!', 86, 68, 138, 7.2, 'danger', 700),
        txt(fitTxt, 'Ribonucleotide reductase: rNTP→dNTP', 86, 83, 138, 7.0, 'accent', 600),
        box(12, 102, 306, 64, 'tint-success', 'success'),
        txt(fitTxt, 'שלוש הסיבות להשתלטות ה-DNA כארכיון תורשתי קבוע:', 165, 118, 294, 7.8, 'success', 700),
        txt(fitTxt, '1. יציבות כימית ללא קבוצת 2′–OH הריאקטיבית שב-RNA', 165, 134, 294, 7.3, 'label', 600),
        txt(fitTxt, '2. דו-גדילי המשמר עותק גיבוי לתיקון · 3. מתילציית U→T לזיהוי דה-אמינצית C→U', 165, 150, 294, 7.1, 'accent', 600),
      ].join(''));
    },

    // ── Ch. 07: Control of Gene Expression (5 diagrams) ──
    molbio_ch07_unit1_gene_control_motifs_pioneer(fitTxt) {
      return svgWrap(fitTxt, 'תחנות בקרה (Fig. 7–6), מוטיבי DNA וחלוצים מול נוקלאוזום', [
        box(170, 26, 148, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'זהות גנום + 7 תחנות בקרה', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'Gurdon ושיבוט צמח (30–60% גנים)', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'תחנה 1: אתחול שעתוק (המרכזית)', 244, 68, 138, 7.2, 'success', 700),
        txt(fitTxt, '~10% חלבונים קושרי DNA (5–12 bp)', 244, 83, 138, 7.0, 'label2', 500),
        box(12, 26, 148, 66, 'surface', 'sep'),
        txt(fitTxt, '6 מוטיבים ב-Major groove', 86, 40, 138, 7.8, 'label', 700),
        txt(fitTxt, 'HTH (3.4 nm) · Homeodomain (וחריץ קטן)', 86, 54, 138, 6.9, 'label', 600),
        txt(fitTxt, 'Leu zipper (Coiled-coil) · HLH דימר', 86, 68, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'Zn finger (בצברים) · β-sheet', 86, 83, 138, 7.2, 'warning', 700),
        box(12, 102, 306, 64, 'tint-success', 'success'),
        txt(fitTxt, 'מענה התא למחסום הנוקלאוזום ויצירת עקומת S קואופרטיבית', 165, 118, 294, 7.7, 'success', 700),
        txt(fitTxt, 'החלשת זיקה ב-20× (קצה) ועד 200× (ליבה): גיוס הדדי לחשוף מוטיב על הנוקלאוזום', 165, 135, 294, 7.2, 'label', 600),
        txt(fitTxt, 'חלוצי Oct4 / Sox2 (Fig. 7–13) קושרים מוטיב חשוף ופורצים כרומטין סגור לגיוס פקטורים', 165, 151, 294, 7.2, 'accent', 600),
      ].join(''));
    },

    molbio_ch07_unit2_operons_enhancers_ctcf_repressors(fitTxt) {
      return svgWrap(fitTxt, 'אופרון Lac/Trp, Enhancers, לולאות DNA, דכאים ו-CTCF', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'חיידקים: Lac (AND) vs Trp', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, '+Allolactose מסלק Lac repressor', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, '−Glucose → +cAMP-CAP (×1,000)', 244, 68, 138, 7.1, 'success', 700),
        txt(fitTxt, 'Trp קו-רפרסור · לולאת NtrC מרחוק', 244, 83, 138, 7.0, 'label2', 500),
        box(12, 26, 148, 68, 'tint-success', 'success'),
        txt(fitTxt, 'אאוקריוט: Enhancers עד 100 kb', 86, 40, 138, 7.6, 'success', 700),
        txt(fitTxt, 'Mediator (מעל 30 ת״י) + קונדנסטים', 86, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'IFN-β: K9ac→S10ph→K14ac→TFIID', 86, 68, 138, 7.0, 'warning', 700),
        txt(fitTxt, 'שחרור השהיית Pol II (~50 nt) לחציה', 86, 83, 138, 7.0, 'accent', 600),
        box(170, 104, 148, 62, 'tint-danger', 'danger'),
        txt(fitTxt, '6 מנגנוני דיכוי (Fig. 7–27)', 244, 119, 138, 7.7, 'danger', 700),
        txt(fitTxt, 'תחרות · חסימת הפעלה · נעילת TBP', 244, 135, 138, 7.1, 'label', 600),
        txt(fitTxt, 'גיוס רימודלר, HDAC ו-HMTs למסכה', 244, 151, 138, 7.1, 'label2', 500),
        box(12, 104, 148, 62, 'surface', 'sep'),
        txt(fitTxt, 'מבודדי CTCF (Insulators)', 86, 119, 138, 7.8, 'label', 700),
        txt(fitTxt, 'בגבול TAD: לוכד Enhancer בלולאה', 86, 135, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'חוסם גלישה ל-Promoter זר שכן', 86, 151, 138, 7.1, 'label2', 500),
      ].join(''));
    },

    molbio_ch07_unit3_combinatorial_ips_memory_xist(fitTxt) {
      return svgWrap(fitTxt, 'מודולים (Eve, iPS), זיכרון אפיגנטי (CG), החתמה ו-Xist', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'קומבינטוריקה ו-iPS (Oct/Sox/Klf4)', 244, 40, 138, 7.5, 'accent', 700),
        txt(fitTxt, 'Eve stripe 2: +Bicoid/Hb, −Krüppel/Gt', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'α-globin R1–R5 · MyoD · Eyeless', 244, 68, 138, 7.1, 'label', 600),
        txt(fitTxt, 'לולאת FFL (Fig. 7–44): קצר vs ממושך', 244, 83, 138, 7.0, 'success', 700),
        box(12, 26, 148, 68, 'tint-warning', 'warning'),
        txt(fitTxt, '4 ערוצי זיכרון אפיגנטי (Fig. 7–56)', 86, 40, 138, 7.5, 'warning', 700),
        txt(fitTxt, 'מתילאז משמר על גדיל חצי-ממותל', 86, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, '~20k CG islands לא-ממותלים (60%)', 86, 68, 138, 7.0, 'accent', 600),
        txt(fitTxt, 'Reader–Writer · משוב חיובי · פריון', 86, 83, 138, 7.1, 'label2', 500),
        box(170, 104, 148, 62, 'surface', 'sep'),
        txt(fitTxt, 'החתמה (Igf2 / Kcnq1)', 244, 119, 138, 7.8, 'label', 700),
        txt(fitTxt, 'אימהי ללא מתילציה ← CTCF חוסם', 244, 135, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'אבהי ממותל ← Enhancer מגיע ל-Igf2', 244, 151, 138, 7.1, 'success', 700),
        box(12, 104, 148, 62, 'tint-danger', 'danger'),
        txt(fitTxt, 'השתקת X (Xist ~20 kb)', 86, 119, 138, 7.8, 'danger', 700),
        txt(fitTxt, 'פועל ב-cis ← כרומוזום X מרוכז', 86, 135, 138, 7.1, 'label', 600),
        txt(fitTxt, '15–20% גנים נמלטים בתוך לולאות CTCF', 86, 151, 138, 7.0, 'warning', 700),
      ].join(''));
    },

    molbio_ch07_unit4_posttrans_radar_apob_iron(fitTxt) {
      return svgWrap(fitTxt, 'שחבור, ADAR/ApoB, ייצוא Rev, זרחון eIF2 ומאזן ברזל', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'שחבור, Poly-A ועריכת RNA', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'HIV Tat/TAR · CstF↑ בתא B ← מופרש', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'Dscam (38,016) · ריבוסוויץ׳ · circRNA', 244, 68, 138, 7.0, 'label2', 500),
        txt(fitTxt, 'ADAR (A→I=G) · ApoB (מעי UAA, כבד שלם)', 244, 83, 138, 6.9, 'success', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'ייצוא Rev ועומס תרגום', 86, 40, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'HIV Rev/RRE + Crm1 מוציאים אינטרון', 86, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'זרחון eIF2 ⊣ eIF2B (תרגום 1/5)', 86, 68, 138, 7.1, 'danger', 700),
        txt(fitTxt, 'מדליק Gcn4 (uORFs) + חילופי IRES', 86, 83, 138, 7.0, 'accent', 600),
        box(12, 106, 306, 60, 'tint-success', 'success'),
        txt(fitTxt, 'בקרת ברזל כפולה בידי אקוניטאז (מחסור −Fe מפעיל קשירה ל-RNA במנוגד):', 165, 121, 294, 7.5, 'success', 700),
        txt(fitTxt, '1. קושר 5′ UTR של Ferritin וחוסם תרגום  |  2. קושר 3′ UTR של TfR ומייצב נגד פירוק', 165, 138, 294, 7.2, 'label', 600),
        txt(fitTxt, 'פירוק גלובלי: קיצור ל-~25 A ← Decapping/3′→5′ · P-bodies מול Stress granules', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    molbio_ch07_unit5_ncrna_mirna_sirna_pirna_crispr(fitTxt) {
      return svgWrap(fitTxt, 'בקרת ncRNA: miRNA/siRNA/RITS, piRNA, CRISPR ו-lncRNAs', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'miRNA מול siRNA ו-RITS', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'Dicer (~23 nt) → Argonaute / RISC', 244, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, 'miRNA: ≥50% גנים, Seed 5′ ≥7 nt', 244, 68, 138, 7.0, 'success', 600),
        txt(fitTxt, 'siRNA: Transthyretin · RITS (H3K9me3)', 244, 83, 138, 6.9, 'warning', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'piRNA ו-KRAB-ZPF', 86, 40, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'מעל מיליון באשך · ללא Dicer!', 86, 54, 138, 7.2, 'danger', 700),
        txt(fitTxt, 'חציכה חד-גדילית + קצה 3′ 2′–O–Me', 86, 68, 138, 7.0, 'label', 600),
        txt(fitTxt, 'גיבוי KRAB-ZPF בזמן מחיקת מתילציה', 86, 83, 138, 7.0, 'label2', 500),
        box(170, 106, 148, 60, 'tint-success', 'success'),
        txt(fitTxt, 'CRISPR–Cas (זיכרון חיידקי)', 244, 121, 138, 7.7, 'success', 700),
        txt(fitTxt, 'הזרקת פולש לקצה 5′ של המערך', 244, 137, 138, 7.1, 'label', 600),
        txt(fitTxt, 'מוטיב PAM מונע תקיפה עצמית', 244, 152, 138, 7.2, 'danger', 700),
        box(12, 106, 148, 60, 'surface', 'sep'),
        txt(fitTxt, 'lncRNAs (מעל 200 nt)', 86, 121, 138, 7.8, 'label', 700),
        txt(fitTxt, '~5,000 פונקציונליים vs ~75% רעש', 86, 137, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'פיגומים · אנטגוניסטים · תיווך פאזי', 86, 152, 138, 7.1, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 08: Analyzing Cells, Molecules, and Systems (5 diagrams) ──
    molbio_ch08_unit1_culture_centrifuge_chromatography(fitTxt) {
      return svgWrap(fitTxt, 'תרבית, היברידומה, סרכוז (S vs CsCl) ועמודות טיהור', [
        box(170, 26, 148, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'תרבית והיברידומה', 244, 40, 138, 7.9, 'accent', 700),
        txt(fitTxt, 'Trypsin / Collagenase / EDTA', 244, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, '25–40 חלוקות (PtK שטוח בולט)', 244, 68, 138, 7.1, 'label2', 500),
        txt(fitTxt, 'B-cell + תא גידול (PEG + ברירה) ← mAb', 244, 83, 138, 6.9, 'success', 700),
        box(12, 26, 148, 66, 'tint-warning', 'warning'),
        txt(fitTxt, 'שני סוגי אולטרה-סרכוז', 86, 40, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'מהירות S (תלוי מסה וצורה):', 86, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'Hb (4.3S) vs Tropomyosin (2.6S)', 86, 68, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'שיווי-משקל צפיפות: Sucrose / CsCl', 86, 83, 138, 7.1, 'label2', 500),
        box(12, 102, 306, 64, 'tint-success', 'success'),
        txt(fitTxt, '3 עמודות כרומטוגרפיה לטיהור חלבון (עד ≤20× לשלב, לעומת זיקה):', 165, 118, 294, 7.6, 'success', 700),
        txt(fitTxt, '1. Ion-exchange (מטען מלח)  |  2. Gel-filtration (נקבוביות: הגדול יוצא ראשון!)', 165, 135, 294, 7.2, 'label', 600),
        txt(fitTxt, '3. Affinity chromatography (1,000–10,000× לשלב אחד) + TAP-tag לבידוד קומפלקס שלם', 165, 151, 294, 7.1, 'accent', 700),
      ].join(''));
    },

    molbio_ch08_unit2_sdspage_ms_fret_xray_nmr(fitTxt) {
      return svgWrap(fitTxt, 'SDS/2D-PAGE, ספקטרומטריית מסה, FRET ופענוח X-ray/NMR', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'ג׳לים ו-Western (מתחת ל-1 ng)', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'SDS–PAGE + β-ME: הפרדת מסה בלבד', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, '2D-PAGE: pI × MW (~2,000 נקודות)', 244, 68, 138, 7.1, 'label2', 500),
        txt(fitTxt, 'MALDI-TOF (+80 m/z בזרחון) · LC–MS/MS', 244, 83, 138, 6.9, 'success', 700),
        box(12, 26, 148, 68, 'tint-warning', 'warning'),
        txt(fitTxt, 'אינטראקציה אופטית בזמן אמת', 86, 40, 138, 7.7, 'warning', 700),
        txt(fitTxt, 'Fluorescence anisotropy (אטיות סיבוב)', 86, 55, 138, 7.0, 'label', 600),
        txt(fitTxt, 'FRET: מרחק ~1–5 nm בחלבון חי', 86, 70, 138, 7.3, 'accent', 700),
        txt(fitTxt, 'רגיש לזרחון, קישור ליגנד ו-co-IP', 86, 84, 138, 7.0, 'label2', 500),
        box(170, 104, 148, 62, 'tint-success', 'success'),
        txt(fitTxt, 'קריסטלוגרפיית X-ray', 244, 119, 138, 7.9, 'success', 700),
        txt(fitTxt, 'דורשת גביש ו-Phase (Heavy atoms)', 244, 135, 138, 7.1, 'label', 600),
        txt(fitTxt, 'רזולוציה גבוהה: ~0.1–0.15 nm', 244, 151, 138, 7.3, 'accent', 700),
        box(12, 104, 148, 62, 'surface', 'sep'),
        txt(fitTxt, 'NMR בתמיסה + BLAST', 86, 119, 138, 7.8, 'label', 700),
        txt(fitTxt, 'דינמיקה בתמיסה בלי גביש (≤~30 kDa)', 86, 135, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'חיפוש הומולוגיה ברצפי BLAST', 86, 151, 138, 7.1, 'label2', 500),
      ].join(''));
    },

    molbio_ch08_unit3_cdna_pcr_gibson_sequencing(fitTxt) {
      return svgWrap(fitTxt, 'הנדסת DNA (cDNA, BAC, Gibson, PCR) ו-4 דורות הריצוף', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'ספריות, FISH, PCR ו-Gibson', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'cDNA (RT+RNase H) · BAC (1–2, ≤1 Mb)', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, '30 nt (1:10¹⁸ FISH) · STRs (1:10¹⁰ PCR)', 244, 68, 138, 7.0, 'label2', 500),
        txt(fitTxt, 'Gibson: 5′ Exo + Pol + Ligase (15–40 bp)', 244, 83, 138, 6.9, 'success', 700),
        box(12, 26, 148, 68, 'surface', 'sep'),
        txt(fitTxt, 'דור 1 ו-2 (Sanger ו-Illumina)', 86, 40, 138, 7.6, 'label', 700),
        txt(fitTxt, 'Sanger: ddNTP (ללא 3′–OH) עוצר שרשרת', 86, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'Illumina: ~1,000 עותקים בצבר', 86, 68, 138, 7.2, 'accent', 600),
        txt(fitTxt, 'חוסם 3′ הפיך + פלואורופור לכל בסיס', 86, 83, 138, 7.0, 'label2', 500),
        box(170, 104, 148, 62, 'tint-success', 'success'),
        txt(fitTxt, 'דור 3 א׳: SMRT (PacBio)', 244, 119, 138, 7.8, 'success', 700),
        txt(fitTxt, 'מולקולה בודדת בנפח 20 zL', 244, 135, 138, 7.2, 'label', 600),
        txt(fitTxt, 'תווית בפוספט (תבנית מעגלית, קריאה חוזרת)', 244, 151, 138, 6.9, 'label2', 500),
        box(12, 104, 148, 62, 'tint-warning', 'warning'),
        txt(fitTxt, 'דור 3 ב׳: Nanopore + RNA-seq', 86, 119, 138, 7.6, 'warning', 700),
        txt(fitTxt, 'הפרעת זרם ללא סינתזה + זיהוי 5mC', 86, 135, 138, 7.1, 'danger', 700),
        txt(fitTxt, 'RNA-seq על cDNA (6 ORFs לחיפוש)', 86, 151, 138, 7.0, 'label', 600),
      ].join(''));
    },

    molbio_ch08_unit4_genetics_crispr_chipseq_ribo(fitTxt) {
      return svgWrap(fitTxt, 'גנטיקה קלאסית, KO, CRISPR–Cas9, ברקוד, ChIP ו-Ribo-seq', [
        box(170, 26, 148, 66, 'tint-accent', 'accent'),
        txt(fitTxt, 'מבחנים קלאסיים במפה', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'קומפלמנטציה: תקין ← שני גנים שונים', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'אפיסטזיס Null: ER קדם ל-Golgi', 244, 68, 138, 7.1, 'success', 700),
        txt(fitTxt, 'מוות סינתטי (מקבילי) · SNPs vs de novo', 244, 83, 138, 6.9, 'label2', 500),
        box(12, 26, 148, 66, 'tint-success', 'success'),
        txt(fitTxt, 'גנטיקה הפוכה ו-CRISPR', 86, 40, 138, 7.8, 'success', 700),
        txt(fitTxt, 'ES Knockout · Tet-OFF/Dox תלוי זמן', 86, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'CRISPR–Cas9 (PAM): NHEJ/HR · Cas9 מומתת', 86, 68, 138, 6.9, 'warning', 700),
        txt(fitTxt, '6,000 שמרי ברקוד (~1,000 חיוניים) · RNAi', 86, 83, 138, 6.9, 'danger', 600),
        box(12, 102, 306, 64, 'surface', 'sep'),
        txt(fitTxt, 'מדידת ביטוי ואינטראקציה גנומית (Fig. 8–52 ואילך):', 165, 118, 294, 7.7, 'label', 700),
        txt(fitTxt, 'qRT-PCR  |  scRNA-seq (44 קבוצות תאים באורגניזם)  |  מיפויים על 3–10 אלפי תאים', 165, 135, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'ChIP-seq: הצלבת פורמלדהיד (~200 nt)  |  Ribosome profiling: ~20 nt מוגנים תחת ריבוזום', 165, 151, 294, 7.2, 'success', 700),
      ].join(''));
    },

    molbio_ch08_unit5_odes_feedback_nullclines_ffl(fitTxt) {
      return svgWrap(fitTxt, 'משוואות קצב (τX), משוב חיובי (Nullclines) ו-FFL', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'משוואות קצב (Eqs. 8–4..8–6)', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'הכפלת kon+koff: מהיר בלי שינוי Eq', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'קצב פירוק [X]/τX (זמן חיים τX):', 244, 68, 138, 7.1, 'warning', 700),
        txt(fitTxt, 'פירוק מהיר = תגובה מהירה (במחיר [Xst])', 244, 83, 138, 6.9, 'danger', 700),
        box(12, 26, 148, 68, 'tint-success', 'success'),
        txt(fitTxt, 'מעגל משוב שלילי (Negative)', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'קצר: מאיץ ומגן משונות בייצור', 86, 55, 138, 7.2, 'label', 600),
        txt(fitTxt, 'ארוך (עיכוב רב-שלבי / 5 שלבים):', 86, 70, 138, 7.1, 'label2', 500),
        txt(fitTxt, 'יוצר תנודות (Oscillations)', 86, 84, 138, 7.3, 'danger', 700),
        box(170, 104, 148, 62, 'tint-warning', 'warning'),
        txt(fitTxt, 'משוב חיובי ו-Nullclines (h≫1)', 244, 119, 138, 7.6, 'warning', 700),
        txt(fitTxt, '3 חיתוכים = 2 יציבים + 1 לא-יציב', 244, 135, 138, 7.1, 'label', 600),
        txt(fitTxt, 'יוצר מתג דו-יציבי + Hysteresis', 244, 151, 138, 7.2, 'accent', 700),
        box(12, 104, 148, 62, 'surface', 'sep'),
        txt(fitTxt, 'מעגל FFL וסטוכסטיות (Elowitz)', 86, 119, 138, 7.6, 'label', 700),
        txt(fitTxt, 'Coherent (CAP/AraC): מסנן פולסים קצרים', 86, 135, 138, 6.9, 'accent', 600),
        txt(fitTxt, 'Incoherent (CAP/GalS): פולס + אקראיות', 86, 151, 138, 6.9, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 09: Visualizing Cells and Their Molecules (5 diagrams) ──
    molbio_ch09_unit1_lm_resolution_contrast_noise(fitTxt) {
      return svgWrap(fitTxt, 'נוסחת ההפרדה (0.2 µm), גילוי vs הפרדה, √N וניגודיות', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'Resolution = 0.61 λ / (n sin θ)', 244, 40, 138, 7.6, 'accent', 700),
        txt(fitTxt, 'שמן (n=1.51, NA=1.4) vs אוויר (NA≤1)', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'גבול הפרדה באור: ~0.2 µm (200 nm)', 244, 68, 138, 7.1, 'success', 700),
        txt(fitTxt, 'גילוי ≠ הפרדה: 25 nm נראה כ-≥0.2 µm', 244, 83, 138, 7.0, 'danger', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'רעש פוטונים (√N) ומצלמות', 86, 40, 138, 7.7, 'warning', 700),
        txt(fitTxt, 'N=100 ← 10% שגיאה; N=10k ← 1%', 86, 55, 138, 7.1, 'label', 600),
        txt(fitTxt, 'חשיפת אור גובלת בפוטוטוקסיות', 86, 70, 138, 7.1, 'label2', 500),
        txt(fitTxt, 'מצלמות CMOS רגישות + אופטיקה מתקנת', 86, 84, 138, 6.9, 'accent', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'ניגודיות לתא חי (הפרשי אינדקס שבירה): פאזה מול מידוד וקיבוע', 165, 121, 294, 7.5, 'label', 700),
        txt(fitTxt, 'חי (Fig. 9–7): Dark-field · Phase-contrast (הזזת פאזה + טבעת) · DIC (צל 3D בשיפוע)', 165, 137, 294, 7.1, 'accent', 600),
        txt(fitTxt, 'מקובע: Glutaraldehyde ← חיתוך Microtome (0.5–10 µm) + צביעת H&E', 165, 153, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    molbio_ch09_unit2_fluorescence_gfp_confocal_2p(fitTxt) {
      return svgWrap(fitTxt, 'מראה דיכרואית (NA⁴), GFP, FRET/FRAP ו-Confocal/2-Photon', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'אופטיקה פלואורסצנטית ו-GFP', 244, 40, 138, 7.6, 'accent', 700),
        txt(fitTxt, 'מראה דיכרואית (מתחת ל-510 ↗ / מעל 510 ⬆), NA⁴', 244, 54, 138, 6.8, 'label', 600),
        txt(fitTxt, 'BFP / CFP / GFP / YFP / RFP (חבית 11-β)', 244, 68, 138, 6.9, 'success', 700),
        txt(fitTxt, 'כרומופור אוטוקטליטי Ser + Tyr', 244, 83, 138, 6.9, 'label2', 500),
        box(12, 26, 148, 68, 'tint-warning', 'warning'),
        txt(fitTxt, 'FRET (1–5 nm, 1/r⁶) ו-FRAP', 86, 40, 138, 7.7, 'warning', 700),
        txt(fitTxt, 'חיישן Ca²⁺ (BFP/YFP): סגירה ← FRET↑', 86, 55, 138, 7.0, 'label', 600),
        txt(fitTxt, 'cAMP: התנתקות ← ירידת FRET↓', 86, 70, 138, 7.1, 'danger', 600),
        txt(fitTxt, 'FRAP: מדידת ניידות חלבון ממברנה', 86, 84, 138, 7.1, 'accent', 600),
        box(12, 104, 306, 62, 'tint-success', 'success'),
        txt(fitTxt, 'עומק אופטי ב-3D (סילוק אור מחוץ למישור המוקד):', 165, 119, 294, 7.7, 'success', 700),
        txt(fitTxt, 'Deconvolution (PSF, ~40 µm) ← Confocal (2 נקבוביות, ~150 µm) ← Multiphoton (~0.5 mm)', 165, 136, 294, 7.1, 'label', 600),
        txt(fitTxt, 'דו-פוטוני: שני פוטוני IR נספגים יחד (~1 fs) בלבד במוקד ← מינימום הלבנה ונזק במוח חי', 165, 152, 294, 7.1, 'accent', 600),
      ].join(''));
    },

    molbio_ch09_unit3_superres_exm_lightsheet_tirf(fitTxt) {
      return svgWrap(fitTxt, 'פריצת 200 nm (SIM, ExM, STED, SMLM), Light-sheet ו-TIRF', [
        box(12, 26, 306, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'סולם פריצת גבול העקיפה באור (~200 nm רגיל):', 165, 41, 294, 7.8, 'accent', 700),
        txt(fitTxt, 'SIM (~100 nm מוארה) ← ExM (ג׳ל אקרילט 4–10× במים ← ~25 nm בלי חומרה)', 165, 57, 294, 7.2, 'label', 600),
        txt(fitTxt, 'STED (~20 nm, לייזר דונאט מכבה שוליים, NPC 8)  |  SMLM PALM/STORM (~1–20 nm, 190 nm)', 165, 73, 294, 7.1, 'success', 700),
        txt(fitTxt, 'עקרון SMLM: הדלקה דלילה בזמן + מרכוז פסגה גאוסית (190 nm טבעות אקטין באקסון)', 165, 87, 294, 6.9, 'label2', 500),
        box(170, 104, 148, 62, 'tint-success', 'success'),
        txt(fitTxt, 'Light-sheet (אורתוגונלי)', 244, 119, 138, 7.7, 'success', 700),
        txt(fitTxt, 'יריעת אור (מתחת ל-1 µm) מאונכת לצילום', 244, 135, 138, 7.0, 'label', 600),
        txt(fitTxt, 'מעקב עובר שלם בלי הלבנה מיותרת', 244, 151, 138, 7.1, 'accent', 600),
        box(12, 104, 148, 62, 'tint-warning', 'warning'),
        txt(fitTxt, 'TIRF (קרוב לקרום)', 86, 119, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'זווית קריטית ← גל דועך (~200 nm)', 86, 135, 138, 7.1, 'label', 600),
        txt(fitTxt, 'אידיאלי לתנועת מנוע וקלתרין בודד', 86, 151, 138, 7.1, 'danger', 600),
      ].join(''));
    },

    molbio_ch09_unit4_tem_sem_vitreous_negstain(fitTxt) {
      return svgWrap(fitTxt, 'TEM vs SEM, קרח זגוגי (−180°C), Immunogold וצביעה שלילית', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'מגבלת עדשות אלקטרונים (TEM)', 244, 40, 138, 7.6, 'accent', 700),
        txt(fitTxt, '100 kV: λ=0.004 nm (גרפן 0.05 nm)', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'אברציות ← θ זעיר ← ביולוגי ~1 nm', 244, 68, 138, 7.1, 'danger', 600),
        txt(fitTxt, 'חיתוך דק 25–100 nm בתוך ואקום', 244, 83, 138, 7.1, 'label2', 500),
        box(12, 26, 148, 68, 'tint-success', 'success'),
        txt(fitTxt, 'SEM (משטח 3D, 0.5–10 nm)', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'סריקת קרן על פני דגימה מצופה מתכת', 86, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'עומק שדה גדול מתצוגה שטוחה', 86, 68, 138, 7.1, 'label2', 500),
        txt(fitTxt, 'טיפוסי ~10 nm (ובמכשירים עד 0.5–10 nm)', 86, 83, 138, 6.9, 'accent', 600),
        box(170, 104, 148, 62, 'surface', 'sep'),
        txt(fitTxt, 'Vitreous ice (−180°C) + Gold', 244, 119, 138, 7.6, 'label', 700),
        txt(fitTxt, 'קירור מהיר בלי גבישי קרח הורסים', 244, 135, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'Freeze substitution · Immunogold 10 nm', 244, 151, 138, 7.0, 'warning', 700),
        box(12, 104, 148, 62, 'tint-warning', 'warning'),
        txt(fitTxt, 'צביעה חיובית מול שלילית', 86, 119, 138, 7.7, 'warning', 700),
        txt(fitTxt, 'חיובית: Os, U, Pb לחיתוך כהה', 86, 135, 138, 7.1, 'label', 600),
        txt(fitTxt, 'שלילית: Uranyl סביב בהיר (~2 nm)', 86, 151, 138, 7.1, 'success', 700),
      ].join(''));
    },

    molbio_ch09_unit5_tomography_cryoem_clem_fibsem(fitTxt) {
      return svgWrap(fitTxt, 'טומוגרפיה, Single-particle CryoEM (1.2 Å), CLEM ו-FIB–SEM', [
        box(170, 26, 148, 68, 'tint-accent', 'accent'),
        txt(fitTxt, 'Cryo-ET (טומוגרפיה ±60°)', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'נגד השטחת 2D בהטלת TEM רגילה', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'Subtomogram averaging:', 244, 68, 138, 7.1, 'success', 700),
        txt(fitTxt, 'COP1 מתחת ל-2 nm · Spike 0.35 nm', 244, 83, 138, 7.0, 'label2', 500),
        box(12, 26, 148, 68, 'tint-success', 'success'),
        txt(fitTxt, 'Single-particle CryoEM (300 kV)', 86, 40, 138, 7.6, 'success', 700),
        txt(fitTxt, '−160°C + מיצוע אלפי זוויות (≥100 kDa)', 86, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'Apoferritin: 0.12 nm (1.2 Å אטומי!)', 86, 68, 138, 7.2, 'accent', 700),
        txt(fitTxt, '5 יתרונות: בלי גביש, גמישות, קרומי', 86, 83, 138, 7.0, 'warning', 700),
        box(12, 104, 306, 62, 'surface', 'sep'),
        txt(fitTxt, 'מיפוי שלם ברזולוציית על (השוואת Trade-offs בגשר אופטיקה ← אלקטרונים):', 165, 119, 294, 7.5, 'label', 700),
        txt(fitTxt, 'CLEM: פלואורסצנציה מוצאת אירוע נדיר (IRE1 ב-ER) ואלקטרונים מציגים אולטרה-מבנה', 165, 136, 294, 7.1, 'accent', 600),
        txt(fitTxt, 'FIB–SEM: כרסום גליום (~10 nm) + SIM ← תא שלם ב-~5 nm  |  בחירת שיטה = פשרות', 165, 152, 294, 7.1, 'success', 700),
      ].join(''));
    },
  });
})();
// === WAVE 4A SVGS START ===
;(function () {
  const { svgWrap, box, txt, lineArr } = window.WAVE_SVG_HELPERS;

  Object.assign(window.WAVE_DIAGRAM_RENDERERS, {
    // ── Ch. 01: The Foundations of Biochemistry (5 diagrams) ──
    biochem_ch01_unit1_carbon_geometry(fitTxt) {
      return svgWrap(fitTxt, 'יסודות החיים (H, O, N, C מעל 99%) וגאומטריית הפחמן (Fig. 1-13)', [
        box(220, 26, 98, 72, 'tint-accent', 'accent'),
        txt(fitTxt, 'הרכב היסודות בתא', 269, 41, 88, 7.9, 'accent', 700),
        txt(fitTxt, 'H, O, N, C: מעל 99% מסה', 269, 56, 88, 7.1, 'label', 600),
        txt(fitTxt, 'ברזל: 0.3% מהמוגלובין', 269, 71, 88, 7.1, 'warning', 600),
        txt(fitTxt, 'החיים: ~4 מיליארד שנה', 269, 85, 88, 7.0, 'label2', 500),
        box(116, 26, 96, 72, 'tint-success', 'success'),
        txt(fitTxt, 'קשר יחיד C—C', 164, 41, 86, 8.0, 'success', 700),
        txt(fitTxt, 'אורך: 0.154 nm', 164, 56, 86, 7.3, 'label', 600),
        txt(fitTxt, 'זווית טטרהדרלית: 109.5°', 164, 71, 86, 7.2, 'accent', 700),
        txt(fitTxt, 'סיבוב חופשי מלא', 164, 85, 86, 7.1, 'label2', 600),
        box(12, 26, 96, 72, 'tint-warning', 'warning'),
        txt(fitTxt, 'קשר כפול C=C', 60, 41, 86, 8.0, 'warning', 700),
        txt(fitTxt, 'אורך קצר: 0.134 nm', 60, 56, 86, 7.3, 'label', 600),
        txt(fitTxt, 'גאומטריה מישורית וקשיחה', 60, 71, 86, 7.1, 'danger', 700),
        txt(fitTxt, 'אין סיבוב חופשי (cis/trans)', 60, 85, 86, 7.0, 'label2', 600),
        box(12, 108, 306, 58, 'surface', 'sep'),
        txt(fitTxt, 'ורסטיליות הפחמן: 4 אלקטרוני ערכיות יוצרים שלדים קוולנטיים יציבים', 165, 124, 294, 7.6, 'accent', 700),
        txt(fitTxt, 'קשרי C—O, C—N, C—H מאפשרים הוספת קבוצות פונקציונליות מגוונות', 165, 140, 294, 7.3, 'label', 600),
        txt(fitTxt, 'שילוב קשרים יחידים וכפולים קובע את גמישות המקרומולקולות בתא', 165, 155, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch01_unit2_molecular_hierarchy(fitTxt) {
      return svgWrap(fitTxt, 'קבוצות פונקציונליות, Mr מול Da והרכב E. coli (Table 1-1)', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'Acetyl-CoA ומסה מולקולרית', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'Thioester · Amido · Imidazole', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'Mr חסר יחידות מול m בדלטון (Da)', 244, 68, 138, 7.1, 'success', 700),
        txt(fitTxt, '1 Da = 1 u = 1.6606 × 10⁻²⁴ g', 244, 83, 138, 7.0, 'label2', 600),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'הרכב תא E. coli (Table 1-1)', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'מים 70% · חלבונים 15% (~3,000 מינים)', 86, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'RNA 6% (~3,000) · רב-סוכר 3% (~20)', 86, 68, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'ליפידים 2% (~50) · DNA 1% · מונומרים ~2,600', 86, 83, 138, 6.9, 'warning', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'מקרומולקולות: פולימרים עם Mr מעל 5,000 (חלבונים, חומצות גרעין, רב-סוכרים)', 165, 122, 294, 7.5, 'label', 700),
        txt(fitTxt, 'ליפידים (Mr 750–1,500) אינם מקרומולקולות אך מתארגנים למבני-על ממברנליים', 165, 138, 294, 7.3, 'danger', 600),
        txt(fitTxt, 'מטבולום: כלל המולקולות הקטנות בתא (מטבוליטים מרכזיים Mr ~100–500 ומשניים)', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch01_unit3_stereochemistry(fitTxt) {
      return svgWrap(fitTxt, 'תצורה (Configuration) מול קונפורמציה וכיראליות (2ⁿ)', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'תצורה (שבירת קשר קוולנטי!)', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'cis/trans: חומצה מלאית מול פומרית', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, '11-cis-retinal → all-trans (250 kJ/mol)', 244, 68, 138, 7.0, 'warning', 700),
        txt(fitTxt, 'n מרכזים כיראליים ← 2ⁿ סטריאואיזומרים', 244, 83, 138, 7.1, 'success', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'קונפורמציה וסטריאוספציפיות', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'סיבוב סביב קשר יחיד בלי שבירת קשר', 86, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'Ethane: Staggered מול Eclipsed', 86, 68, 138, 7.1, 'accent', 600),
        txt(fitTxt, 'אספרטיים מתוק/מר · (S)-Citalopram', 86, 83, 138, 7.1, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'אננטיומרים: תמונות ראי (תכונות כימיות זהות, סיבוב אור מקוטב הפוך — פסטר 1843)', 165, 122, 294, 7.4, 'label', 700),
        txt(fitTxt, 'דיאסטריאומרים: סטריאואיזומרים שאינם תמונות ראי (תכונות פיזיקליות וכימיות שונות)', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'כל האינטראקציות הביוכימיות באנזימים ובקולטנים הן סטריאוספציפיות לחלוטין', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch01_unit4_thermodynamics_steady_state(fitTxt) {
      return svgWrap(fitTxt, 'מצב עמיד דינמי, אנטרופיה ומשוואת גיבס (ΔG = ΔH − TΔS)', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'התא כמערכת פתוחה במצב עמיד', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'רחוק משיווי משקל (בשיווי משקל = מוות)', 244, 54, 138, 7.1, 'danger', 700),
        txt(fitTxt, 'מידע ביולוגי = אנטרופיה שלילית', 244, 68, 138, 7.1, 'label', 600),
        txt(fitTxt, 'גלוקוז + 6 O₂ (7) → 6 CO₂ + 6 H₂O (12)', 244, 83, 138, 7.0, 'success', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'אנרגיה חופשית של גיבס', 86, 40, 138, 7.8, 'warning', 700),
        txt(fitTxt, 'ΔG = ΔH − TΔS (ב-T, P קבועים)', 86, 54, 138, 7.3, 'accent', 700),
        txt(fitTxt, 'אקסרגוני: ΔG שלילי (ספונטני)', 86, 68, 138, 7.2, 'success', 700),
        txt(fitTxt, 'אנדרגוני: ΔG חיובי (דורש השקעה)', 86, 83, 138, 7.2, 'danger', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'החוק הראשון: שימור האנרגיה  |  החוק השני: אנטרופיית היקום (מערכת + סביבה) תמיד גדלה', 165, 122, 294, 7.4, 'label', 700),
        txt(fitTxt, 'פוטוטרופים קולטים אור שמש  ·  כימוטרופים מחמצנים חומרי הזנה אורגניים או אי-אורגניים', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'התא משמר סדר פנימי גבוה על ידי שחרור חום והגדלת מספר המולקולות האקראיות בסביבה', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch01_unit5_coupling_catalysis_feedback(fitTxt) {
      return svgWrap(fitTxt, 'צימוד אנרגטי (+13.8 − 30.5 = −16.7 kJ/mol), ΔG‡ ועיכוב משוב', [
        box(220, 26, 98, 72, 'tint-accent', 'accent'),
        txt(fitTxt, 'צימוד באמצעות ATP', 269, 41, 88, 7.9, 'accent', 700),
        txt(fitTxt, 'גלוקוז→G6P: +13.8', 269, 55, 88, 7.1, 'danger', 600),
        txt(fitTxt, 'ATP→ADP+Pi: −30.5', 269, 69, 88, 7.1, 'success', 700),
        txt(fitTxt, 'סה״כ ΔG° = −16.7 kJ/mol', 269, 84, 88, 7.2, 'accent', 700),
        box(116, 26, 96, 72, 'tint-success', 'success'),
        txt(fitTxt, 'ΔG בתא מול ΔG°', 164, 41, 86, 7.9, 'success', 700),
        txt(fitTxt, 'ΔG° = −RT ln Keq', 164, 55, 86, 7.2, 'label', 600),
        txt(fitTxt, 'Keq = 2.22 × 10⁵ M', 164, 69, 86, 7.1, 'label2', 600),
        txt(fitTxt, 'בתא (Q=5×10⁻⁴): ~−50 kJ/mol', 164, 84, 86, 7.0, 'warning', 700),
        box(12, 26, 96, 72, 'tint-warning', 'warning'),
        txt(fitTxt, 'קטליזה ובקרת משוב', 60, 41, 86, 7.8, 'warning', 700),
        txt(fitTxt, 'אנזים מוריד רק את ΔG‡!', 60, 55, 86, 7.1, 'accent', 700),
        txt(fitTxt, 'L-Threonine → L-Isoleucine', 60, 69, 86, 6.9, 'label', 600),
        txt(fitTxt, 'מעכב אלוסטרית את E₁', 60, 84, 86, 7.1, 'danger', 700),
        box(12, 108, 306, 58, 'surface', 'sep'),
        txt(fitTxt, 'ערכי האנרגיה החופשית הם אדיטיביים עבור תגובות החולקות תוצר ביניים משותף', 165, 124, 294, 7.5, 'label', 700),
        txt(fitTxt, 'קטבוליזם משחרר אנרגיה לייצור ATP ו-NADH/NADPH המניעים את האנבוליזם', 165, 140, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'עיכוב משוב (Feedback inhibition) מונע בזבוז אנרגיה וחומרי גלם במסלול ביוסינתטי', 165, 155, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 02: Water, the Solvent of Life (5 diagrams) ──
    biochem_ch02_unit1_water_hbond_coulomb(fitTxt) {
      return svgWrap(fitTxt, 'גאומטריית המים (104.5°), קשרי מימן וחוק קולון (ε = 78.5)', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'מולקולת המים וקשר המימן', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'זווית 104.5° (דחיית זוגות לא-קושרים)', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'חוזק קשר מימן: ~23 kJ/mol (מול 470 O—H)', 244, 68, 138, 7.0, 'warning', 700),
        txt(fitTxt, 'קרח: 4.0 קשרים · מים נוזליים: ~3.4 (1–20 ps)', 244, 83, 138, 6.9, 'success', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'ממיסות וחוק קולון', 86, 40, 138, 7.8, 'success', 700),
        txt(fitTxt, 'F = Q₁Q₂ / (ε · r²) — מיסוך דיאלקטרי', 86, 54, 138, 7.2, 'accent', 700),
        txt(fitTxt, 'מים ב-25°C: ε = 78.5 (בנזן: ε = 4.6)', 86, 68, 138, 7.1, 'label', 600),
        txt(fitTxt, 'המסת NaCl: ΔH חיובי קטן, ΔS חיובי גדול!', 86, 83, 138, 7.0, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'קשר המימן הוא בן ~10% קוולנטי ו-~90% אלקטרוסטטי, והוא החזק ביותר כשהאטומים על קו ישר', 165, 122, 294, 7.4, 'label', 700),
        txt(fitTxt, 'גזי O₂, N₂, CO₂ הם לא-קוטביים ומסיסים בקושי במים (נדרשים נשאים כהמוגלובין וביקרבונט)', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'התמוססות גביש יוני מונעת תרמודינמית על ידי העלייה החדה באנטרופיה של היונים והמים', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch02_unit2_hydrophobic_osmosis(fitTxt) {
      return svgWrap(fitTxt, 'האפקט ההידרופובי (ΔS של המים!), כוחות ואן-דר-וואלס ואוסמוזה', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'האפקט ההידרופובי ואמפיפיליות', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'כלוב מים מסודר סביב זנב לא-קוטבי (ΔS שלילי)', 244, 54, 138, 7.0, 'danger', 600),
        txt(fitTxt, 'התלכדות למיצלה/דו-שכבה משחררת מים (ΔS חיובי!)', 244, 68, 138, 7.0, 'success', 700),
        txt(fitTxt, 'חשיבות קריטית בקיפול חלבון וקישור ליגנד', 244, 83, 138, 7.0, 'label', 600),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'אוסמוזה ולחץ אוסמוטי (Π = icRT)', 86, 40, 138, 7.7, 'warning', 700),
        txt(fitTxt, 'תכונה קוליגטיבית (תלויה במספר החלקיקים!)', 86, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'איזוטוני · היפרטוני (כיווץ) · היפוטוני (התנפחות)', 86, 68, 138, 6.9, 'accent', 700),
        txt(fitTxt, 'אגירת גליקוגן מונעת התפוצצות אוסמוטית', 86, 83, 138, 7.0, 'success', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'ארבעת הקשרים החלשים: קשרי מימן, אינטראקציות יוניות (גשר מלח), הידרופוביות וואן-דר-וואלס', 165, 122, 294, 7.4, 'label', 700),
        txt(fitTxt, 'רדיוס ואן-דר-וואלס (~4 kJ/mol): איזון בין משיכת דיפולים מושרים לדחיית ענני אלקטרונים', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'מולקולות מים קשורות בחללי חלבונים (כגון ב-Hemoglobin ו-Cytochrome f) מייצבות את המבנה', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch02_unit3_proton_hopping_kw_ph(fitTxt) {
      return svgWrap(fitTxt, 'קפיצת פרוטונים (Proton Hopping), Kw = 10⁻¹⁴ M² וסולם ה-pH', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'יינון מים וקפיצת פרוטונים', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'H₂O ⇌ H⁺ + OH⁻ (יון הידרוניום H₃O⁺)', 244, 54, 138, 7.2, 'label', 600),
        txt(fitTxt, 'Proton hopping ברשת קשרי המימן:', 244, 68, 138, 7.1, 'warning', 700),
        txt(fitTxt, 'מהיר בהרבה מדיפוזיה של Na⁺, K⁺ או Cl⁻!', 244, 83, 138, 7.0, 'success', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'מכפלת היונים Kw וסולם ה-pH', 86, 40, 138, 7.8, 'success', 700),
        txt(fitTxt, '[H₂O] = (1,000 g/L)/(18.015 g/mol) = 55.5 M', 86, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'Kw = [H⁺][OH⁻] = (55.5 M)(1.8×10⁻¹⁶ M) = 10⁻¹⁴ M²', 86, 68, 138, 6.8, 'accent', 700),
        txt(fitTxt, 'pH = −log[H⁺]  |  pH + pOH = 14 (ניטרלי = 7.0)', 86, 83, 138, 7.0, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'סולם ה-pH הוא לוגריתמי (בסיס 10): ירידה של יחידת pH אחת = עלייה פי 10 בריכוז [H⁺]!', 165, 122, 294, 7.5, 'danger', 700),
        txt(fitTxt, 'דם עורקי תקין: pH 7.40  ·  ציטוזול: ~7.0–7.4  ·  ליזוזום: ~4.5–5.0  ·  מיץ קיבה: ~1.5–2.0', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'חמצת (Acidosis): pH דם מתחת ל-7.35  |  בססת (Alkalosis): pH דם מעל 7.45', 165, 154, 294, 7.2, 'label', 600),
      ].join(''));
    },

    biochem_ch02_unit4_titration_henderson_hasselbalch(fitTxt) {
      return svgWrap(fitTxt, 'קבוע הפירוק Ka, עקומת טיטרציה ומשוואת הנדרסון-הסלבלך', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'חומצות חלשות ו-pKa', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'HA ⇌ H⁺ + A⁻  |  Ka = ([H⁺][A⁻]) / [HA]', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'pKa = −log Ka (ככל ש-pKa קטן ← חומצה חזקה)', 244, 68, 138, 7.0, 'warning', 700),
        txt(fitTxt, 'חומצה אצטית: pKa = 4.76 · פוספט H₂PO₄⁻: 6.86', 244, 83, 138, 6.9, 'success', 600),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'משוואת הנדרסון-הסלבלך וטווח הבופר', 86, 40, 138, 7.6, 'success', 700),
        txt(fitTxt, 'pH = pKa + log([A⁻] / [HA])', 86, 54, 138, 7.5, 'accent', 700),
        txt(fitTxt, 'בנקודת האמצע: [A⁻] = [HA] ← pH = pKa!', 86, 68, 138, 7.2, 'label', 700),
        txt(fitTxt, 'טווח קיבולת הבופר היעיל: pKa ± 1 יחידת pH', 86, 83, 138, 7.0, 'warning', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'בנקודת הפיתול (pH = pKa) השיפוע של עקומת הטיטרציה הוא המתון ביותר וההתנגדות לשינוי pH מרבית', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'כאשר [A⁻]/[HA] = 10:1 מתקיים pH = pKa + 1  |  כאשר [A⁻]/[HA] = 1:10 מתקיים pH = pKa − 1', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'חומצה זרחתית (H₃PO₄) היא תלת-פרוטית עם שלוש מדרגות טיטרציה: pKa₁=2.14, pKa₂=6.86, pKa₃=12.4', 165, 154, 294, 7.0, 'label2', 500),
      ].join(''));
    },

    biochem_ch02_unit5_bicarbonate_buffers_acidosis(fitTxt) {
      return svgWrap(fitTxt, 'בופר הפוספט, היסטידין ומערכת הביקרבונט הפתוחה בדם (pH 7.4)', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'בופרים תוך-תאיים (ציטוזול)', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'בופר פוספט: H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'pKa = 6.86 (טווח יעיל 5.9–7.9)', 244, 68, 138, 7.2, 'success', 700),
        txt(fitTxt, 'שיירי Histidine בחלבונים: pKa טבעת ≈ 6.0', 244, 83, 138, 7.0, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'בופר הביקרבונט בדם (מערכת פתוחה!)', 86, 40, 138, 7.6, 'success', 700),
        txt(fitTxt, 'CO₂(g) ⇌ CO₂(d) + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻', 86, 54, 138, 6.7, 'label', 600),
        txt(fitTxt, 'pH = 6.1 + log([HCO₃⁻] / (0.23 × pCO₂))', 86, 68, 138, 7.1, 'accent', 700),
        txt(fitTxt, 'ב-pH 7.4: יחס [HCO₃⁻]/[H₂CO₃] ≈ 20 : 1', 86, 83, 138, 7.1, 'danger', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'מדוע ביקרבונט יעיל ב-pH 7.4 למרות pKa = 6.1? כי הריאות פולטות CO₂ ושומרות על [CO₂(d)] קבוע!', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'היפרוונטילציה ← פליטת CO₂ מוגברת ← עליית pH הדם (בססת נשימתית)  |  היפווונטילציה ← חמצת נשימתית', 165, 138, 294, 7.1, 'accent', 600),
        txt(fitTxt, 'לאנזימים פרופיל pH אופטימלי חד: Pepsin בקיבה ~1.6 · Trypsin במעי ~8.0 · Alkaline phosphatase ~8.5', 165, 154, 294, 7.0, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 03: Amino Acids, Peptides, and Proteins (5 diagrams) ──
    biochem_ch03_unit1_amino_acids_absorbance(fitTxt) {
      return svgWrap(fitTxt, '20 חומצות האמינו (L-סטריאואיזומרים), 5 הקבוצות ובליעת UV ב-280 nm', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'מבנה Cα ו-5 קבוצות שייר ה-R', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'כולן כיראליות L (פרט ל-Gly; ל-Ile ו-Thr 2 מרכזים)', 244, 54, 138, 6.9, 'label', 600),
        txt(fitTxt, '1 לא-קוטבי אליפטי (Pro אימינו) · 2 ארומטי (Phe,Tyr,Trp)', 244, 68, 138, 6.8, 'label', 600),
        txt(fitTxt, '3 קוטבי לא-טעון (Cys→Cystine) · 4 חיובי · 5 שלילי', 244, 83, 138, 6.8, 'success', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'חוק למברט-ביר ב-280 nm ונגזרות', 86, 40, 138, 7.7, 'warning', 700),
        txt(fitTxt, 'A = log(I₀/I) = ε · c · l', 86, 54, 138, 7.4, 'accent', 700),
        txt(fitTxt, 'בליעה ב-280 nm: Trp חזק פי ~4 מ-Tyr!', 86, 68, 138, 7.1, 'danger', 700),
        txt(fitTxt, '4-Hyp/5-Hyl (צפדינה) · Gla (ויטמין K) · SeCys/Pyl', 86, 83, 138, 6.8, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'שני שיירי Cysteine מתחמצנים לקשר דיסולפידי קוולנטי (—S—S—, Cystine) המייצב חלבונים חוץ-תאיים', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'שלוש החומצות הטעונות חיובית ב-pH 7.0: Lysine, Arginine, Histidine (pKa=6.0, ניטרלי/חיובי ב-pH 7)', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'שתי החומצות הטעונות שלילית ב-pH 7.0: Aspartate (β-COO⁻) ו-Glutamate (γ-COO⁻)', 165, 154, 294, 7.2, 'label2', 500),
      ].join(''));
    },

    biochem_ch03_unit2_zwitterion_titration_pi(fitTxt) {
      return svgWrap(fitTxt, 'הצוויטריון (Zwitterion), עקומת טיטרציה ונקודה איזואלקטרית (pI)', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'טיטרציה של גליצין וחישוב pI', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'pK₁ (—COOH) = 2.34 · pK₂ (—NH₃⁺) = 9.60', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'מדוע pK₁ נמוך מ-4.76? דחייה מ-NH₃⁺ הסמוך!', 244, 68, 138, 7.0, 'warning', 700),
        txt(fitTxt, 'גליצין: pI = ½(pK₁ + pK₂) = ½(2.34+9.60) = 5.97', 244, 83, 138, 7.0, 'success', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'חישוב pI לחומצות עם שייר R מתיינן', 86, 40, 138, 7.6, 'success', 700),
        txt(fitTxt, 'ממוצע שני ה-pKa המקיפים את הצוויטריון (מטען 0):', 86, 54, 138, 6.9, 'label', 600),
        txt(fitTxt, 'Glutamate (pK₁=2.19, pKR=4.25): pI = 3.22', 86, 68, 138, 7.1, 'danger', 700),
        txt(fitTxt, 'Histidine (pKR=6.0, pK₂=9.17): pI = 7.59', 86, 83, 138, 7.1, 'accent', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'ב-pH = pI המטען החשמלי נטו הוא 0 והמולקולה אינה נודדת בשדה חשמלי', 165, 122, 294, 7.5, 'label', 700),
        txt(fitTxt, 'ב-pH נמוך מ-pI המטען נטו חיובי (+1 או +2)  |  ב-pH גבוה מ-pI המטען נטו שלילי (−1 או −2)', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'היסטידין הוא חומצת האמינו היחידה המשמשת כבופר יעיל ב-pH פיזיולוגי בזכות pKR = 6.0', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch03_unit3_peptide_bond_conjugated(fitTxt) {
      return svgWrap(fitTxt, 'הקשר הפפטידי (כיוון N → C), הערכת מספר שיירים וחלבונים מצומדים', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'פפטידים וכיוון הכתיבה N → C', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'דחיסה אנדרה-גונית (t₁/₂ הידרוליזה ~7 שנים)', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'קצה N-טרמינלי משמאל ← C-טרמינלי מימין', 244, 68, 138, 7.1, 'success', 700),
        txt(fitTxt, 'הורמונים: Oxytocin (9) · Insulin · Glucagon', 244, 83, 138, 7.0, 'warning', 600),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'משקל שייר ממוצע (110) וצימוד', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'ממוצע חומצת אמינו 128 פחות מים 18 = 110!', 86, 54, 138, 7.0, 'accent', 700),
        txt(fitTxt, 'מספר שיירים ≈ Mr / 110 (Titin: 27,000 שיירים)', 86, 68, 138, 7.0, 'label', 600),
        txt(fitTxt, 'קבוצות פרוסתטיות: ליפו/גליקו/פוספו/המו/מטלו', 86, 83, 138, 6.9, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'התנהגות אלקטרופורטית של פפטיד נקבעת על ידי קבוצות ה-R המתייננות ושני הקצוות החופשיים בלבד', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'חלבונים מרובי תת-יחידות (Oligomeric): פרוטומרים זהים או שונים (למשל Hemoglobin α₂β₂)', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'הצימוד הקוולנטי או הלא-קוולנטי לקבוצה פרוסתטית מרחיב דרמטית את היכולות הכימיות של החלבון', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch03_unit4_chromatography_electrophoresis(fitTxt) {
      return svgWrap(fitTxt, 'טיהור חלבונים: כרומטוגרפיה, SDS-PAGE, מיקוד איזואלקטרי ופעילות סגולית', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, '3 שיטות הכרומטוגרפיה בעמודה', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, '1 חילוף יונים (קטיון קושר +, אניון קושר −)', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, '2 סינון ג׳ל (Size-exclusion): הגדולים יוצאים ראשונים!', 244, 68, 138, 6.8, 'success', 700),
        txt(fitTxt, '3 כרומטוגרפיית זיקה (Affinity): קישור ספציפי לליגנד', 244, 83, 138, 6.9, 'warning', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'SDS-PAGE ואלקטרופורזה דו-ממדית (2D)', 86, 40, 138, 7.6, 'warning', 700),
        txt(fitTxt, 'SDS (1 ל-2 שיירים): מטען שלילי אחיד ← הפרדה לפי Mr!', 86, 54, 138, 6.8, 'accent', 700),
        txt(fitTxt, 'β-mercaptoethanol פותח קשרי דיסולפיד (—S—S—)', 86, 68, 138, 6.9, 'label', 600),
        txt(fitTxt, '2D: מיקוד איזואלקטרי (pI) × SDS-PAGE (Mr)', 86, 83, 138, 7.0, 'success', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'פעילות סגולית (Specific Activity) = יחידות פעילות אנזימטית (Units) / סך מ״ג חלבון בדגימה', 165, 122, 294, 7.4, 'label', 700),
        txt(fitTxt, 'עם התקדמות שלבי הטיהור: סך החלבון יורד בחדות ואילו הפעילות הסגולית עולה עד לערך מרבי קבוע!', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'ב-SDS-PAGE קיים יחס ליניארי הפוך בין log Mr לבין מרחק הנדידה של החלבון בג׳ל הפוליאקרילאמיד', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch03_unit5_sequencing_ms_evolution(fitTxt) {
      return svgWrap(fitTxt, 'ריצוף אדמן, ביקוע ספציפי (Trypsin/CNBr), MS/MS ועצים אבולוציוניים', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'ריצוף אדמן, ביקוע וסינתזת Merrifield', 244, 40, 138, 7.6, 'accent', 700),
        txt(fitTxt, 'Sanger (FDNB) · Edman (PITC מהקצה ה-N)', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'Trypsin: צד C של Lys, Arg · CNBr: צד C של Met', 244, 68, 138, 6.9, 'warning', 700),
        txt(fitTxt, 'סינתזת Merrifield במצע מוצק: כיוון C → N!', 244, 83, 138, 7.0, 'danger', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'ספקטרומטריית מסות ואבולוציה', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'MALDI-MS & ESI-MS/MS (הפרשי מסה בין שיאים)', 86, 54, 138, 6.9, 'accent', 700),
        txt(fitTxt, 'הומולוגים: Orthologs (מינים) מול Paralogs (הכפלה)', 86, 68, 138, 6.9, 'label', 600),
        txt(fitTxt, 'שיירים שמורים (Invariant) ← חיוניים לתפקוד', 86, 83, 138, 7.0, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'חוקרי רצף משלבים שני אנזימי ביקוע שונים ליצירת מקטעים חופפים (Overlapping peptides) והרכבת הסדר', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'בניגוד לריבוזום המסנתז חלבון מכיוון N ל-C, סינתזה כימית של Merrifield מעגנת את קצה C ובונה C → N', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'מספר ההחלפות השמרניות והלא-שמרניות בחלבון שמור (כמו Cytochrome c) משמש כשעון מולקולרי אבולוציוני', 165, 154, 294, 7.0, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 04: The Three-Dimensional Structure of Proteins (5 diagrams) ──
    biochem_ch04_unit1_peptide_plane_dihedrals(fitTxt) {
      return svgWrap(fitTxt, 'מישור הקשר הפפטידי הקשיח (ω) וזוויות הפיתול φ ו-ψ (Fig. 4-2)', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'תהודה ומישוריות הקשר הפפטידי', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'אופי כפול חלקי: C—N קצר (1.33 Å מול 1.45 Å)', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'דיפול חשמלי: חמצן קרבונילי δ− · מימן אמידי δ+', 244, 68, 138, 7.0, 'warning', 700),
        txt(fitTxt, 'אין סיבוב סביב ω! (99.95% trans · ב-Pro ~6% cis)', 244, 83, 138, 6.9, 'success', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'זוויות הפיתול φ (Phi) ו-ψ (Psi)', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'φ (Phi): סיבוב סביב הקשר N—Cα', 86, 54, 138, 7.3, 'accent', 700),
        txt(fitTxt, 'ψ (Psi): סיבוב סביב הקשר Cα—C', 86, 68, 138, 7.3, 'accent', 700),
        txt(fitTxt, 'מוגבלות בחדות ע״י הפרעה סטרית (Ramachandran)', 86, 83, 138, 6.9, 'danger', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, '4 רמות מבנה: ראשוני (רצף קוולנטי) ← שניוני (סליל α, משטח β) ← שלישוני (3D) ← רביעוני (תת-יחידות)', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'הקונפורמציה הנטיבית (Native) מיוצבת ע״י האפקט ההידרופובי, קשרי מימן פנימיים וגשרי מלח', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'שלד הפוליפפטיד הוא שרשרת של מישורים פפטידיים קשיחים המחוברים בנקודות ציר גמישות סביב פחמני ה-Cα', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch04_unit2_secondary_ramachandran_cd(fitTxt) {
      return svgWrap(fitTxt, 'סליל α (3.6 שיירים, 5.4 Å, i → i+4), משטח β, פניות β וגרף רמצ׳נדרן', [
        box(220, 26, 98, 72, 'tint-accent', 'accent'),
        txt(fitTxt, 'סליל α ימני (Pauling)', 269, 41, 88, 7.9, 'accent', 700),
        txt(fitTxt, '3.6 שיירים · פסיעה 5.4 Å', 269, 55, 88, 7.1, 'label', 600),
        txt(fitTxt, 'קשר מימן: C=O(i) ↔ N-H(i+4)', 269, 69, 88, 6.9, 'success', 700),
        txt(fitTxt, 'דיפול מאקרוסקופי: N(+) → C(−)', 269, 84, 88, 6.9, 'warning', 700),
        box(116, 26, 96, 72, 'tint-success', 'success'),
        txt(fitTxt, 'משטחי β ופניות β', 164, 41, 86, 7.9, 'success', 700),
        txt(fitTxt, 'אנטי-מקביל (6.5 Å, קו ישר)', 164, 55, 86, 7.0, 'label', 600),
        txt(fitTxt, 'מקביל (7.0 Å, קשרים משופעים)', 164, 69, 86, 7.0, 'label2', 600),
        txt(fitTxt, 'פניית β (4 שיירים: 1↔4, Gly/Pro)', 164, 84, 86, 6.8, 'accent', 700),
        box(12, 26, 96, 72, 'tint-warning', 'warning'),
        txt(fitTxt, 'רמצ׳נדרן ו-CD', 60, 41, 86, 7.9, 'warning', 700),
        txt(fitTxt, 'Gly: הטווח הרחב ביותר!', 60, 55, 86, 7.1, 'success', 700),
        txt(fitTxt, 'Pro: הטווח המצומצם ביותר!', 60, 69, 86, 7.1, 'danger', 700),
        txt(fitTxt, 'ספקטרוסקופיית CD (190–250 nm)', 60, 84, 86, 6.8, 'label', 600),
        box(12, 108, 306, 58, 'surface', 'sep'),
        txt(fitTxt, 'שוברי סליל α: Proline (טבעת קשיחה וחסר מימן אמידי) ו-Glycine (גמישות יתר קונפורמציונית)', 165, 124, 294, 7.4, 'danger', 700),
        txt(fitTxt, 'בפניית β מסוג Type II מופיע Gly בעמדה 3, ובפניות β כ-6% מקשרי ה-Pro הם בתצורת cis החדה', 165, 140, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'Circular Dichroism (CD) מודד הבדלי בליעה של אור מקוטב מעגלית שמאלי וימני לזיהוי תכולת α ו-β', 165, 155, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch04_unit3_fibrous_globular_idp(fitTxt) {
      return svgWrap(fitTxt, 'חלבונים סיביים (קרטין, קולגן, פיברואין) מול גלובולריים ו-IDPs', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'שלושת החלבונים הסיביים', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, 'α-Keratin: סלילי α ימניים ← Coiled coil שמאלי (Cys)', 244, 54, 138, 6.8, 'label', 600),
        txt(fitTxt, 'Collagen (Gly–X–Pro/4-Hyp): 3 שרשראות שמאליות ← ימני!', 244, 68, 138, 6.7, 'success', 700),
        txt(fitTxt, 'Silk fibroin: משטחי β אנטי-מקבילים עשירים ב-Ala/Gly', 244, 83, 138, 6.8, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'חלבונים גלובולריים, מוטיבים ו-IDPs', 86, 40, 138, 7.6, 'success', 700),
        txt(fitTxt, 'ליבה הידרופובית צפופה · מוטיבים (βαβ, β barrel)', 86, 54, 138, 6.9, 'label', 600),
        txt(fitTxt, 'מתחמים (Domains) · סיווג CATH / SCOP (α, β, α/β, α+β)', 86, 68, 138, 6.8, 'accent', 700),
        txt(fitTxt, 'IDPs (חסרי מבנה קבוע): קושרים שותפים מרובים!', 86, 83, 138, 7.0, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'בקולגן Gly הכרחי בכל עמדה שלישית כי הוא היחיד שנכנס במרכז הצפוף של הסליל המשולש', 165, 122, 294, 7.4, 'label', 700),
        txt(fitTxt, 'ויטמין C (Ascorbate) נדרש ל-Prolyl 4-hydroxylase; חסרונו גורם לצפדינה (Scurvy) ושבירות כלי דם', 165, 138, 294, 7.3, 'danger', 700),
        txt(fitTxt, 'קישורי צלב קוולנטיים בין סיבי טרופוקולגן נוצרים משיירי Lys ו-His מותמרים (Allysine) ללא דיסולפיד', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch04_unit4_folding_chaperones_amyloid(fitTxt) {
      return svgWrap(fitTxt, 'ניסוי אנפינסן (RNase A), משפך הקיפול, שפרונים (Hsp70/GroEL) ועמילואידים', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'ניסוי אנפינסן ומשפך הקיפול', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'RNase A (4 קשרי S—S): 8 M Urea + β-mercaptoethanol', 244, 54, 138, 6.8, 'label', 600),
        txt(fitTxt, 'הסרתם משיבה 100% פעילות ← הרצף קובע את המבנה!', 244, 68, 138, 6.8, 'success', 700),
        txt(fitTxt, 'פרדוקס לוינתל (10⁷⁷ שנים) נפתר במשפך אנרגיה חופשית', 244, 83, 138, 6.8, 'warning', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'שפרונים (Hsp70, GroEL/GroES) ופריונים', 86, 40, 138, 7.5, 'warning', 700),
        txt(fitTxt, 'PDI (דיסולפידים) · PPI (איזומריזציית cis-trans ב-Pro)', 86, 54, 138, 6.8, 'label', 600),
        txt(fitTxt, 'Hsp70 (Mr 70,000) · Chaperonin GroEL/GroES (תא ATP)', 86, 68, 138, 6.8, 'accent', 700),
        txt(fitTxt, 'עמילואידים (משטחי β): אלצהיימר (Aβ), פרקינסון, PrPSc', 86, 83, 138, 6.8, 'danger', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'דנטורציה (חום, קיצוניות pH, אוריאה, גואנידיניום, SDS) פורסת את המבנה השלישוני ללא שבירת קשר פפטידי!', 165, 122, 294, 7.2, 'label', 700),
        txt(fitTxt, 'סיסטיק פיברוזיס (CF): מחיקת Phe508 ב-CFTR גורמת לקיפול שגוי ולפירוק החלבון בפרוטאוזום', 165, 138, 294, 7.3, 'danger', 700),
        txt(fitTxt, 'במחלות פריונים (Kuru, CJD, BSE) הצורה העשירה במשטחי β (PrPSc) ממירה קטליטית את החלבון התקין (PrPC)', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch04_unit5_structural_biology_methods(fitTxt) {
      return svgWrap(fitTxt, 'פענוח מבנה תלת-ממדי: קריסטלוגרפיית קרני X, NMR ו-Cryo-EM (Box 4-5)', [
        box(220, 26, 98, 72, 'tint-accent', 'accent'),
        txt(fitTxt, 'קריסטלוגרפיית X-ray', 269, 41, 88, 7.8, 'accent', 700),
        txt(fitTxt, 'דרוש גביש חלבון טהור', 269, 55, 88, 7.1, 'label', 600),
        txt(fitTxt, 'התמרת פורייה ← מפת צפיפות', 269, 69, 88, 7.0, 'success', 700),
        txt(fitTxt, 'רזולוציה אטומית (~1–2 Å)', 269, 84, 88, 7.1, 'warning', 700),
        box(116, 26, 96, 72, 'tint-success', 'success'),
        txt(fitTxt, 'תהודה מגנטית (2D NMR)', 164, 41, 86, 7.8, 'success', 700),
        txt(fitTxt, 'חלבון בתמיסה (בלי גיבוש!)', 164, 55, 86, 7.1, 'label', 600),
        txt(fitTxt, 'גרעיני ¹H, ¹³C, ¹⁵N · אפקט NOE', 164, 69, 86, 6.9, 'accent', 700),
        txt(fitTxt, 'דינמיקה ותנועה קונפורמציונית', 164, 84, 86, 6.9, 'label2', 600),
        box(12, 26, 96, 72, 'tint-warning', 'warning'),
        txt(fitTxt, 'מיקרוסקופיית Cryo-EM', 60, 41, 86, 7.8, 'warning', 700),
        txt(fitTxt, 'הקפאה זגוגית (בלי גביש!)', 60, 55, 86, 7.1, 'label', 600),
        txt(fitTxt, 'אידיאלי לקומפלקסי ענק', 60, 69, 86, 7.1, 'success', 700),
        txt(fitTxt, 'ולחלבוני ממברנה לא-מסיסים', 60, 84, 86, 7.0, 'accent', 700),
        box(12, 108, 306, 58, 'surface', 'sep'),
        txt(fitTxt, 'כל המבנים המפוענחים מופקדים במאגר החופשי העולמי Protein Data Bank (PDB — קוד בן 4 תווים)', 165, 124, 294, 7.4, 'label', 700),
        txt(fitTxt, 'ב-NMR אפקט Nuclear Overhauser Effect (NOE) מודד מרחקים בין אטומי מימן קרובים במרחב (מתחת ל-5 Å)', 165, 140, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'ב-Cryo-EM מיצוע ממוחשב של מאות אלפי תמונות דו-ממדיות בזוויות אקראיות משחזר מבנה 3D ברזולוציה גבוהה', 165, 155, 294, 7.0, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 05: Protein Function (5 diagrams) ──
    biochem_ch05_unit1_heme_myoglobin_kd(fitTxt) {
      return svgWrap(fitTxt, 'קבוצת ההם (Fe²⁺, His F8 ו-His E7), מיוגלובין וכימות קישור (Kd, P₅₀)', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'קבוצת ההם ומיוגלובין (Mr 16,700)', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'Protoporphyrin IX + Fe²⁺ (6 קואורדינציות)', 244, 54, 138, 7.1, 'label', 600),
        txt(fitTxt, 'קשר 5: Proximal His (His93 / His F8) · קשר 6: O₂', 244, 68, 138, 6.9, 'success', 700),
        txt(fitTxt, 'Distal His (His64/E7): מוריד CO/O₂ מ-20,000 ל-40!', 244, 83, 138, 6.8, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'עקומת הקישור ההיפרבולית ו-Kd', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'Y = [L] / ([L] + Kd)  |  Y = pO₂ / (pO₂ + P₅₀)', 86, 54, 138, 7.0, 'accent', 700),
        txt(fitTxt, 'ב-Y = 0.5: [L] = Kd  ·  ב-Y = 0.9: [L] = 9 Kd!', 86, 68, 138, 7.1, 'label', 700),
        txt(fitTxt, 'מיוגלובין: P₅₀ = 0.26 kPa · Avidin-Biotin Kd = 10⁻¹⁵ M', 86, 83, 138, 6.8, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'קבורת ההם בחלבון מונעת חמצון בלתי-הפיך של Fe²⁺ (Ferrous) ל-Fe³⁺ (Ferric, שאינו קושר O₂!)', 165, 122, 294, 7.4, 'danger', 700),
        txt(fitTxt, 'קשר מימן מ-His E7 מייצב אלקטרוסטטית את הקומפלקס הקוטבי Fe–O₂ פי ~500, ותנודות "נשימה" פותחות מעבר', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'ארבעת הגלובינים ביונקים: מיוגלובין (שריר), המוגלובין (דם), נוירוגלובין (מוח) וציטוגלובין (כלי דם)', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch05_unit2_hemoglobin_tr_cooperativity(fitTxt) {
      return svgWrap(fitTxt, 'המוגלובין (α₂β₂), מעבר T → R של פרוץ, קואופרטיביות (nH ≈ 3) ו-MWC', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'המוגלובין (α₂β₂) ומעבר הקונפורמציה T → R', 244, 40, 138, 7.5, 'accent', 700),
        txt(fitTxt, 'דם עורקי (13.3 kPa): 96% רווי · ורידי (4 kPa): 64%', 244, 54, 138, 6.9, 'label', 600),
        txt(fitTxt, 'קישור O₂ מיישר את ההם המקומר ← מושך His F8 וסליל F', 244, 68, 138, 6.8, 'success', 700),
        txt(fitTxt, 'שובר גשרי מלח של His HC3 (His146) בממשק α₁β₂!', 244, 83, 138, 6.9, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'משוואת היל (nH) ומודלי האלוסטריה', 86, 40, 138, 7.6, 'success', 700),
        txt(fitTxt, 'log[Y/(1−Y)] = n log pO₂ − n log P₅₀', 86, 54, 138, 7.2, 'accent', 700),
        txt(fitTxt, 'מיוגלובין: nH = 1.0 · המוגלובין: nH ≈ 3.0 (n = 4)', 86, 68, 138, 7.0, 'label', 700),
        txt(fitTxt, 'MWC (All-or-none, 1965) מול Sequential (קושלנד 1966)', 86, 83, 138, 6.8, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'העקומה הסיגמואידית פותרת את הדילמה הפיזיולוגית: זיקה גבוהה בריאות (מצב R) וזיקה נמוכה ברקמות (מצב T)', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'בממשק α₁β₁ (מעל 30 שיירים) הדימר נשאר יציב, ואילו הממשק α₁β₂ (19 שיירים) מחליק ומסתובב במעבר T → R', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'חמצן פועל בהמוגלובין הן כליגנד והן כמודולטור אלוסטרי הומוטרופי מאקטב', 165, 154, 294, 7.2, 'label2', 500),
      ].join(''));
    },

    biochem_ch05_unit3_bohr_bpg_hbs(fitTxt) {
      return svgWrap(fitTxt, 'הרעלת CO, אפקט בוהר (H⁺/CO₂), בקרת 2,3-BPG, HbF ואנמיה חרמשית', [
        box(220, 26, 98, 72, 'tint-accent', 'accent'),
        txt(fitTxt, 'אפקט בוהר (H⁺ ו-CO₂)', 269, 41, 88, 7.8, 'accent', 700),
        txt(fitTxt, 'רקמות (pH 7.2) מול ריאות (7.6)', 269, 55, 88, 6.9, 'label', 600),
        txt(fitTxt, 'פרוטונציית His146 (גשר Asp94)', 269, 69, 88, 6.8, 'warning', 700),
        txt(fitTxt, 'קרבמט בקצה N ← מייצבים מצב T!', 269, 84, 88, 6.8, 'success', 700),
        box(116, 26, 96, 72, 'tint-success', 'success'),
        txt(fitTxt, '2,3-BPG והמוגלובין עוברי', 164, 41, 86, 7.6, 'success', 700),
        txt(fitTxt, '1 BPG בכיס החיובי בין β ב-T', 164, 55, 86, 6.9, 'label', 600),
        txt(fitTxt, 'גובה הים 5 mM → גובה 8 mM', 164, 69, 86, 6.9, 'accent', 700),
        txt(fitTxt, 'HbF (α₂γ₂): זיקה נמוכה ל-BPG!', 164, 84, 86, 6.8, 'warning', 700),
        box(12, 26, 96, 72, 'tint-warning', 'warning'),
        txt(fitTxt, 'הרעלת CO ו-HbS חרמשי', 60, 41, 86, 7.7, 'warning', 700),
        txt(fitTxt, 'CO (פי 250): נועל במצב R!', 60, 55, 86, 7.0, 'danger', 700),
        txt(fitTxt, 'HbS: החלפת Glu6 → Val6 ב-β', 60, 69, 86, 6.9, 'label', 700),
        txt(fitTxt, 'טלאי הידרופובי מציף סיבי deoxyHbS', 60, 84, 86, 6.6, 'label2', 600),
        box(12, 108, 306, 58, 'surface', 'sep'),
        txt(fitTxt, 'מדוע 50% COHb קטלני ואנמיה של 50% נסבלת? כי CO נועל את שאר תת-היחידות בטטרמר במצב R ומונע פריקת O₂!', 165, 124, 294, 7.2, 'danger', 700),
        txt(fitTxt, 'Carbonic anhydrase מזרז CO₂ + H₂O ⇌ H⁺ + HCO₃⁻; המוגלובין נושא ~40% מה-H⁺ ו-15%–20% מה-CO₂', 165, 140, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'נשאים הטרוזיגוטים של אנמיה חרמשית (Sickle cell trait) עמידים למלריה; רק deoxyHbS מתפלמר לסיבים!', 165, 155, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch05_unit4_immunoglobulins_western_blot(fitTxt) {
      return svgWrap(fitTxt, 'אימונוגלובולינים (IgG Mr 150,000, Fab/Fc, IgA–IgM), ELISA ו-Western Blot', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'מבנה IgG וחיתוך בפפאין', 244, 40, 138, 7.8, 'accent', 700),
        txt(fitTxt, '2 שרשראות כבדות (H) + 2 קלות (L), Mr 150,000', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'חיתוך ב-Papain: 2 מקטעי Fab (VH+VL) + מקטע Fc', 244, 68, 138, 6.9, 'success', 700),
        txt(fitTxt, 'קישור אפיטופ ב-Induced fit (Kd ≈ 10⁻¹⁰ M)', 244, 83, 138, 7.0, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, '5 מחלקות נוגדנים ושיטות אימונולוגיות', 86, 40, 138, 7.6, 'success', 700),
        txt(fitTxt, 'IgM (פנטמר ראשוני, שרשרת J) · IgG (שניוני, מקרופאגים)', 86, 54, 138, 6.7, 'label', 600),
        txt(fitTxt, 'IgA (רוק/חלב) · IgE (אלרגיה, היסטמין מתאי פיטום) · IgD', 86, 68, 138, 6.7, 'accent', 700),
        txt(fitTxt, 'מונוקלונלי (אפיטופ בודד) · ELISA · Western blot', 86, 83, 138, 6.9, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'הפטנים (Haptens, מולקולות קטנות Mr מתחת ל-5,000) מעוררים יצירת נוגדנים רק כשהם מצומדים קוולנטית לחלבון נשא', 165, 122, 294, 7.2, 'label', 700),
        txt(fitTxt, 'ב-Western Blot: הפרדה ב-SDS-PAGE ← העברה לניטרוצלולוז ← חסימה ← נוגדן ראשוני ← נוגדן שניוני מצומד לאנזים', 165, 138, 294, 7.1, 'accent', 600),
        txt(fitTxt, 'קולטני Fc על מקרופאגים מזהים את בסיס ה-Fc של IgG העוטף פתוגנים ומזרזים פגוציטוזה', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch05_unit5_actomyosin_sarcomere_cycle(fitTxt) {
      return svgWrap(fitTxt, 'מיוזין ואקטין, ארגון הסרקומר (I/A/Z/M), מחזור ה-ATPase ובקרת Ca²⁺', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'מיוזין, אקטין ומבנה הסרקומר', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'מיוזין (Mr 520,000, 2H+4L): סיב עבה דו-קוטבי (פס A, קו M)', 244, 54, 138, 6.7, 'label', 600),
        txt(fitTxt, 'G-actin (42,000) → F-actin: סיב דק (פס I, מעוגן לדיסק Z)', 244, 68, 138, 6.7, 'success', 700),
        txt(fitTxt, 'בכיווץ: פסי I מתקצרים ודיסקי Z מתקרבים (אורך פס A קבוע!)', 244, 83, 138, 6.7, 'warning', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'מחזור 4 השלבים ובקרת Troponin/Ca²⁺', 86, 40, 138, 7.5, 'warning', 700),
        txt(fitTxt, '1 קישור ATP ← ניתוק מאקטין! (בלי ATP = Rigor mortis)', 86, 54, 138, 6.8, 'danger', 700),
        txt(fitTxt, '2 הידרוליזה ל-ADP+Pi ← דריכת הראש  |  3 שחרור Pi ← קישור חזק', 86, 68, 138, 6.6, 'accent', 700),
        txt(fitTxt, '4 Power stroke (3–4 pN, 5–10 nm) ושחרור ADP', 86, 83, 138, 6.9, 'success', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'בקרת הכיווץ: Tropomyosin ו-Troponin (כל 38.5 nm) חוסמים במנוחה את אתרי קישור המיוזין על F-actin', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'שלוש תת-יחידות הטרופונין: TnC קושר Ca²⁺ (מהרשתית הסרקופלזמית), TnI מעכב קישור, ו-TnT קושר טרופומיוזין', 165, 138, 294, 7.1, 'accent', 600),
        txt(fitTxt, 'באזור החפיפה בסרקומר כל סיב עבה של מיוזין מוקף במערך משושה של 6 סיבים דקים של אקטין', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 06: Enzymes (5 diagrams) ──
    biochem_ch06_unit1_cofactors_ec_classes(fitTxt) {
      return svgWrap(fitTxt, 'הולואנזים, קופקטורים מתכתיים, קו-אנזימים ויטמיניים ו-7 מחלקות E.C.', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'עוצמה קטליטית (10¹⁷) וקופקטורים', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'OMP decarboxylase: האצה 10¹⁷ (t₁/₂ = 78 מיליון שנה!)', 244, 54, 138, 6.8, 'warning', 700),
        txt(fitTxt, 'Apoenzyme + Cofactor/Prosthetic group = Holoenzyme', 244, 68, 138, 6.8, 'success', 700),
        txt(fitTxt, 'מתכות: Zn²⁺ (קרבוניק אנהידראז), Ni²⁺ (אוראז), Mg²⁺, Fe', 244, 83, 138, 6.8, 'label', 600),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'קו-אנזימים ו-7 מחלקות האנזימים (E.C.)', 86, 40, 138, 7.5, 'success', 700),
        txt(fitTxt, 'TPP(B1) · FAD(B2) · NAD(B3,:H⁻) · CoA(B5) · PLP(B6)', 86, 54, 138, 6.8, 'accent', 700),
        txt(fitTxt, '1 Oxidoreductases · 2 Transferases (Hexokinase 2.7.1.1)', 86, 68, 138, 6.7, 'label', 600),
        txt(fitTxt, '3 Hydrolases · 4 Lyases · 5 Isomerases · 6 Ligases · 7 Translocases', 86, 83, 138, 6.5, 'label2', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'ציוני דרך: בוכנר (1897, תסיסה חסרת-תאים) · קיהנה (המונח אנזים) · סמנר (1926, גיבוש אוראז כחלבון)', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'Biocytin (B7, מעביר CO₂) · Tetrahydrofolate (B9, קבוצות חד-פחמניות) · Coenzyme B12 (מעביר אלקיל/H)', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'למעט ריבוזימים (RNA קטליטי), כל האנזימים הם חלבונים השומרים על שלמות הקונפורמציה הנטיבית שלהם', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch06_unit2_transition_state_binding_energy(fitTxt) {
      return svgWrap(fitTxt, 'מצב המעבר (ΔG‡), אנרגיית קישור (ΔGB: 5.7 kJ/mol = פי 10) ו-Stickase', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'שיווי משקל (ΔG\x27°) מול קצב (ΔG‡)', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'ΔG\x27° = −RT ln K\x27eq (אנזים אינו משנה שיווי משקל!)', 244, 54, 138, 6.9, 'danger', 700),
        txt(fitTxt, 'משוואת איירינג: k = (kT/h) e^(−ΔG‡ / RT)', 244, 68, 138, 7.1, 'label', 600),
        txt(fitTxt, 'הורדת ΔG‡ ב-5.7 kJ/mol ← האצת קצב פי 10!', 244, 83, 138, 7.1, 'success', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'השלמה למצב המעבר ואנרגיית קישור ΔGB', 86, 40, 138, 7.5, 'warning', 700),
        txt(fitTxt, 'Stickase (משלים לסובסטרט): מייצב ES ומגדיל ΔG‡!', 86, 54, 138, 6.8, 'danger', 700),
        txt(fitTxt, 'אנזים אמיתי משלים למצב המעבר (ΔGB = 60–100 kJ/mol)', 86, 68, 138, 6.8, 'accent', 700),
        txt(fitTxt, 'TIM: מעל 80% מההאצה מפוספט C-3 · אנטרופיה עד 10⁸ M', 86, 83, 138, 6.8, 'success', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, '4 מחסומים שעליהם מתגברת אנרגיית הקישור: הפחתת אנטרופיה (10⁵–10⁸ M), דה-סולבטציה, עיוות והתאמה מושרית', 165, 122, 294, 7.2, 'label', 700),
        txt(fitTxt, '3 מנגנוני קטליזה כימית: חומצה-בסיס כללית (Glu,Asp,Lys,Arg,Cys,His,Ser,Tyr), קוולנטית ויוני מתכת (~⅓)', 165, 138, 294, 7.1, 'accent', 600),
        txt(fitTxt, 'תוצרי ביניים (ES, EP) שוכנים בעמקים בדיאגרמת הקואורדינטה, ואילו מצבי המעבר (‡) בפסגות המחסומים', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch06_unit3_mm_kinetics_inhibition(fitTxt) {
      return svgWrap(fitTxt, 'קינטיקת מיכאליס-מנטן, ליינוויבר-ברק, kcat/Km ושלושת סוגי העיכוב', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'מיכאליס-מנטן, kcat ושלמות קטליטית', 244, 40, 138, 7.6, 'accent', 700),
        txt(fitTxt, 'V₀ = Vmax[S] / (Km + [S])  |  Km = (k₋₁ + k₂)/k₁', 244, 54, 138, 6.9, 'label', 600),
        txt(fitTxt, 'Lineweaver-Burk: 1/V₀ = (Km/Vmax)(1/[S]) + 1/Vmax', 244, 68, 138, 6.8, 'success', 700),
        txt(fitTxt, 'kcat = Vmax/[Et] · גבול דיפוזיה kcat/Km = 10⁸–10⁹ M⁻¹s⁻¹', 244, 83, 138, 6.7, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'עיכוב הפיך (Table 6-9) ומעכב התאבדות DFMO', 86, 40, 138, 7.4, 'success', 700),
        txt(fitTxt, 'תחרותי (E בלבד): Vmax קבוע, Km → αKm (אתנול/מתנול)', 86, 54, 138, 6.8, 'accent', 700),
        txt(fitTxt, 'אל-תחרותי (ES בלבד): Vmax/α\x27 ו-Km/α\x27 (קווים מקבילים!)', 86, 68, 138, 6.7, 'danger', 700),
        txt(fitTxt, 'מעורב: Vmax/α\x27 ו-αKm/α\x27 · DFMO על ornithine decarboxylase', 86, 83, 138, 6.6, 'label', 600),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'תגובות דו-סובסטרטיות (Cleland): תצמיד משולש נותן קווים נחתכים, ואילו מנגנון Ping-Pong נותן קווים מקבילים!', 165, 122, 294, 7.2, 'label', 700),
        txt(fitTxt, 'בטרום-מצב עמיד (Stopped-flow): הופעת Burst phase (כמו ב-RNase P) מוכיחה ששחרור התוצר הוא המגביל-קצב', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'DIFP מזרחן בלתי-הפיכה את Ser195; אנלוגים של מצב המעבר נקשרים חזק פי 10²–10⁸ מהסובסטרט במצב היסוד', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch06_unit4_chymotrypsin_mechanisms(fitTxt) {
      return svgWrap(fitTxt, 'מנגנוני כימוטריפסין (Ser195–His57–Asp102), HIV Protease, אנולאז ופניצילין', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'כימוטריפסין (Mr 25,191, אופטימום pH 8.0)', 244, 40, 138, 7.5, 'accent', 700),
        txt(fitTxt, 'שלשה קטליטית: Ser195–His57–Asp102 (pKa His57 מעל 12!)', 244, 54, 138, 6.7, 'label', 600),
        txt(fitTxt, 'חור האוקסיאניון: קשרי מימן מ-NH של Gly193 ו-Ser195', 244, 68, 138, 6.8, 'success', 700),
        txt(fitTxt, 'מעל pH 8.5: שבירת גשר המלח Ile16–Asp194 סוגרת הכיס!', 244, 83, 138, 6.7, 'danger', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'HIV Protease, הקסוקינאז, אנולאז ופניצילין', 86, 40, 138, 7.5, 'warning', 700),
        txt(fitTxt, 'HIV Aspartyl Protease: 2 שיירי Asp מפעילים מים (בלי אציל-אנזים)', 86, 54, 138, 6.6, 'accent', 700),
        txt(fitTxt, 'הקסוקינאז: Xylose מטעה לסגירת אונות והידרוליזת ATP!', 86, 68, 138, 6.8, 'label', 600),
        txt(fitTxt, 'אנולאז: 2 Mg²⁺ + Lys345 + Glu211 · אוגמנטין: Clavulanic acid', 86, 83, 138, 6.6, 'success', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'ניסוי Hartley & Kilby (1954): Burst phase של p-nitrophenol מוכיח אצילציה מהירה ודה-אצילציה איטית', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'פניצילין מחקה את D-Ala–D-Ala ומבצע אצילציה בלתי-הפיכה של שייר Ser ב-Glycopeptide transpeptidase', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'חומצה קלוולנית (Clavulanic acid באוגמנטין) היא מעכב התאבדות המשבית קוולנטית את האנזים β-lactamase', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch06_unit5_allostery_coagulation(fitTxt) {
      return svgWrap(fitTxt, 'אלוסטריה ב-ATCase, זרחון היררכי (GSK3) ומפל קרישת הדם המלא', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'ATCase (6C + 6R) וזרחון הפיך/היררכי', 244, 40, 138, 7.6, 'accent', 700),
        txt(fitTxt, 'עקומה סיגמואידית (K₀.₅): ATP מאקטב · CTP מעכב משוב!', 244, 54, 138, 6.8, 'label', 600),
        txt(fitTxt, 'גליקוגן פוספורילאז: זרחון Ser14 מפעיל (b → a; PP1 מסיר)', 244, 68, 138, 6.7, 'success', 700),
        txt(fitTxt, 'גליקוגן סינתאז: זרחון משבית! Casein kinase II מקדים ל-GSK3', 244, 83, 138, 6.6, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'מפל קרישת הדם, וורפרין והפרין', 86, 40, 138, 7.7, 'success', 700),
        txt(fitTxt, 'חיצוני (TF–VIIa) + פנימי (XIIa→XIa→IXa+VIIIa) → Xa + Va', 86, 54, 138, 6.6, 'accent', 700),
        txt(fitTxt, 'תרומבין חותך A/B מפיברינוגן (Aα₂Bβ₂γ₂) · XIIIa מצلب Lys–Gln', 86, 68, 138, 6.6, 'label', 600),
        txt(fitTxt, 'בלימה: Thrombomodulin + Protein C/S (Va,VIIIa) ו-ATIII', 86, 83, 138, 6.7, 'danger', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'וורפרין מעכב קרבוקסילציה תלוית-ויטמין K של Glu ל-Gla (קישור Ca²⁺ ב-VII, IX, X, Prothrombin, Protein C/S)', 165, 122, 294, 7.1, 'label', 700),
        txt(fitTxt, 'הפרין מפעיל את Antithrombin III (ATIII) · אספירין מעכב COX · חסר ב-α₁-antiproteinase גורם לאמפיזמה', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'המופיליה A (80% מהמקרים) נגרמת מחסר בפקטור VIII, והמופיליה B (בתאחיזה ל-X, המלכה ויקטוריה) מחסר בפקטור IX', 165, 154, 294, 7.0, 'label2', 500),
      ].join(''));
    },

    // ── Ch. 07: Carbohydrates and Glycobiology (5 diagrams) ──
    biochem_ch07_unit1_monosaccharides_disaccharides(fitTxt) {
      return svgWrap(fitTxt, 'אלדוזות וקטוזות, אפימרים (C-2/C-4), מוטרוטציה, HbA1c ודו-סוכרים', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'אפימרים, סגירת טבעת ומוטרוטציה', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'Dihydroxyacetone: ללא פחמן כיראלי! · אלדוהקסוזות: 2⁴ = 16', 244, 54, 138, 6.7, 'label', 600),
        txt(fitTxt, 'אפימרים ל-D-glucose: D-mannose ב-C-2 · D-galactose ב-C-4', 244, 68, 138, 6.7, 'success', 700),
        txt(fitTxt, 'מוטרוטציה בשיווי משקל: ~⅓ α-D-glucose ו-~⅔ β-D-glucose', 244, 83, 138, 6.8, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'HbA1c ודו-סוכרים מחזרים מול לא-מחזרים', 86, 40, 138, 7.5, 'success', 700),
        txt(fitTxt, 'חומצה אלדונית (C-1 Gluconic) · אורונית (C-6 Glucuronic)', 86, 54, 138, 6.7, 'label', 600),
        txt(fitTxt, 'HbA1c (גליקציה לא-אנזימטית): ~5% תקין ← עד 13% בסוכרת!', 86, 68, 138, 6.7, 'danger', 700),
        txt(fitTxt, 'מחזרים: Maltose, Lactose · לא-מחזרים: Sucrose, Trehalose', 86, 83, 138, 6.7, 'accent', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'במלטוז Glc(α1→4)Glc ובלקטוז Gal(β1→4)Glc נותר פחמן אנומרי C-1 חופשי המחזר יוני Cu²⁺ ל-Cu⁺', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'בסוכרוז Glc(α1↔2β)Fru ובטרהלוז Glc(α1↔1α)Glc שני הפחמנים האנומריים נעולים יחד בקשר הגליקוזידי!', 165, 138, 294, 7.3, 'accent', 600),
        txt(fitTxt, 'Neu5Ac (N-acetylneuraminic acid) היא חומצה סיאלית בת 9 פחמנים המסמנת קצוות גליקופרוטאינים וגנגליוזידים', 165, 154, 294, 7.0, 'label2', 500),
      ].join(''));
    },

    biochem_ch07_unit2_polysaccharides_gags(fitTxt) {
      return svgWrap(fitTxt, 'רב-סוכרים: גליקוגן (n+1 קצוות, 0.01 µM), עמילוז (60°) מול תאית (180°) ו-GAGs', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'עמילן וגליקוגן (אגירת אנרגיה בלי תבנית)', 244, 40, 138, 7.5, 'accent', 700),
        txt(fitTxt, 'עמילופקטין: הסתעפות (α1→6) כל 24–30 שיירים', 244, 54, 138, 7.0, 'label', 600),
        txt(fitTxt, 'גליקוגן: הסתעפות כל 8–12 שיירים ← n+1 קצוות לא-מחזרים!', 244, 68, 138, 6.8, 'success', 700),
        txt(fitTxt, '0.01 µM גליקוגן אוגר 0.4 M גלוקוז (מונע התפוצצות אוסמוטית!)', 244, 83, 138, 6.7, 'warning', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'תאית (180°), כיטין, פפטידוגליקן ו-GAGs', 86, 40, 138, 7.5, 'warning', 700),
        txt(fitTxt, 'עמילוז (α1→4): סיבוב 60° (סליל בן 6 שיירים לסיבוב)', 86, 54, 138, 6.9, 'accent', 700),
        txt(fitTxt, 'תאית (β1→4)Glc וכיטין (β1→4)GlcNAc: סיבוב 180° (ישר!)', 86, 68, 138, 6.7, 'label', 600),
        txt(fitTxt, 'Hyaluronan (לא מסולפט!) · Keratan sulfate (גלקטוז!) · Heparin', 86, 83, 138, 6.6, 'success', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'האנזים Lysozyme הורג חיידקים על ידי הידרוליזת הקשר הגליקוזידי (β1→4) בין GlcNAc ל-Mur2Ac בפפטידוגליקן', 165, 122, 294, 7.2, 'label', 700),
        txt(fitTxt, 'Hyaluronan (עד 50,000 דו-סוכרים) הוא ה-GAG היחיד שאינו מסולפט ואינו קשור קוולנטית לחלבון ליבה', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'Keratan sulfate הוא ה-GAG היחיד שחסר חומצה אורונית (מכיל Gal), ולהפרין צפיפות המטען השלילי הגבוהה בטבע', 165, 154, 294, 7.0, 'label2', 500),
      ].join(''));
    },

    biochem_ch07_unit3_glycoconjugates_ecm(fitTxt) {
      return svgWrap(fitTxt, 'גליקוקוניוגטים: פרוטאוגליקנים (Syndecans/Glypicans), גליקופרוטאינים ו-LPS', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'פרוטאוגליקנים ומתחמי NS בהפרין', 244, 40, 138, 7.7, 'accent', 700),
        txt(fitTxt, 'גשר טטרסכרידי ל-Ser: GlcA–Gal–Gal–Xyl (–Ser–Gly–X–Gly–)', 244, 54, 138, 6.6, 'label', 600),
        txt(fitTxt, 'Syndecans (טרנס-ממברנלי) מול Glypicans (עוגן ליפידי GPI)', 244, 68, 138, 6.7, 'success', 700),
        txt(fitTxt, 'מתחם NS מגביר פי 2,000 קישור Antithrombin לתרומבין ו-Xa!', 244, 83, 138, 6.7, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'גליקופרוטאינים (O/N-linked) ו-LPS חיידקי', 86, 40, 138, 7.5, 'success', 700),
        txt(fitTxt, 'O-linked: ל-OH של Ser או Thr (GalNAc, נפוץ במוצינים)', 86, 54, 138, 6.8, 'label', 600),
        txt(fitTxt, 'N-linked: לאמיד של Asn (GlcNAc) ברצף –Asn–X–Ser/Thr–', 86, 68, 138, 6.8, 'accent', 700),
        txt(fitTxt, 'LPS בגראם-שליליים: Lipid A (6 חומצות שומן) = Endotoxin!', 86, 83, 138, 6.7, 'danger', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'בסחוס ~100 מונומרי Aggrecan נקשרים למולקולת Hyaluronan אחת ליצירת אגרגט ענק (Mr מעל 2 × 10⁸)', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'במשתית החוץ-תאית (ECM) החלבון Fibronectin מקשר בין הפרוטאוגליקנים לאינטגרינים דרך הרצף השמור RGD (Arg–Gly–Asp)', 165, 138, 294, 7.1, 'accent', 600),
        txt(fitTxt, 'פגמים גנטיים בפירוק ליזוזומלי של GAGs גורמים למוקופוליסכרידוזות (כגון תסמונת Hurler ותסמונת Scheie)', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch07_unit4_sugar_code_lectins(fitTxt) {
      return svgWrap(fitTxt, 'קוד הסוכר ולקטינים: Asialoglycoprotein, סלקטינים, M6P ונגיף השפעת', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'קולטני כבד, סלקטינים ומיקוד ליזוזומלי', 244, 40, 138, 7.6, 'accent', 700),
        txt(fitTxt, 'הסרת Neu5Ac מ-Ceruloplasmin חושפת Gal לקולטן הכבד', 244, 54, 138, 6.8, 'label', 600),
        txt(fitTxt, 'P/E-Selectin באנדותל קושרים Sialyl Lewis x לגלגול לויקוציט', 244, 68, 138, 6.7, 'success', 700),
        txt(fitTxt, 'Mannose 6-phosphate (M6P, יון Mn²⁺): מיקוד אנזימים לליזוזום', 244, 83, 138, 6.7, 'warning', 700),
        box(12, 26, 148, 70, 'tint-warning', 'warning'),
        txt(fitTxt, 'נגיף השפעת והתרופות Tamiflu ו-Relenza', 86, 40, 138, 7.5, 'warning', 700),
        txt(fitTxt, 'Hemagglutinin (HA): לקטין נגיפי הקושר Neu5Ac לחדירה לתא', 86, 54, 138, 6.7, 'label', 600),
        txt(fitTxt, 'Neuraminidase (Sialidase): חותך Neu5Ac לשחרור הנגיפים!', 86, 68, 138, 6.8, 'danger', 700),
        txt(fitTxt, 'Oseltamivir ו-Zanamivir: אנלוגים המעכבים תחרותית Neuraminidase', 86, 83, 138, 6.6, 'accent', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'צפיפות המידע של קוד הסוכר: מ-20 מונוסכרידים נוצרים מיליארדים רבים של הקסה-סכרידים שונים (מול 6.4×10⁷ פפטידים)', 165, 122, 294, 7.1, 'label', 700),
        txt(fitTxt, 'בגיוס לדלקת: גלגול הלויקוציט על P/E-Selectin מאפשר לאינטגרינים לעצור את התא בחוזקה ליציאה מהנים', 165, 138, 294, 7.2, 'accent', 600),
        txt(fitTxt, 'קישור לקטין-פחמימה מוגבר דרמטית על ידי רב-ערכיות (Multivalency) ואינטראקציה הידרופובית עם שיירי Trp', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },

    biochem_ch07_unit5_glycan_analysis_methylation(fitTxt) {
      return svgWrap(fitTxt, 'ניתוח מבנה גליקנים: PNGase F, מתילציה ממצה (CH₃I), אקסוגליקוזידאזות ו-MS', [
        box(170, 26, 148, 70, 'tint-accent', 'accent'),
        txt(fitTxt, 'שחרור גליקנים ומתילציה ממצה (CH₃I)', 244, 40, 138, 7.6, 'accent', 700),
        txt(fitTxt, 'שחרור: N-linked ב-PNGase F · O-linked ב-Hydrazine', 244, 54, 138, 6.9, 'label', 600),
        txt(fitTxt, 'מתילציה ממצה ב-CH₃I: כל OH חופשי הופך ל-OCH₃ עמיד לחומצה', 244, 68, 138, 6.7, 'success', 700),
        txt(fitTxt, 'אחרי הידרוליזה חומצית: OH חופשי מסמן עמדת קשר/הסתעפות!', 244, 83, 138, 6.7, 'warning', 700),
        box(12, 26, 148, 70, 'tint-success', 'success'),
        txt(fitTxt, 'פענוח תוצרי מתילציה ואקסוגליקוזידאזות', 86, 40, 138, 7.5, 'success', 700),
        txt(fitTxt, 'קצה לא-מחזר: 2,3,4,6-tetra-O-methyl-D-glucose', 86, 54, 138, 6.9, 'label', 600),
        txt(fitTxt, 'שייר פנימי בקשר (1→4): 2,3,6-tri-O-methyl-D-glucose', 86, 68, 138, 6.8, 'accent', 700),
        txt(fitTxt, 'נקודת הסתעפות (1→4, 1→6): 2,3-di-O-methyl-D-glucose!', 86, 83, 138, 6.8, 'danger', 700),
        box(12, 106, 306, 60, 'surface', 'sep'),
        txt(fitTxt, 'כרומטוגרפיית זיקה עם לקטינים מקובעים מפרידה אוליגוסכרידים הנבדלים אפילו בקשר אנומרי יחיד', 165, 122, 294, 7.3, 'label', 700),
        txt(fitTxt, 'אקסוגליקוזידאזות בעלות ספציפיות אנומרית ידועה קובעות את הרצף ואת התצורה האנומרית (α מול β) מהקצה הלא-מחזר', 165, 138, 294, 7.1, 'accent', 600),
        txt(fitTxt, 'שילוב ספקטרומטריית מסות (MALDI-MS, ESI-MS/MS) ו-NMR דו-ממדי משלים את הפענוח המבני המלא של הגליקן', 165, 154, 294, 7.1, 'label2', 500),
      ].join(''));
    },
  });
})();
