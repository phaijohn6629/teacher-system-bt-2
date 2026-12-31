#!/bin/zsh
# 🧪 ដំណើរការតេស្តទាំងអស់ · ប្រើ៖ ./tests/run.sh   (exit 1 បើមានកំហុស)
cd "$(dirname "$0")/.." || exit 1
J=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
fail=0
for t in "syntax.js -- $(ls *.js | tr '\n' ' ')" exgen.js practice.js trig11.js savr.js hub.js storage.js exam.js examsub.js writes.js hol.js lpmap.js monthly.js monthly_io.js subject.js analysis.js stlink.js stcloud.js obs.js obssync.js obsai.js obsan.js obsaccess.js demo.js wraccess.js wrbackup.js dash.js pgp.js gauth.js pendwrite.js globals.js lazysub.js leader.js reads.js lessonplan.js lpsave.js curtree.js wheel.js teachmethods.js vcov.js pexam.js pracsync.js calc.js hardening.js; do
  out=$(eval "$J tests/$t" 2>&1); last=$(print -r -- "$out" | tail -1); print -r -- "$last"
  if ! print -r -- "$last" | grep -q ' bad 0$'; then print -r -- "$out" | tail -25; fail=1; fi
done
out=$(python3 tools/localize_mcq.py --selftest 2>&1); last=$(print -r -- "$out" | tail -1); print -r -- "$last"
if ! print -r -- "$last" | grep -q " bad 0$"; then print -r -- "$out" | tail -25; fail=1; fi
exit $fail
