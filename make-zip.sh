#!/bin/sh
# Packs the skill into docs/uni-bookbuilder.zip. Run it after every change to plugin/skills/uni-bookbuilder/.
# New version: also change engine/VERSION, plugin/.claude-plugin/plugin.json and CHANGELOG.md.
cd "$(dirname "$0")/plugin/skills" && zip -q -FS -r ../../docs/uni-bookbuilder.zip uni-bookbuilder -x '*/__pycache__/*' '*/node_modules/*' '*.DS_Store' && echo packed
