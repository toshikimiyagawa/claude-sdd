# Design: add-temperature-converter

## アーキテクチャ

- 純関数モジュール `src/temperature.ts` が変換ロジックを export
- CLI shim `src/cli.ts` が引数を parse し、純関数を呼んで結果を出力
- テストは Vitest で `tests/temperature.test.ts` に置き、純関数を検証

## ファイル

- `src/temperature.ts`: `celsiusToFahrenheit(c: number): number`, `fahrenheitToCelsius(f: number): number`
- `src/cli.ts`: 引数 parse + dispatch
- `tests/temperature.test.ts`: ユニットテスト

## 既知の境界値

- 0°C = 32°F
- 100°C = 212°F
- -40°C = -40°F（C と F が一致する唯一の点）

## トレードオフ

- CLI 引数の parser ライブラリは使わない（YAGNI）。`process.argv` を直接読む。
- ビルドステップを設けない。`tsx` で TypeScript を直接実行する。
