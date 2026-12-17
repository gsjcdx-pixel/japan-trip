# Hidden features and switches

Things that are hidden in the UI but kept in the source. After any change, run `python build/build.py` (it also commits and pushes).

## Plan B: Kanazawa + Takayama (hidden)

Plan A (the Nagoya route) is the only plan the app shows. Plan B is the base arrays in `src/data.js` (DAYS, HOTELS, FOOD, CHECKS, ...). Plan A is patched over it by `applyPlan()`.

| What | Where | How to bring it back |
|---|---|---|
| Plan selector buttons ("Nagoya route" / "Backup: Kanazawa + Takayama") | `src/app.js`, constant `PLAN_B_UI` (near `let plan=`) | Set `PLAN_B_UI=true`. The buttons return and the saved choice in localStorage `jp27.plan` is honoured again. |
| "Option (long day): Takayama" note on the Kyoto museum day (Plan A) | `src/data.js`, key `optOff` in `PA.days` (search `optOff`) | Rename `optOff` to `opt`. `vDays` renders `d.opt` as a callout. |

Kanazawa and Takayama data that is not shown in Plan A and needs no switch:
- Days 10-13 and their hotels in `src/data.js`.
- Hotel notes in `src/stay.js` (`3|...Kanazawa`, `4|...Takayama`).
- Hotel coordinates in `src/hotelgeo.js`.
- Food and map points.
- Checklist item `c6` (Thunderbird tickets). `PA.checks` overrides it in Plan A.

## Other switches

- `stay-state.json`: hotel marks (b = booked, a = archived, d = erased). `serve.py` writes it, and `build.py` embeds it. An "erased" hotel is brought back by deleting its key.
- `PAID` in `src/data.js`: total price paid per booked hotel (₪). The Plan tab budget uses it.
- `RATES` (¥/day and ₪ rate): editable in the Plan tab.
- Matsumoto stop (Plan A): the on/off switch on the Plan tab. The overlay is `PM` in `src/data.js`.
- Kyoto/Osaka order (Plan A): Osaka Oct 4-7, then Kyoto Oct 7-11 is now the default and the only order shown. The old order (Kyoto Oct 4-8, Osaka Oct 8-11) is the hidden backup: the switch on the Plan tab is behind `SWP_UI` in `src/app.js` (near `let swp=`). Set `SWP_UI=true` to bring the switch back (localStorage `jp27.swp`, default on). The overlay is `PS` plus the `if(a&&s)` block in `applyPlan()` in `src/data.js`. Hotel keys `k` stay the same, so Stay marks follow the hotels. Osaka prices (`OSAKA3`) were quoted for Oct 8-11 and Kyoto prices for Oct 4-8, so they need re-quoting for the new dates; the Kyoto/Osaka notes in `src/stay.js` still use the default day numbers.

## Removed, not hidden

Takkyubin (luggage shipping) was removed completely. The luggage plan is laundry along the route. Look in git history if you ever want it back (the commit before "Update site (6b9192b86d)").
