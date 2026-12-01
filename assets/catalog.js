// קטלוג המודולים — המקום היחיד לעדכן חטיבות וסימולציות.
// status: "ready" = הקובץ קיים ב-sims/, "soon" = מקום שמור.
// content: קובץ התוכן הכתוב (docs של עמוד המכונה) אם קיים.
// מקור החלוקה: סילבוס מבחן המכונאות (משיט 30/60), ראו docs/syllabus.md
window.CATALOG = {
  title: "מעבדת סקיפר 3D — מכונאות ימית",
  exam: {
    durationMin: 60,
    note: "המבחן בודק שתי רמות: בקיאות (להבין ולטפל) והכרה (לזהות ולהסביר)."
  },
  divisions: [
    {
      id: "internal-combustion",
      name: "מנועי בעירה פנימית",
      icon: "⚙️",
      modules: [
        { id: "01", file: "01-diesel-5cyl.html", name: "מנוע דיזל 4 פעימות (5 צילינדרים)", status: "soon" },
        { id: "02", file: "02-petrol-2stroke.html", name: "מנוע בנזין 2 פעימות (חוץ)", status: "soon" },
        { id: "03", file: "03-4stroke-timing-belt.html", name: "מנוע 4 פעימות, רצועת טיימינג ושסתומים", status: "soon" },
        { id: "04", file: "04-diesel-2stroke-blower.html", name: "דיזל 2 פעימות, מפוח והזרקה", status: "soon", content: "04-diesel-2stroke-blower.md" },
        { id: "05", file: "05-petrol-bilge-blower.html", name: "בטיחות בנזין ומאוורר בילג'", status: "soon", content: "05-petrol-bilge-blower.md" }
      ]
    },
    {
      id: "engine-support",
      name: "מערכות תומכות מנוע",
      icon: "💧",
      modules: [
        { id: "06", file: "06-diesel-fuel-system.html", name: "מערכת הדלק וניקוז אוויר", status: "soon", content: "06-diesel-fuel-system.md" },
        { id: "07", file: "07-marine-cooling-systems.html", name: "מערכות קירור ימיות", status: "soon", content: "07-marine-cooling-systems.md" },
        { id: "08", file: "08-marine-lubrication-system.html", name: "מערכת השימון", status: "soon", content: "08-marine-lubrication-system.md" }
      ]
    },
    {
      id: "drive-transmission",
      name: "הנעה ותמסורת",
      icon: "🛥️",
      modules: [
        { id: "09", file: "09-marine-gearbox.html", name: "תיבת הילוכים ימית (גיר)", status: "soon", content: "09-marine-gearbox.md" },
        { id: "10", file: "10-shaft-saildrive-cavitation.html", name: "ציר, ברך (Saildrive) וקוויטציה", status: "soon", content: "10-shaft-saildrive-cavitation.md" }
      ]
    },
    {
      id: "pumps-auxiliary",
      name: "משאבות ומערכות עזר",
      icon: "🚰",
      modules: [
        { id: "11", file: "11-bilge-pumps-damage-control.html", name: "משאבות שיפולים ובקרת נזקים", status: "soon", content: "11-bilge-pumps-damage-control.md" },
        { id: "12", file: "12-fresh-water-hydrophore.html", name: "מי שתייה: הידרופור ובוילר", status: "soon" },
        { id: "13", file: "13-steering-systems.html", name: "מערכות היגוי והגה חירום", status: "soon" }
      ]
    },
    {
      id: "electrical-corrosion",
      name: "חשמל והגנה מקורוזיה",
      icon: "🔋",
      modules: [
        { id: "14", file: "14-charging-batteries-ac.html", name: "טעינה, מצברים ומתח חילופין", status: "soon" },
        { id: "15", file: "15-cathodic-protection.html", name: "הגנה קטודית והארקת ברקים", status: "soon" }
      ]
    }
  ]
};
