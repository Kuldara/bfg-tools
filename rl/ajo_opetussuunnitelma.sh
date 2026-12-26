#!/usr/bin/env bash
# Opetussuunnitelman ketju: s1 -> s2 -> s3 -> s4, jokainen edellisen parhaista painoista.
#
#   bash rl/ajo_opetussuunnitelma.sh [alku=s1] [tyolaiset=10] [etuliite=""]
#
# Jokainen vaihe kirjoittaa rl_data/runs/<etuliite><vaihe>/train.out ja status.json. Ketju jatkaa
# seuraavaan vaiheeseen vaikka arviointi jaisi heikoksi (tulos luetaan lokista, ei estetä).
# Ajo on jatkettava: uudelleenkaynnistys samaan kansioon jatkaa iteraatiosta.
# Etuliite erottaa rinnakkaiset ajot (esim. "v2_" piirreversiolle 2).
set -u
cd "$(dirname "$0")/.."
PY=python
RUNS=rl_data/runs
START=${1:-s1}
W=${2:-10}
PFX=${3:-}
LOG="$RUNS/${PFX}ketju.log"
log() { echo "[$(date '+%H:%M:%S')] $*" | tee -a "$LOG"; }

stage() {  # nimi vaihe init bc_games iters games eval_games max_h extra...
  local name=$1 stage=$2 init=$3 bc=$4 iters=$5 games=$6 ev=$7 maxh=$8; shift 8
  mkdir -p "$RUNS/$name"
  local initarg=()
  if [ -n "$init" ] && [ -f "$init" ]; then initarg=(--init-weights "$init"); fi
  log "vaihe $name ($stage) alkaa: bc $bc, iters $iters, games $games, init ${init:-ei}"
  "$PY" -u rl/py/train.py --run "$RUNS/$name" --stage "$stage" --workers "$W" "${initarg[@]}" \
    --bc-games "$bc" --bc-epochs 10 --iters "$iters" --games "$games" --games-per-job 8 \
    --eval-every 10 --eval-games "$ev" --snapshot-every 20 --max-hours "$maxh" "$@" \
    >> "$RUNS/$name/train.out" 2>&1
  log "vaihe $name paattyi (exit $?): $(grep -o '"best": {[^}]*}' "$RUNS/$name/status.json" 2>/dev/null | head -1 | tr -d '\n ')"
}

order=(s1 s2 s3 s4)
started=0
for s in "${order[@]}"; do
  [ "$s" = "$START" ] && started=1
  [ $started = 1 ] || continue
  case "$s" in
    s1) stage "${PFX}s1_duel" s1_duel "" 3000 300 512 300 0.75 --batch 1024 --games-per-job 16 ;;
    s2) stage "${PFX}s2_default" s2_default "$RUNS/${PFX}s1_duel/weights/best.bfgw" 2000 300 384 300 1.0 --batch 1024 ;;
    s3) stage "${PFX}s3_subsets" s3_subsets "$RUNS/${PFX}s2_default/weights/best.bfgw" 3000 400 384 300 1.5 --batch 1024 ;;
    s4) stage "${PFX}s4_fe1200" s4_fe1200 "$RUNS/${PFX}s3_subsets/weights/best.bfgw" 1200 300 192 240 3.0 --batch 2048 ;;
  esac
done
log "ketju valmis"
