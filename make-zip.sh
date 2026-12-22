#!/bin/sh
# Packs the skill into docs/uni-bookbuilder.zip. Run it after every change to uni-bookbuilder/.
cd "$(dirname "$0")" && zip -q -FS -r docs/uni-bookbuilder.zip uni-bookbuilder -x '*/__pycache__/*' '*/node_modules/*' '*.DS_Store' && echo packed
