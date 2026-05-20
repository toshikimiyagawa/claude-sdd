# 第 9 章 — archive と 2 サイクル目

## この章のゴール

PR マージ直後に `/opsx:archive` で change を archive し、`openspec/specs/` に delta を統合する。さらに 2 サイクル目（ケルビン追加）を回して「spec が育つ」感覚を体験する。

## 9.1 cycle 1: archive

### 手順

Claude Code で次を実行する:

```text
/opsx:archive add-temperature-converter
```

CLI から実行する場合:

```bash
cd example
openspec archive add-temperature-converter --yes
```

これにより:

- `openspec/changes/add-temperature-converter/` → `openspec/changes/archive/YYYY-MM-DD-add-temperature-converter/` へ移動
- `openspec/changes/add-temperature-converter/specs/temperature-converter/spec.md` の delta が `openspec/specs/temperature-converter/spec.md` に統合される
- archive 後の永続 spec は `## Purpose` セクションに `TBD` が入るので、必ず編集して埋める

### 検証

```bash
cd example
openspec validate --specs
ls openspec/changes/archive/
cat openspec/specs/temperature-converter/spec.md
```

期待される出力:

```text
✓ spec/temperature-converter
Totals: 1 passed, 0 failed (1 items)
```

## 9.2 cycle 2: ケルビンを足す

### 手順（cycle 1 と同じパターンを 1 行ずつ）

1. `/clear` で context をリセット
2. `/superpowers:brainstorming add-kelvin-support` — 何を足すか合意
3. `/opsx:propose add-kelvin-support` — change 作成、`MODIFIED Requirements` で K Scenario を追加
4. `openspec validate add-kelvin-support`
5. `/clear`
6. `/superpowers:writing-plans` — `tasks.md` を K 用に書く
7. `/clear`
8. TDD ループ — `celsiusToKelvin`, `kelvinToCelsius` をテストファースト
9. CLI に `c-to-k`, `k-to-c` を追加
10. 全検証クリーン（`npm test`, `npm run typecheck`, `openspec validate add-kelvin-support`）
11. `/superpowers:requesting-code-review` → PR → マージ
12. `/opsx:archive add-kelvin-support`

### spec が育つ

`openspec/specs/temperature-converter/spec.md` を見ると、cycle 1 で C↔F の Requirement が確定し、cycle 2 で K の Scenario が同じ Requirement に追加されている。**spec は change を経るたびに育つ**。

### archive の中身

```bash
ls example/openspec/changes/archive/
# YYYY-MM-DD-add-temperature-converter/
# YYYY-MM-DD-add-kelvin-support/
```

archive されたディレクトリは「歴史」として保存される。後から「いつ何を決めたか」を辿れる。

## ⚠️ 注意点

### archive のタイミング

PR マージ直後に必ず `/opsx:archive`。後回しにすると、次の change が古い spec を参照して delta 生成を誤る。「マージ → archive」を 1 セットで運用する。

### archive 直後の Purpose は TBD

OpenSpec は archive 時に新規 spec の `## Purpose` セクションに `TBD - ... Update Purpose after archive.` を書き込む。**そのまま残さず、必ず編集して埋める**。Purpose は将来の自分や他の開発者が spec の意図を理解する一行なので、サボると後で読み返したときに困る。

## 次へ

- [付録 — チートシート](./appendix-cheatsheet.md)
- [付録 — 比較](./appendix-comparison.md)
