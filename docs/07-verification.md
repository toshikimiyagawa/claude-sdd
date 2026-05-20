# 第 7 章 — 完了を検証する

## この章のゴール

`/superpowers:verification-before-completion` の流儀で、「動いた気がする」ではなく **証拠** に基づいて完了を判定する。

## 検証する観点

1. テスト全パス
2. 型チェッククリーン
3. CLI が手動実行で期待通り動く（正常系 + 異常系）
4. `openspec validate` クリーン

## 証拠の集め方

### テスト

```bash
cd example
npm test
```

期待される出力:

```text
 ✓ tests/temperature.test.ts  (6 tests) 1ms

 Test Files  1 passed (1)
      Tests  6 passed (6)
```

### 型チェック

```bash
npm run typecheck
```

期待: エラーなし、何も出力されない（exit 0）。

### CLI の手動実行

正常系:

```bash
npm run cli -- 100 c-to-f
# → 212
npm run cli -- 32 f-to-c
# → 0
```

異常系:

```bash
npm run cli -- abc c-to-f
# stderr: Invalid number: abc
# exit code: 1

npm run cli -- 100 unknown
# stderr: Unknown direction: unknown
# exit code: 1
```

### OpenSpec 検証

```bash
openspec validate add-temperature-converter
```

期待: `Change 'add-temperature-converter' is valid`

## ⚠️ 注意点

### 「動いた気がする」は完了ではない

`verification-before-completion` skill のハードゲートは「証拠（コマンド出力）を貼る前に『完了』と宣言しない」。1 件でもスキップすると、PR に出してから別の検証で落ちる典型パターンになる。`spec の Scenario` と「実際の CLI 出力」が 1:1 で対応していることを目で確認する。

## 次の章へ

[第 8 章 — レビューと PR](./08-review-pr.md)
