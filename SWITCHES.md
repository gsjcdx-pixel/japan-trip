# Hidden features and switches

Things that are hidden in the UI but kept in the source. After any change, run `python build/build.py` (it also commits and pushes).

## Other switches

- `stay-state.json`: hotel marks (b = booked, a = archived, d = erased). `serve.py` writes it, and `build.py` embeds it. An "erased" hotel is brought back by deleting its key.
- `PAID` in `src/data.js`: total price paid per booked hotel (₪). The Plan tab budget uses it.
- `RATES` (¥/day and ₪ rate): editable in the Plan tab.
- Matsumoto stop: the on/off switch on the Plan tab. The overlay is `PM` in `src/data.js`.

## Removed, not hidden

Takkyubin (luggage shipping) was removed completely. The luggage plan is laundry along the route. Look in git history if you ever want it back (the commit before "Update site (6b9192b86d)").

The Kyoto-first order (and its switch) was also removed; Osaka Oct 4-7, then Kyoto Oct 7-11 is the only order. Osaka hotel prices were quoted for Oct 8-11 and Kyoto prices for Oct 4-8, so re-quote them for the new dates.
