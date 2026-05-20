# Proposal: add-temperature-converter

## Why

ユーザーが摂氏と華氏の変換を CLI で簡単に行えるツールが欲しい。

## What changes

- 新規 spec capability: `temperature-converter`
- 機能: `temp-convert <value> <direction>` の CLI
- `direction` は `c-to-f` と `f-to-c` の 2 値
- 出力は変換後の数値（標準出力 1 行）
- 不正入力時は stderr に診断 + exit 1
