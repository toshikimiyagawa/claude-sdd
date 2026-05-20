# 付録 — チートシート

## Superpowers の skill

| skill | 何をするか | 出力先（Model A） |
|---|---|---|
| `/superpowers:brainstorming` | 要件・設計の合意 | `openspec/changes/<id>/proposal.md` + `design.md`（明示指示が必要） |
| `/superpowers:writing-plans` | 実装計画の作成 | `openspec/changes/<id>/tasks.md`（明示指示が必要） |
| `/superpowers:test-driven-development` | TDD ループ実装 | コード + テスト |
| `/superpowers:verification-before-completion` | 完了の証拠ベース判定 | コミット直前 |
| `/superpowers:requesting-code-review` | セルフコードレビュー | PR コメント / レビューメモ |

## OpenSpec の slash command（`/opsx:` 系）

| コマンド | 何をするか |
|---|---|
| `/opsx:propose <id>` | change を起こす |
| `/opsx:apply` | tasks.md に従って実装する（任意、本ガイドは Superpowers TDD を使う） |
| `/opsx:archive <id>` | change を archive、spec に delta を統合 |
| `/opsx:explore` | spec と change の状態を可視化 |

## OpenSpec の CLI

| コマンド | 何をするか |
|---|---|
| `openspec init [--tools claude]` | プロジェクトに OpenSpec を導入 |
| `openspec validate [<id>]` | spec / change の妥当性を検証（`--specs` で永続 spec のみ、`--changes` で change のみ） |
| `openspec archive <id> --yes` | CLI から change を archive |
| `openspec update` | AI guidance と slash command を最新化 |
| `openspec list` | 進行中の change を一覧 |
| `openspec show <id>` | change の中身を表示 |
| `openspec config profile` | プロファイル切り替え（default / expanded） |

## ファイル構造

```
openspec/
├── specs/<spec-id>/spec.md           # 永続: 現行仕様
└── changes/
    ├── <change-id>/                  # 進行中
    │   ├── proposal.md               # why / what
    │   ├── specs/<spec-id>/spec.md   # delta（ADDED/MODIFIED/REMOVED）
    │   ├── design.md                 # 技術設計
    │   └── tasks.md                  # 実装チェックリスト
    └── archive/
        └── YYYY-MM-DD-<change-id>/   # 完了済（同じ構造）
```

## delta のキーワード

- `## ADDED Requirements` — 新規追加
- `## MODIFIED Requirements` — 既存変更
- `## REMOVED Requirements` — 削除
- `## RENAMED Requirements` — 名前変更

各 Requirement は **SHALL** または **MUST** を含む必要がある（`openspec validate` で強制）。

## 「これだけは外すな」

1. **artifact の出力先を OpenSpec 側に向ける** — Superpowers skill 起動時に明示する
2. **`/opsx:archive` をマージ直後に必ず実行する**
3. **context hygiene** — `/opsx:propose` 直後・実装直前・PR 直前で `/clear`
4. **archive 後の Purpose は TBD のまま残さない** — 必ず編集して埋める
