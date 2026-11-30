// קטלוג המודולים — המקום היחיד לעדכן חטיבות וסימולציות.
// status: "ready" = קובץ קיים ב-sims/, "soon" = מקום שמור.
// שמות החטיבות והמכונות הם הצעה ראשונית — לעדכן לפי סילבוס המבחן.
window.CATALOG = {
  title: "מעבדת סקיפר 3D — מכונאות ימית",
  exam: {
    durationMin: 60,
    note: "המבחן בודק שתי רמות: בקיאות (להבין ולטפל) והכרה (לזהות ולהסביר)."
  },
  divisions: [
    {
      id: "engines-diesel",
      name: "מנועי דיזל",
      icon: "⚙️",
      modules: [
        { id: "01", file: "01-diesel-5cyl.html", name: "מנוע דיזל 5 צילינדרים", status: "soon" },
        { id: "03", file: "03-diesel-fuel-system.html", name: "מערכת דלק בדיזל", status: "soon" },
        { id: "04", file: "04-diesel-turbo.html", name: "טורבו ומערכת אוויר", status: "soon" }
      ]
    },
    {
      id: "engines-petrol",
      name: "מנועי בנזין ומנועי חוץ",
      icon: "🛥️",
      modules: [
        { id: "02", file: "02-petrol-2stroke.html", name: "מנוע בנזין 2 פעימות", status: "soon" },
        { id: "05", file: "05-petrol-4stroke.html", name: "מנוע בנזין 4 פעימות", status: "soon" },
        { id: "06", file: "06-outboard.html", name: "מנוע חוץ", status: "soon" }
      ]
    },
    {
      id: "cooling-lube",
      name: "קירור וסיכה",
      icon: "💧",
      modules: [
        { id: "07", file: "07-raw-water-cooling.html", name: "קירור במי ים (אימפלר)", status: "soon" },
        { id: "08", file: "08-closed-cooling.html", name: "קירור במעגל סגור", status: "soon" },
        { id: "09", file: "09-lubrication.html", name: "מערכת סיכה", status: "soon" }
      ]
    },
    {
      id: "electrical",
      name: "מערכת חשמל",
      icon: "🔋",
      modules: [
        { id: "10", file: "10-batteries.html", name: "מצברים ומפסק ראשי", status: "soon" },
        { id: "11", file: "11-alternator-starter.html", name: "אלטרנטור ומתנע", status: "soon" },
        { id: "12", file: "12-instrument-panel.html", name: "לוח שעונים והתראות", status: "soon" }
      ]
    },
    {
      id: "drive-systems",
      name: "הנעה, היגוי ומשאבות",
      icon: "🧭",
      modules: [
        { id: "13", file: "13-gearbox-shaft.html", name: "גיר, ציר ומדחף", status: "soon" },
        { id: "14", file: "14-steering.html", name: "מערכת היגוי", status: "soon" },
        { id: "15", file: "15-bilge-pumps.html", name: "משאבות סינטינה", status: "soon" }
      ]
    }
  ]
};
