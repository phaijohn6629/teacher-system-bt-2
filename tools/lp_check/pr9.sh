#!/bin/zsh
# usage: pr9.sh "11#5+11#6" 90  → pdf/…pdf
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
f="pdf/${1//[#+]/_}_$2.pdf"; mkdir -p pdf; P=$(mktemp -d /tmp/chpp9XXXX)
"$CH" --headless=new --allow-file-access-from-files --no-pdf-header-footer --user-data-dir="$P" --virtual-time-budget=25000 --print-to-pdf="$PWD/$f" "file://$PWD/pharn.html#$1@$2" >/dev/null 2>&1
rm -rf "$P"; echo "$f"
