# Tasks: add-temperature-converter

## 1. 純関数 `celsiusToFahrenheit` の TDD サイクル

- [ ] 1.1 `tests/temperature.test.ts` に `0°C → 32°F` のテストを書く
- [ ] 1.2 テスト実行 → FAIL を確認
- [ ] 1.3 `src/temperature.ts` に最小実装 `celsiusToFahrenheit(c) => c * 9/5 + 32` を書く
- [ ] 1.4 テスト実行 → PASS を確認
- [ ] 1.5 境界値テスト `100°C → 212°F`, `-40°C → -40°F` を追加 → PASS

## 2. 純関数 `fahrenheitToCelsius` の TDD サイクル

- [ ] 2.1 `32°F → 0°C` のテストを書く → FAIL
- [ ] 2.2 `fahrenheitToCelsius(f) => (f - 32) * 5/9` を実装 → PASS
- [ ] 2.3 境界値テスト `212°F → 100°C`, `-40°F → -40°C` を追加 → PASS

## 3. CLI shim 実装

- [ ] 3.1 `src/cli.ts` に引数 parser と dispatch を書く
- [ ] 3.2 手動実行 `npm run cli -- 100 c-to-f` で `212` が出ることを確認
- [ ] 3.3 手動実行 `npm run cli -- abc c-to-f` で stderr + exit 1 を確認
- [ ] 3.4 手動実行 `npm run cli -- 100 unknown` で stderr + exit 1 を確認

## 4. 完了確認

- [ ] 4.1 `npm test` 全パス
- [ ] 4.2 `npm run typecheck` クリーン
- [ ] 4.3 `openspec validate add-temperature-converter` クリーン
