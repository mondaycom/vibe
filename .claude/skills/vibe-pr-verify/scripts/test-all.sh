#!/bin/bash
if [ $# -lt 2 ]; then echo "usage: test-all.sh <vibe-root> <out-dir> [timeout-seconds]   env: ONLY_PACKAGES, SKIP_PACKAGES" >&2; exit 2; fi
ROOT=$1; OUT=$2; LIMIT=${3:-600}
SKIP=" ${SKIP_PACKAGES-} "
mkdir -p "$OUT" && OUT=$(cd "$OUT" && pwd) || exit 2
: > "$OUT/summary.txt"
cd "$ROOT" || exit 2
for d in packages/*/ packages/components/*/; do
  d=${d%/}; n=$(basename "$d")
  case "$SKIP" in *" $n "*) continue;; esac
  grep -q '"test"' "$d/package.json" 2>/dev/null || continue
  [ -n "$ONLY_PACKAGES" ] && case " $ONLY_PACKAGES " in *" $n "*) ;; *) continue;; esac
  perl -e '$t=shift; $p=fork; if(!$p){setpgrp(0,0); exec @ARGV} $SIG{ALRM}=sub{kill "TERM",-$p; sleep 2; kill "KILL",-$p; exit 124}; alarm $t; waitpid($p,0); exit($?>>8)' \
    "$LIMIT" bash -c "cd '$d' && CI=true yarn -s test" > "$OUT/$n.log" 2>&1; rc=$?
  [ $rc -eq 124 ] && rc=timeout
  log=$(sed 's/\x1b\[[0-9;]*m//g' "$OUT/$n.log")
  tests=$(echo "$log" | grep -E '^ *Tests +[0-9]' | tail -1 | sed 's/^ *//')
  snaps=$(echo "$log" | grep -cE 'Snapshot .* mismatched')
  echo "$n rc=$rc snapshots_mismatched=$snaps ${tests}" >> "$OUT/summary.txt"
  if [ "$rc" != 0 ]; then
    echo "$log" | grep -E '^ *(FAIL|×) ' | sed 's/^ */    /' | sort -u >> "$OUT/summary.txt"
  fi
done
echo "passed $(grep -c ' rc=0 ' "$OUT/summary.txt") of $(grep -c ' rc=' "$OUT/summary.txt")" >> "$OUT/summary.txt"
grep -v ' rc=0 ' "$OUT/summary.txt"
