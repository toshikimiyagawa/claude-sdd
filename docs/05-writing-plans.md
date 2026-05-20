# 第 5 章 — 実装計画を書く

## この章のゴール

`/superpowers:writing-plans` skill を使って、change の `tasks.md` を TDD ループに分解した実装計画に仕上げる。

## 手順

### 1. context をクリア

`/opsx:propose` 直後は context が膨らんでいる。`/clear` で一度リセットしてから writing-plans を呼ぶ。OpenSpec 公式も「実装前に context をクリア」と明言している。

### 2. writing-plans を呼ぶ

```text
/superpowers:writing-plans このリポジトリの example/openspec/changes/add-temperature-converter/ にある proposal/spec/design を読んで、tasks.md を TDD ループに分解した計画に書き直してください。出力先は example/openspec/changes/add-temperature-converter/tasks.md です。docs/superpowers/plans/ には書かないでください。
```

skill は会話を経て `tasks.md` を上書きする。

### 3. tasks.md を確認

完成形は概ね次のような構造になる:

```markdown
# Tasks: add-temperature-converter

## 1. 純関数 `celsiusToFahrenheit` の TDD サイクル

- [ ] 1.1 `tests/temperature.test.ts` に `0°C → 32°F` のテストを書く
- [ ] 1.2 テスト実行 → FAIL を確認
- [ ] 1.3 `src/temperature.ts` に最小実装を書く
- [ ] 1.4 テスト実行 → PASS を確認
- [ ] 1.5 境界値テスト `100°C → 212°F`, `-40°C → -40°F` を追加 → PASS

## 2. 純関数 `fahrenheitToCelsius` の TDD サイクル

（同様のサイクル）

## 3. CLI shim 実装

- [ ] 3.1 `src/cli.ts` に引数 parser と dispatch を書く
- [ ] 3.2 手動実行で出力と exit code を確認

## 4. 完了確認

- [ ] 4.1 `npm test` 全パス
- [ ] 4.2 `npm run typecheck` クリーン
- [ ] 4.3 `openspec validate add-temperature-converter` クリーン
```

完全な内容は `example/openspec/changes/add-temperature-converter/tasks.md` を参照。

## ⚠️ 注意点

### artifact 出力先の明示指示

`/superpowers:writing-plans` のデフォルト出力先は `docs/superpowers/plans/YYYY-MM-DD-<name>.md`。Model A 運用ではこれを `openspec/changes/<id>/tasks.md` に向ける必要がある。skill 呼び出し時に明示する（手順 2 の指示テンプレを参照）。

### context hygiene

`/opsx:propose` 直後は brainstorming + propose の長文 context が乗っている。`/clear` で 1 度リセットしてから writing-plans に入る。本ガイドでは「`/opsx:propose` 直後・実装直前・PR 直前」の 3 箇所で context をリセットする運用を推奨する。

## 次の章へ

[第 6 章 — TDD で実装する](./06-tdd.md)
