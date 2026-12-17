#!/bin/sh
# Print the filled-in Gemini prompt for one move id as a single line.
awk -v id="$1" '$0 ~ "^### [0-9]+\\. .* — `" id "`$" {f=1} f&&/^```text/{g=1;next} g&&/^```/{exit} g' "$(dirname "$0")/../image-shot-list.md" | tr '\n' ' ' | sed 's/  */ /g'
