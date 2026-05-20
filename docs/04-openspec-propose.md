# 第 4 章 — change proposal を起こす

## この章のゴール

`/opsx:propose add-temperature-converter` で OpenSpec の change を作り、前章のブレスト成果を `proposal.md` / spec delta / `design.md` に書き起こして `openspec validate` を通す。

## 手順

### 1. change を起こす

Claude Code で `example/` を作業ディレクトリとして開き、次を実行する:

```text
/opsx:propose add-temperature-converter
```

`example/openspec/changes/add-temperature-converter/` 配下に次の skeleton が生成される:

- `proposal.md` — why / what
- `specs/<spec-id>/spec.md` — delta（追加/変更/削除）
- `design.md` — 技術設計
- `tasks.md` — 実装チェックリスト

### 2. proposal.md を書く

`## Why` と `## What changes` の 2 セクションで構成する。Why は「なぜこの変更が必要か」、What changes は「何が変わるか」を箇条書きで。

```markdown
# Proposal: add-temperature-converter

## Why

ユーザーが摂氏と華氏の変換を CLI で簡単に行えるツールが欲しい。

## What changes

- 新規 spec capability: `temperature-converter`
- 機能: `temp-convert <value> <direction>` の CLI
- `direction` は `c-to-f` と `f-to-c` の 2 値
- 出力は変換後の数値（標準出力 1 行）
- 不正入力時は stderr に診断 + exit 1
```

### 3. spec delta を書く

`specs/temperature-converter/spec.md` を `## ADDED Requirements` 配下に書く。各 Requirement は **SHALL または MUST** を含み、Scenario は Given/When/Then 形式にする。

```markdown
## ADDED Requirements

### Requirement: 温度変換 CLI を提供する

システムは SHALL `temp-convert <value> <direction>` を CLI として提供し、ユーザーが温度値を変換できるようにする。

#### Scenario: 摂氏から華氏への変換

- **Given** `value=100`, `direction=c-to-f`
- **When** `temp-convert 100 c-to-f` を実行
- **Then** 標準出力に `212` が表示され、exit code は 0
```

（残りの Scenario は `example/openspec/changes/add-temperature-converter/specs/temperature-converter/spec.md` を参照）

### 4. design.md を書く

アーキテクチャ・ファイル分割・境界値・トレードオフを記述する。次章の writing-plans で `tasks.md` を埋めるため、ここでは「どんなファイルを作るか」が分かる粒度で十分。

```markdown
# Design: add-temperature-converter

## アーキテクチャ

- 純関数モジュール `src/temperature.ts` が変換ロジックを export
- CLI shim `src/cli.ts` が引数を parse し、純関数を呼んで結果を出力
- テストは Vitest で `tests/temperature.test.ts` に置き、純関数を検証

## 既知の境界値

- 0°C = 32°F
- 100°C = 212°F
- -40°C = -40°F（C と F が一致する唯一の点）
```

### 5. tasks.md は次章で

本章では skeleton のみ。詳細は次章の `/superpowers:writing-plans` で展開する。

### 6. validate

```bash
cd example
openspec validate add-temperature-converter
```

期待される出力: `Change 'add-temperature-converter' is valid`

通らない場合のチェックポイント:
- spec delta が `## ADDED Requirements` / `## MODIFIED Requirements` / `## REMOVED Requirements` のいずれかから始まっているか
- 各 Requirement に **SHALL または MUST** が含まれているか
- Scenario が `Given`/`When`/`Then` を含むか
- `proposal.md` に `## Why` と `## What changes` があるか

## artifact 例（最終形）

`example/openspec/changes/add-temperature-converter/` 配下の 4 ファイルが完成し、`openspec validate` が通った状態。詳細は実際のファイルを参照。

## ⚠️ 注意点

### change proposal を出すタイミング

「素振り」「捨てコード」では change を起こさない。`/opsx:propose` は「実装すると決めた変更」のみに使う。proposal の濫発は archive 履歴を汚し、後から見たときに「どれが本物の変更だったか」が分からなくなる。

### AI が delta セクションを混同しがち

`proposal.md` の delta（追加/変更/削除）は AI が混同しやすい。よくあるパターン:

- 既存 spec の修正なのに `## ADDED Requirements` の下に書いてしまう
- 削除すべき行を残してしまう
- Requirement に SHALL/MUST を入れ忘れる（validate で落ちる）

**`openspec validate <change-id>` を必ず通す**。validation エラーは無視せず、その場で修正する。

## 次の章へ

[第 5 章 — 実装計画を書く](./05-writing-plans.md)
