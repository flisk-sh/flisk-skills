#!/usr/bin/env bash
# Refresh .agents/skills so every skill is a proper git symlink (mode 120000)
# pointing at ../../skills/<name>. Run from the repository root.

set -euo pipefail

cd "$(dirname "$0")/.."

for link in plugins/br/skills/*; do
  [[ -e "$link" ]] || { echo "$link points to a skill that is gone. Remove it, or link the new name." >&2; exit 1; }
done

rm -rf .agents/skills
mkdir -p .agents/skills

for dir in skills/*/; do
  name=$(basename "$dir")
  target="../../skills/$name"
  ln -s "$target" ".agents/skills/$name"
  echo "symlink: .agents/skills/$name -> $target"
done

# The flisk-cli plugin gets every skill that the br plugin does not have, so nobody sees a skill twice.
rm -rf plugins/flisk-cli/skills
mkdir -p plugins/flisk-cli/skills
for dir in skills/*/; do
  name=$(basename "$dir")
  [[ -L "plugins/br/skills/$name" ]] || ln -s "../../../skills/$name" "plugins/flisk-cli/skills/$name"
done

echo
echo "Done. Commit the result:"
echo "  git add .agents/skills plugins"
echo "  git commit -m 'Refresh .agents/skills symlinks for all skills'"
