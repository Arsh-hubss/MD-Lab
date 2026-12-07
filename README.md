# Mobile Application Assignment 
 
- **Name:** Dominion Saviour Divine
- **Matric Number:** 24/1042
- **Course Code:** BU-SEN313
 
## Tasks and Files
 
| Task | Description | File(s) |
|------|-------------|---------|
| 1 | List performance: 1,000 items with ScrollView vs FlatList | `ListPerf.tsx` |
| 2 | Flexbox layout: header, scrollable body, fixed footer | `FlexboxScreen.tsx` |
| 3 | Platform styling: iOS shadow vs Android elevation | `ShadowCard.tsx` |
| 4 | Design tokens: `theme.ts` consumed by three components | `theme.ts`, `ThemedComponents.tsx` |
 
## How to Run
 
```bash
git clone https://github.com/Arsh-hubss/MD-Lab.git
cd MD-Lab
npm install
npx expo start
```
 
Open the app with Expo Go on a phone (scan the QR code), or press `a` for an Android emulator / `i` for an iOS simulator.
 
To view a different task, change the import in `App.tsx`.
 
## Task Notes
 
### Task 1: ScrollView vs FlatList
ScrollView mounts all 1,000 rows at once; FlatList renders only the visible window. Compared using React Native's Performance Monitor (dev menu > Show Performance Monitor).
 
_Add screenshots and observed UI/JS frame rates here._
 
### Task 2: Flexbox layout
Built with Flexbox only (no absolute positioning). The header and footer are fixed; only the body scrolls.
 
### Task 3: Platform styling
`Platform.select` applies `shadow*` props on iOS and `elevation` on Android.
 
_Add screenshots from the iOS simulator and Android emulator here._
 
### Task 4: Design tokens
`theme.ts` defines colors, spacing, radius, typography and shadows. `Card`, `SectionTitle` and `PillButton` consume it instead of hardcoded values.
