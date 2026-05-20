# 付録 — 比較

「なぜ OpenSpec と Superpowers を組み合わせるのか」を、4 つの運用形態と 5 つの観点で比較する。

## 比較表

| 観点 | 手動（Markdown 手書き） | OpenSpec 単体 | Superpowers 単体 | 組み合わせ |
|---|---|---|---|---|
| 仕様の正本がある | × | ◎ | △ | ◎ |
| 変更履歴（delta） | × | ◎ | × | ◎ |
| ブレスト → 仕様確定の進め方 | △ | △ | ◎ | ◎ |
| TDD / 検証のガード | × | × | ◎ | ◎ |
| Claude Code との統合（slash command） | × | ◎ | ◎ | ◎ |

## 各運用がフィットするケース

### 手動運用（素の Markdown）が十分なケース

- スコープが極めて小さく、1 ファイルで完結する書き捨て
- spec を「育てる」予定がない
- AI と長時間セッションを組まない

### OpenSpec 単体が十分なケース

- 仕様の正本管理と change 履歴が主な関心
- 実装の進め方は既存の習慣（手で TDD / 既存テストフレームワーク）で固まっている
- Claude Code に「作業の進め方」を委ねたくない

### Superpowers 単体が十分なケース

- 1 セッション完結の機能追加が中心
- 仕様の長期管理よりも「今このターン」の作業の進め方を強制したい
- spec を artifact として残す必要が薄い

### 組み合わせが効くケース

- 中長期で spec を育てる前提
- 各サイクルで「要件 → 仕様 → 実装 → 検証」を一貫して回したい
- 複数の change を区別して履歴に残し、後で参照可能にしたい

## なぜ「両方使う」のか（まとめ）

OpenSpec の `proposal.md` / `specs/` / `archive/` は **仕様の履歴管理** を、Superpowers の skill は **作業の進め方そのもの** を提供する。両者は重複しているように見えて、解いている問題が異なる。前者は **静的な artifact**、後者は **動的なプロセス** である。spec-driven 開発は「artifact を作る」だけでなく「artifact を作る作業をどう進めるか」も必要であり、両者を組み合わせることで初めて、Claude Code セッションの再現性とメンテナンス性が両立する。

## 関連ツール（参考）

- [GitHub Spec Kit](https://github.com/github/spec-kit) — より重い、Python 環境前提
- [Kiro](https://kiro.dev) — AWS の IDE、モデルが Claude 限定
- [Cursor Notepads / Rules](https://docs.cursor.com/) — エディタ統合、spec の正本管理は別途必要

本ガイドはこれらの詳細比較はしない（脚注リンクのみ）。
