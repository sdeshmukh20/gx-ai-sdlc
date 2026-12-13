#!/bin/sh

set -eu

repo_root=$(git rev-parse --show-toplevel)
hook_source="$repo_root/scripts/hooks/commit-msg"
hook_target="$repo_root/.git/hooks/commit-msg"

if [ ! -f "$hook_source" ]; then
  echo "Missing hook source: $hook_source" >&2
  exit 1
fi

chmod +x "$hook_source"
cp "$hook_source" "$hook_target"
chmod +x "$hook_target"

git -C "$repo_root" config commit.template .gitmessage

printf 'Installed commit-msg hook at %s\n' "$hook_target"
printf 'Configured commit template: .gitmessage\n'
