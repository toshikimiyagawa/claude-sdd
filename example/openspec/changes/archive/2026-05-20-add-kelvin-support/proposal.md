# Proposal: add-kelvin-support

## Why

科学計算用途のユーザーから、ケルビン (K) を含めた変換が欲しいという要望がある。既存の摂氏・華氏変換に加えてケルビン変換を提供することで、より広い用途に対応する。

## What changes

- 既存の `temperature-converter` capability に K 変換を追加
- 新規 direction: `c-to-k`, `k-to-c`
- 既存の C↔F の挙動は変更なし
