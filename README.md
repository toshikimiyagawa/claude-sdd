# claude-sdd — Claude Code で OpenSpec × Superpowers ではじめる spec-driven 開発

> OpenSpec の **仕様管理** × Superpowers の **作業フロー** = 迷子にならない spec-driven 開発

このリポジトリは、Claude Code 上で [OpenSpec](https://github.com/Fission-AI/OpenSpec)（Fission-AI 製の spec-driven 開発フレームワーク）と [Superpowers](https://github.com/anthropics/claude-code-plugins)（Anthropic 公式の Claude Code プラグイン）を組み合わせて、**要件 → 仕様 → 実装計画 → TDD → 検証 → PR → archive** のフルループを 1 周回すための、**動くテンプレ + 解説** を提供する。日本語ガイド。

---

## 全体像 — どっちが何を担当するか

```mermaid
flowchart LR
    subgraph OS["OpenSpec — What/Why の正本"]
        A1[proposal.md<br/>why / what]
        A2[specs/ delta<br/>追加・変更・削除]
        A3[design.md<br/>技術設計]
        A4[tasks.md<br/>実装チェックリスト]
        A5[archive/<br/>変更履歴]
    end
    subgraph SP["Superpowers — How の作業フロー"]
        B1[brainstorming<br/>要件合意]
        B2[writing-plans<br/>計画作成]
        B3[TDD<br/>赤→緑→リファクタ]
        B4[verification<br/>証拠ベース完了]
        B5[code-review<br/>セルフレビュー]
    end
    OS -. artifact を埋める .-> SP
    SP -. skill が書き出す .-> OS
```

## フルループ

```mermaid
flowchart TD
    R[要件] --> BS["/superpowers:brainstorming"]
    BS --> PR["/opsx:propose"]
    PR --> WP["/superpowers:writing-plans"]
    WP --> TD["/superpowers:test-driven-development"]
    TD --> VF["/superpowers:verification-before-completion"]
    VF --> CR["/superpowers:requesting-code-review"]
    CR --> PRMG[PR レビュー → マージ]
    PRMG --> AR["/opsx:archive"]
    AR -. 次サイクル .-> BS
    classDef opspec fill:#dbeafe,stroke:#2563eb,color:#000;
    classDef supers fill:#fef3c7,stroke:#d97706,color:#000;
    classDef plain fill:#f3f4f6,stroke:#6b7280,color:#000;
    class PR,AR opspec;
    class BS,WP,TD,VF,CR supers;
    class R,PRMG plain;
```

🟦 OpenSpec 主 / 🟧 Superpowers 主 / ⬜ それ以外

## change のライフサイクル

```mermaid
stateDiagram-v2
    [*] --> Proposed: /opsx:propose
    Proposed --> InProgress: tasks.md 着手
    InProgress --> Verified: npm test / typecheck / validate
    Verified --> Merged: PR レビュー → マージ
    Merged --> Archived: /opsx:archive
    Archived --> [*]: spec/ に delta 統合
```

archive されると change の全 artifact が `openspec/changes/archive/YYYY-MM-DD-<id>/` に移動し、`openspec/specs/` の永続仕様が更新される。

## 30 秒で要点

- **できること**: Claude Code 上で「要件 → 仕様 → 実装 → 検証 → archive」を 1 ループ。次の change も同じパターンで回せる。
- **嬉しいこと**: 仕様が `openspec/` に履歴ごと残る。作業の進め方は skill のハードゲートで強制される。
- **スコープ外**: 他の spec-driven AI ツールとの詳細比較、本番デプロイ、CI/CD、チーム複数人運用。

## 比較サマリ

| 観点 | 手動 | OpenSpec 単体 | Superpowers 単体 | 組み合わせ |
|---|---|---|---|---|
| 仕様の正本 | × | ◎ | △ | ◎ |
| 変更履歴（delta） | × | ◎ | × | ◎ |
| ブレスト → 仕様確定 | △ | △ | ◎ | ◎ |
| TDD / 検証のガード | × | × | ◎ | ◎ |
| Claude Code 統合 | × | ◎ | ◎ | ◎ |

詳細: [docs/appendix-comparison.md](./docs/appendix-comparison.md)

## クイックスタート

```bash
# OpenSpec をインストール
npm install -g @fission-ai/openspec@latest

# このリポジトリの example/ を動かす
git clone https://github.com/toshikimiyagawa/claude-sdd.git
cd claude-sdd/example
npm install
npm test
npm run cli -- 100 c-to-f   # → 212
```

Claude Code を起動して `/plugin` で Superpowers を入れ、`/reload-plugins` した後、`/superpowers:brainstorming` を呼べる状態にする。詳細は [第 2 章 — 環境構築](./docs/02-setup.md)。

## リポジトリ構成

```mermaid
flowchart TD
    Root["claude-sdd/"]
    Root --> R1["README.md<br/>このファイル"]
    Root --> R2["docs/<br/>章 01-09 + 付録"]
    Root --> R3["example/<br/>動くテンプレ"]
    Root --> R4["LICENSE"]
    R2 --> D1["01-09-*.md<br/>章ごとに step に対応"]
    R2 --> D2["appendix-*.md<br/>cheatsheet / comparison"]
    R3 --> E1["openspec/<br/>2 cycle 完了済"]
    R3 --> E2["src/, tests/<br/>TS + Vitest"]
    R3 --> E3["STEPS.md<br/>git tag 一覧"]
```

## 章リンク

- [第 1 章 — Claude Code で spec-driven 開発をはじめる](./docs/01-intro.md) — 背景と比較
- [第 2 章 — 環境構築](./docs/02-setup.md) — OpenSpec + Superpowers 導入
- [第 3 章 — ブレスト](./docs/03-brainstorming.md) — `/superpowers:brainstorming`
- [第 4 章 — change proposal](./docs/04-openspec-propose.md) — `/opsx:propose` + validate
- [第 5 章 — 実装計画](./docs/05-writing-plans.md) — `/superpowers:writing-plans`
- [第 6 章 — TDD](./docs/06-tdd.md) — テストファーストで実装
- [第 7 章 — 検証](./docs/07-verification.md) — 証拠ベースの完了判定
- [第 8 章 — レビュー / PR](./docs/08-review-pr.md) — `/superpowers:requesting-code-review` → PR
- [第 9 章 — archive と 2 サイクル目](./docs/09-archive.md) — `/opsx:archive` → 次の change
- 付録: [チートシート](./docs/appendix-cheatsheet.md) / [比較](./docs/appendix-comparison.md)

## これだけは外すな（注意点ハイライト）

1. **artifact の出力先を OpenSpec 側に向ける** — Superpowers の skill はデフォルトで `docs/superpowers/...` に書こうとする。Model A 運用では呼び出し時に「`openspec/changes/<id>/design.md` / `tasks.md` に書いて」と明示する。
2. **`/opsx:archive` を後回しにしない** — マージ直後に archive。spec と change が乖離すると次の delta が壊れる。
3. **context hygiene** — `/opsx:propose` 直後・実装直前・PR 直前で `/clear`。OpenSpec 公式も「実装前に context をクリア」と明言している。

## FAQ

**Q. Superpowers の `brainstorming` は `docs/superpowers/specs/...` に書こうとします。本当に OpenSpec 側に向けて大丈夫？**

大丈夫。skill のデフォルト記述は「User preferences for spec location override this default」と明記されており、出力先の上書き指示は仕様の範囲内。

**Q. `/opsx:apply` を使わずに Superpowers の TDD で実装するのは OpenSpec の意図に反しませんか？**

反しない。OpenSpec は「実装手段を選ばない」設計。`tasks.md` を満たす手段として TDD skill を選ぶのは一般的な使い方。

**Q. 2 人以上で同じ spec を触ったらどうなりますか？**

同じ spec に対して別 change を同時に作ると、delta のマージで衝突する可能性がある。change の粒度を小さくする、レビュー前に rebase する、などの運用ルールが要る。本ガイドは詳細を扱わない。

**Q. 自分のプロジェクトに導入するときの順序は？**

(1) Node 20.19.0+ を確認 (2) `npm install -g @fission-ai/openspec@latest` (3) プロジェクトで `openspec init --tools claude` (4) Claude Code で `/plugin` から Superpowers を入れて `/reload-plugins` (5) 第 3 章から進める。

## Credits

- [OpenSpec](https://github.com/Fission-AI/OpenSpec) — Fission-AI
- [Superpowers](https://github.com/anthropics/claude-code-plugins) — Anthropic

## License

[MIT](./LICENSE)
