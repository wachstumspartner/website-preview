#!/bin/bash
# deploy-preview.sh
# Usage: ./deploy-preview.sh <project-name> [source-folder]
# Example: ./deploy-preview.sh datentracking /root/coding/Agency/Datentracking.de/Deliverables/landingpage
set -e

PROJECT=$1
SOURCE=${2:-/root/coding/Agency/Datentracking.de/Deliverables/landingpage}
REPO=/root/coding/repos/website-preview

if [ -z "$PROJECT" ]; then
  echo "Usage: $0 <project-name> [source-folder]"
  echo "  $0 datentracking /root/coding/Agency/Datentracking.de/Deliverables/landingpage"
  exit 1
fi

if [ ! -d "$SOURCE" ]; then
  echo "Source not found: $SOURCE"
  exit 1
fi

mkdir -p "$REPO/$PROJECT"
# Copy source files into project folder
rsync -a --delete "$SOURCE/" "$REPO/$PROJECT/"

cd "$REPO"

# If sites.json doesn't list project, add it
if ! grep -q "\"$PROJECT\"" sites.json 2>/dev/null; then
  echo "Adding $PROJECT to sites.json"
  # Simple JSON append (works for small files)
  python3 <<EOF
import json, sys
with open('sites.json','r+') as f:
    data=json.load(f)
    for s in data['sites']:
        if s['path']=='$PROJECT':
            sys.exit(0)
    data['sites'].append({'name':'$PROJECT','path':'$PROJECT'})
    f.seek(0); f.truncate(); json.dump(data,f,indent=2)
EOF
fi

git add -A
git commit -m "Update preview: $PROJECT"
git push origin main

echo "✅ Preview deployed: https://web.wolfbraun.link/$PROJECT/"
