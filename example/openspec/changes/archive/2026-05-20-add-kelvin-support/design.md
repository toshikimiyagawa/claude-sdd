# Design: add-kelvin-support

## アーキテクチャ

- `src/temperature.ts` に `celsiusToKelvin`, `kelvinToCelsius` を追加
- `src/cli.ts` の direction switch に 2 ケース追加
- 既存の C↔F ロジックは変更しない

## 境界値

- 0°C = 273.15 K
- -273.15°C = 0 K（絶対零度）
