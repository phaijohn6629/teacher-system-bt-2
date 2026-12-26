# lp_check — print/pagination audit of every lesson plan (headless Chrome)

`python3 mkh.py batch drv.js harness.html` builds a page from the real `index.html` section p21 + the lp-code of `script.js`;
`run1.sh ""` renders every plan (45 and 90 min) and reports: sheets, rows cut at the sheet bottom, cells overflowing,
KaTeX errors, remaining `\square`. `pchk.sh "<key>" 90` prints a plan to PDF (`--print-to-pdf`); `pdfcheck.py` compares the
PDF page count with the sheets and flags empty pages / text at the bottom edge (PyMuPDF). Paths inside are for the
scratch directory used when written — adjust `R`, `katex/` before reuse.

## v2 (Batch 9A, 2026-12-06) — `mkh.py` and friends, any grade
Project root is found from the script location (no hard-coded path); `mkh.py` already stubs `sjPeers`/`peers`/`viewSj`/`subjOf`/`sjPickT`, and every runner uses its own temporary Chrome profile (`--user-data-dir`). Run from a scratch dir:
1. `python3 <repo>/tools/lp_check/mkh.py batch <repo>/tools/lp_check/dcase.js harness.html cases.json` — `cases.json` = `[["12_23#2"],["12_31#3","12_31#4"]]` (full keys; several keys = combined plan @90, one key = @45 and @90). Same with `pcase.js` → `pharn.html` for printing.
2. `./run9.sh ""` (Chrome `--dump-dom`) → `out9.json`; checks per case: sheets, cut sheets, KaTeX errors, misaligned/empty block cells, PDF-clone fit (`lpPdfPage`/`lpSvgPng`/`lpPdfFit`), split Khmer syllables in forced breaks. `python3 summ.py out9.json` summarises.
3. Print-to-PDF page counts: Chrome `pr9.sh`/`pall.py` (page count = sheets, no empty page); WebKit: `swiftc wkp.swift -o wkp`, then `pw.py` (`printOperation`, zero margins). `wk.swift` = screen metrics runner (`hide` arg hides local Khmer OS fonts to mimic Safari).
4. Needs PyMuPDF (`/usr/bin/python3`), KaTeX from cdnjs (network). Delete temporary Chrome profiles (`/tmp/chp*`) afterwards.
