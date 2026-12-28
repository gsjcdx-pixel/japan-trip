# Hidden features and switches

Things that are hidden in the UI but kept in the source. After any change, run `python build/build.py` (it also commits and pushes).

## Other switches

- `stay-state.json`: hotel marks (b = booked, a = archived, d = erased). `serve.py` writes it, and `build.py` embeds it. An "erased" hotel is brought back by deleting its key.
- `PAID` in `src/data.js`: total price paid per booked hotel (₪). The Plan tab budget uses it.
- `RATES` (¥/day and ₪ rate): editable in the Plan tab.
- Matsumoto stop: the on/off switch on the Plan tab. The overlay is `PM` in `src/data.js`.
- Kyoto/Osaka order: Osaka Oct 4-7, then Kyoto Oct 7-11 is now the default and the only order shown. The old order (Kyoto Oct 4-8, Osaka Oct 8-11) is the hidden backup: the switch on the Plan tab is behind `SWP_UI` in `src/app.js` (near `let swp=`). Set `SWP_UI=true` to bring the switch back (localStorage `jp27.swp`, default on). The overlay is `PS` plus the `if(s)` block in `applyPlan()` in `src/data.js`. Hotel keys `k` stay the same, so Stay marks follow the hotels. Osaka prices (in the Osaka hotel texts) were quoted for Oct 8-11 and Kyoto prices for Oct 4-8, so they need re-quoting for the new dates; the Kyoto/Osaka notes in `src/stay.js` still use the default day numbers.

## Removed, not hidden

Takkyubin (luggage shipping) was removed completely. The luggage plan is laundry along the route. Look in git history if you ever want it back (the commit before "Update site (6b9192b86d)").
