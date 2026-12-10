# TAB@Work — Nimrod (Warm & Confident) Hebrew voice acceptance

Status: recording **pending**. This document is an implementation cue sheet, not an assertion that these MP3s already exist or that existing Hebrew audio uses Nimrod.

## Direction
Voice: Nimrod — Warm & Confident, as chosen by the founder. Natural Israeli Hebrew, warm but not excited, quietly proactive, brisk enough to imply work is already moving. Avoid theatrical AI-persona delivery.

The four rooms are **one employee's illustrative workday**, not connected live enterprise systems. The lines must not imply access, sends or approvals actually happened outside the demo.

| Room | Suggested recording | Script |
| --- | --- | --- |
| 1 · היום (Day) | `tab-day-intro.mp3` | בוקר טוב. אני טאב. איתי צוות סוכנים קטן: אחד בודק מה נשאר פתוח, אחד מכין את החומרים לפגישה, ואחד שומר שלא נפספס החלטה שצריכה אותך. הכנתי שלושה דברים להיום. נעבור עליהם? |
| 2 · כתיבה (Write) | `tab-write-intro.mp3` | השארתי על השולחן רק שני נוסחים. המקור שלך שמור, מה שלא אומת נשאר בחוץ, ודנה עדיין צריכה לאשר את הסעיף הפתוח. אפשר להתקדם. |
| 3 · שיחה (Call) | `tab-call-intro.mp3` | אני כאן עם סיכום השיחה הקודמת, שלוש שאלות ותשובות מוכנות. את מנהלת את השיחה; אני דואג לרצף ולתיעוד. |
| 4 · סגירה (Close) | `tab-close-intro.mp3` | הנה מה שנסגר היום ומה שעוד פתוח. יש רק שתי החלטות שממש צריכות אותך. את השאר ארגנתי למעקב. |

## Wiring / release gate
- Use the existing `web/public/desk-he/he-audio/` directory and the current `say(..., clip)` playback mechanism; do **not** overwrite the existing `brief1`, `brief2`, `brief3` recordings without confirming that those recordings use Nimrod.
- Wire each named clip only after it has been exported from the approved Nimrod voice and checked by ear. Audio playback must be initiated in a user-gesture-compatible manner where browser policy requires it. Text-only fallback remains a valid accessible path.
- Verify spoken Hebrew and on-screen transcript for all four rooms, toggling sound Off/Soft, walking and stopping the brief, advancing rooms, returning to the first room and using iPhone Safari.
- No provider key in client code, HTML, public env variables or repo. Any paid TTS generation and production deployment are separate approval/QA steps.
