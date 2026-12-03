#!/bin/zsh
set -e

if [[ $# -lt 1 ]]; then
  echo "Usage: ./publish.sh \"Commit message\" [files...]"
  exit 1
fi

message="$1"
shift

cd "$(dirname "$0")"

branch=$(git branch --show-current)
if [[ "$branch" != "main" ]]; then
  echo "Publication refusée: branche courante '$branch'. Utilisez main."
  exit 1
fi

git fetch origin main
if [[ $(git rev-list HEAD..origin/main --count) -gt 0 ]]; then
  echo "Le dépôt distant contient des commits absents du local. Exécutez d'abord git pull --ff-only origin main."
  exit 1
fi

if [[ -n $(git status --porcelain) ]]; then
  if [[ $# -gt 0 ]]; then
    git add -- "$@"
  else
    git add -A
  fi
else
  echo "Aucune modification locale à publier."
  exit 0
fi

if git diff --cached --name-only | grep -E '(^|/)(\.env($|\.)|[^/]*\.(pem|key|p12|pfx)$)' >/dev/null; then
  echo "Publication refusée: fichier secret potentiel dans le commit."
  git reset
  exit 1
fi

git diff --cached --stat
git diff --cached --check
git commit -m "$message"
git push origin main

alias_url="https://sthrr-ouarzazate.vercel.app"
printf '\nGit push terminé. Vérification du déploiement Vercel: %s\n' "$alias_url"
vercel inspect "$alias_url" 2>/dev/null || npx --yes vercel@latest inspect "$alias_url"
