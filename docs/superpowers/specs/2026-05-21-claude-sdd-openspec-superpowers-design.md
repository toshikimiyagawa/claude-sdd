# claude-sdd 設計仕様書 — OpenSpec × Superpowers Spec-Driven Development ガイド

- **Date**: 2026-05-21
- **Status**: Approved (brainstorming 完了 / writing-plans 着手前)
- **Repository**: `claude-sdd`（公開予定 OSS）
- **Owner**: Toshiki Miyagawa

---

## 1. 目的と背景

Claude Code 上で AI と開発する際、要件・仕様・実装計画がチャット履歴に散逸し、再現性と継続性を失いやすい。OpenSpec（Fission-AI）は「変更単位の仕様管理（proposal → specs delta → archive）」を、Superpowers（Anthropic 公式プラグイン）は「ブレスト → 計画 → TDD → 検証 → レビュー」という作業フローを skill として提供する。両者を組み合わせると、**仕様の正本管理（OpenSpec）と作業の進め方（Superpowers）が分業しつつ補完する spec-driven 開発ループ** を Claude Code 内で完結できる。

本リポジトリ `claude-sdd` は、その組み合わせを「動くテンプレ + 解説」として公開し、第三者が clone して同じ手順を追体験できるようにすることを目的とする。

## 2. 想定読者とスコープ

### 2.1 想定読者（優先度順）

1. **OSS として GitHub に来た開発者**: clone して `example/` を動かしながら、自分のプロジェクトに spec-driven の習慣を入れたい。Claude Code は触ったことがある前提。
2. **技術記事として読みに来た開発者**: Claude Code / OpenSpec / Superpowers のいずれかを知らない可能性がある。背景・比較・「なぜ組み合わせるか」を求めている。
3. **社内チームに導入したい技術リード**: メンバーに渡せる「手順書 + 注意点集」として使う。

### 2.2 スコープに含めるもの

- OpenSpec と Superpowers のインストール・初期化手順
- フルループ 1 周: 要件 → spec 確定 → 実装計画 → TDD → 検証 → PR → archive
- 2 サイクル目: 同じ spec に対する追加 change で「仕様が育つ」感を見せる
- 比較: 手動 spec-driven / OpenSpec 単体 / Superpowers 単体 / 組み合わせ
- 注意点: artifact 出力先、context hygiene、AI による delta 誤認、skill 暴発、TDD と spec の整合、archive のタイミング

### 2.3 スコープに含めないもの（明示）

- 他ツール（GitHub Spec Kit / Kiro / Cursor 等）との詳細比較 — 脚注リンクのみ
- チーム複数人での同時運用 — 簡単な原則だけ
- 本番デプロイ・CI/CD 統合
- Claude Code 自体のチュートリアル — 公式へ送る

## 3. 用語と前提

| 用語 | 意味 |
|---|---|
| **OpenSpec** | Fission-AI が提供する spec-driven 開発フレームワーク。`@fission-ai/openspec` npm パッケージ + Claude Code 用 slash command。 |
| **Superpowers** | Anthropic 公式の Claude Code プラグイン。`brainstorming`, `writing-plans`, `test-driven-development`, `verification-before-completion` などの skill 群を提供。 |
| **change** | OpenSpec の変更単位。`openspec/changes/<id>/` 配下に `proposal.md` / `specs/`（delta）/ `design.md` / `tasks.md` を持つ。 |
| **spec** | OpenSpec の永続的な現行仕様。`openspec/specs/<spec-id>/spec.md`。change を archive すると delta が統合される。 |
| **artifact** | 仕様・計画・タスクなど、議論の成果として残るファイル。 |
| **フルループ** | 要件 → brainstorming → /opsx:propose → writing-plans → TDD → verification → PR → /opsx:archive、までの 1 周。 |

### 3.1 前提環境

- Node.js 20.19.0+（OpenSpec 要件）
- Claude Code（最新版、Plugin 機能が使えるバージョン）
- git
- macOS / Linux / Windows（手順は macOS/Linux 基準で記述、Windows は適宜補足）
- 高 reasoning モデル（Claude Opus 4.x / GPT-5.x 級を推奨。OpenSpec 公式が明記）

## 4. アーキテクチャ — artifact 対応モデル（Model A）

### 4.1 採用モデル: OpenSpec を artifact の正本、Superpowers を作業手段

両ツールはともに「設計書」「計画書」を生成しうるため、住み分けを明示的に決める。本リポジトリは **Model A** を採用する。

- **OpenSpec の artifact がすべての正本**。`openspec/specs/<spec-id>/spec.md` および `openspec/changes/<id>/{proposal.md, specs/, design.md, tasks.md}` が「読むべき唯一のファイル群」。
- **Superpowers の skill は思考プロセスとしてのみ使う**。skill の出力先（デフォルトは `docs/superpowers/specs/...` や `docs/superpowers/plans/...`）は、呼び出し時に **OpenSpec の artifact パスに上書きして指示する**。
- 結果として `example/` 内には `docs/superpowers/` ディレクトリが生成されない（生成された場合は開発中の一時ファイルのみで、commit しない）。
- **本リポジトリ自身（claude-sdd のメタ層）はこの規約の対象外**。本仕様書のような「ドキュメント生成プロジェクトとしての brainstorming 成果」は `docs/superpowers/specs/` 配下に残す（このプロジェクト自体は OpenSpec で管理しないため）。

### 4.2 skill ↔ OpenSpec artifact のマッピング

| Superpowers skill | フェーズ | 書き出し先（Model A） |
|---|---|---|
| `superpowers:brainstorming` | 要件・設計の合意 | `openspec/changes/<id>/proposal.md` + `openspec/changes/<id>/specs/<spec-id>/spec.md`（delta）+ `openspec/changes/<id>/design.md` |
| `superpowers:writing-plans` | 実装計画 | `openspec/changes/<id>/tasks.md` |
| `superpowers:test-driven-development` | 実装 | コード + テスト（artifact ファイルなし） |
| `superpowers:verification-before-completion` | 完了検証 | コミット直前のチェック（artifact ファイルなし） |
| `superpowers:requesting-code-review` | PR 前のレビュー | PR コメント / レビューメモ |

### 4.3 採用理由

1. Q5（役割分割）の最も実用的な姿。フェーズで分担しつつ、artifact は OpenSpec に統一して履歴管理を活かす。
2. archive の単位が綺麗 — change を archive すると、その change の全 artifact が `openspec/changes/archive/YYYY-MM-DD-<id>/` に揃って移動する。
3. 読者に教えるルールが単純: 「Superpowers の skill を使い、書き出し先は `openspec/changes/...` に向ける」のみ。

### 4.4 既知のトレードオフ

- Superpowers の `brainstorming` skill は spec を `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md` に書け、と明示している。Model A ではこれを上書きして OpenSpec 側に書かせるため、**skill 起動時にユーザーが明示的に出力先を指示する必要がある**。
- 本ドキュメントは「ハマりどころ」として該当章（`docs/03-brainstorming.md` および `docs/05-writing-plans.md`）にコピペできる指示テンプレを置く。

## 5. リポジトリ構成

```
claude-sdd/
├── README.md                          # 全体像（Mermaid 図 4 枚）+ 比較 + 注意点ハイライト + 章リンク
├── docs/
│   ├── 01-intro.md                    # spec-driven 開発とは / なぜ OpenSpec × Superpowers か
│   ├── 02-setup.md                    # Node / OpenSpec / Superpowers plugin 導入手順
│   ├── 03-brainstorming.md            # /superpowers:brainstorming で要件合意 → proposal の下書きへ
│   ├── 04-openspec-propose.md         # /opsx:propose で change を起こす + openspec validate
│   ├── 05-writing-plans.md            # /superpowers:writing-plans で tasks.md を仕上げる
│   ├── 06-tdd.md                      # /superpowers:test-driven-development で実装
│   ├── 07-verification.md             # /superpowers:verification-before-completion で完了判定
│   ├── 08-review-pr.md                # /superpowers:requesting-code-review → PR → マージ
│   ├── 09-archive.md                  # /opsx:archive で spec 統合 → 2 サイクル目
│   ├── appendix-cheatsheet.md         # skill 一覧 + /opsx: コマンド表 + ファイル構造表
│   ├── appendix-comparison.md         # 手動 / OpenSpec単体 / Superpowers単体 / 組み合わせ
│   ├── screenshots-todo.md            # 撮影が必要なカットのショットリスト
│   └── superpowers/specs/             # 本仕様書および将来の brainstorming 出力（example 外）
├── example/                           # 動くテンプレ: temperature converter
│   ├── README.md                      # 起動・追体験手順 + step タグ一覧
│   ├── STEPS.md                       # 各 step の状態説明（git tag step-01〜step-09 と対応）
│   ├── openspec/                      # OpenSpec init 後の状態 + 2 change（うち 1 つは archive 済）
│   ├── src/
│   ├── tests/
│   └── package.json
└── LICENSE                            # MIT
```

## 6. 章割りと内容（docs/）

### 6.1 各章共通の構造

各章は **5 ブロック固定** で書く:

1. **この章のゴール** — 1 文
2. **手順** — 番号付きステップ、コマンドはコピペ可能
3. **コード例 / artifact 例** — 実 `example/` から抜粋
4. **⚠️ 注意点** — 該当章に割り当てた caveat
5. **次の章へ** — 次章のリンク + そこで何が起きるか 1 行

### 6.2 注意点（caveats）の各章への割り振り

| caveat | 配置先 |
|---|---|
| change proposal を出すタイミング（「素振り」では使わない） | `04-openspec-propose.md` |
| AI が delta セクション（追加/変更/削除）を混同しがち、`openspec validate` 必須 | `04-openspec-propose.md` |
| Superpowers skill 暴発を防ぐ（brainstorming のハードゲート遵守） | `03-brainstorming.md`, `06-tdd.md` |
| TDD と spec の整合性 — テスト書く前に delta 確定 | `06-tdd.md` |
| archive のタイミング — マージ直後に必ず | `09-archive.md` |
| **context hygiene** — `/opsx:propose` 直後・実装直前・PR 直前の 3 箇所でリセット | `05-writing-plans.md` |
| **artifact 出力先指示** — skill のデフォルトを OpenSpec 側に上書き | `03-brainstorming.md`, `05-writing-plans.md` |

### 6.3 各章の主題（1 行）

- **01-intro.md**: spec-driven 開発の意義、Claude Code でやる利点、組み合わせる理由（比較サマリと appendix-comparison へのリンク）
- **02-setup.md**: Node バージョン確認、`npm install -g @fission-ai/openspec@latest`、`openspec init`、`/plugin install superpowers`、`/reload-plugins`、確認用コマンド
- **03-brainstorming.md**: `/superpowers:brainstorming` の進め方、ハードゲート、ブレスト成果を `openspec/changes/<id>/` の各 artifact に書き戻す指示テンプレ
- **04-openspec-propose.md**: `/opsx:propose <id>` 実行、`proposal.md` / `specs/<spec-id>/spec.md`（delta）の中身、`openspec validate`、delta 混同の罠
- **05-writing-plans.md**: `/superpowers:writing-plans` を `tasks.md` 出力に向ける指示、context hygiene、計画レビューチェックポイント
- **06-tdd.md**: 赤 → 緑 → リファクタ、`/superpowers:test-driven-development` の使い方、テストが spec を裏付ける関係
- **07-verification.md**: `/superpowers:verification-before-completion` の証拠ベース完了判定（テスト通過の出力を貼る、lint・型・手動実行の証跡）
- **08-review-pr.md**: `/superpowers:requesting-code-review` でセルフレビュー、`gh pr create`、レビュー後のフォロー
- **09-archive.md**: `/opsx:archive <id>`、`openspec/specs/` への delta 統合、2 サイクル目（`add-kelvin-support`）の進め方

## 7. `example/` の進行ステップ

題材: **温度変換 CLI**（言語非依存だが、初版は TypeScript + Node 20+ + Vitest を想定）

初版仕様: 摂氏 ↔ 華氏の相互変換（`temp-convert 100 c-to-f` のような CLI）。2 サイクル目でケルビン（K）を追加。

| Step | 章 | git tag | example の状態 |
|---|---|---|---|
| 01 | 03 | `step-01` | `openspec init` 直後 + `/superpowers:brainstorming` で要件合意（ドラフト） |
| 02 | 04 | `step-02` | `/opsx:propose add-temperature-converter` で change 作成。brainstorming 成果を `proposal.md` / spec delta / `design.md` に書き起こし、`openspec validate` 通過 |
| 03 | 05 | `step-03` | `writing-plans` で `tasks.md` を仕上げ（`design.md` は step 02 で確定済） |
| 04 | 06 | `step-04` | TDD: `tests/temperature.test.ts` 赤 → `src/temperature.ts` 緑 → リファクタ |
| 05 | 07 | `step-05` | verification: テスト通過・lint 通過・CLI 手動実行のエビデンス |
| 06 | 08 | `step-06` | requesting-code-review → PR 作成 → マージ |
| 07 | 09 | `step-07` | `/opsx:archive add-temperature-converter` → `openspec/specs/temperature-converter/spec.md` 統合、change は `archive/YYYY-MM-DD-add-temperature-converter/` |
| 08 | 09 | `step-08` | 2 サイクル目開始: `/opsx:propose add-kelvin-support` → delta 確定 |
| 09 | 09 | `step-09` | 2 サイクル目を archive まで完走 → K が spec に統合済 |

`example/STEPS.md` に各 step の差分要約を 1 段落ずつ記載。

## 8. README の構成と図解

### 8.1 README の章立て（上から順）

1. **Hero**: タイトル + 1 段落のキャッチ
2. **全体像（Mermaid 図 1: 責務分担）**
3. **フルループ（Mermaid 図 2: フロー図）**
4. **30 秒で要点**: できること / 嬉しいこと / スコープ外
5. **比較サマリ（Mermaid 図 3: 表）** — 詳細は appendix-comparison.md へ
6. **クイックスタート**: 3 コマンド + `example/` を走らせるワンライナー
7. **ディレクトリ構造（Mermaid 図 4: ブロック図）**
8. **章リンク（docs/）**
9. **注意点ハイライト**: 「これだけは外すな」3 つ
10. **FAQ ミニ**: 3〜5 問
11. **License / Credits**

### 8.2 Mermaid 図の役割

- **図 1（責務分担）**: 左カラム「OpenSpec — What/Why の正本」、右カラム「Superpowers — How の作業フロー」。各カラム配下に artifact / skill を列挙。
- **図 2（フルループ）**: 9 ノード（要件 → brainstorming → propose → writing-plans → TDD → verification → review → PR → archive → 次サイクル）を矢印で連結。ノード色で「OpenSpec 主」「Superpowers 主」を区別。
- **図 3（比較表）**: 5 観点 × 4 運用の Mermaid table。
- **図 4（ディレクトリ構造）**: `claude-sdd/` 配下のブロック図。`docs/`, `example/`, `LICENSE` などを子ノードに。

すべて `mermaid` コードブロック。画像ファイルは生成しない。

### 8.3 注意点ハイライト（README で抜粋する 3 つ）

1. **artifact の出力先を OpenSpec 側に向ける**: Superpowers の skill はデフォルトで `docs/superpowers/...` に書こうとする。Model A 運用では呼び出し時に「`openspec/changes/<id>/design.md` / `tasks.md` に書いて」と明示する。
2. **`/opsx:archive` を後回しにしない**: マージ直後に archive。spec と change が乖離すると次の change の delta が壊れる。
3. **context hygiene**: フルループは長い。`/opsx:propose` 直後・実装直前・PR 直前の 3 箇所で context をリセットする運用を章で区切る。

## 9. 比較セクションの設計（`appendix-comparison.md`）

### 9.1 比較軸

| 観点 | 手動 | OpenSpec 単体 | Superpowers 単体 | 組み合わせ |
|---|---|---|---|---|
| 仕様の正本がある | × | ◎ | △ | ◎ |
| 変更履歴（delta） | × | ◎ | × | ◎ |
| ブレスト → 仕様確定の進め方 | △ | △ | ◎ | ◎ |
| TDD / 検証のガード | × | × | ◎ | ◎ |
| Claude Code との統合（slash command） | × | ◎ | ◎ | ◎ |

### 9.2 構成

1. 上記表（Mermaid table または markdown table）
2. 各運用の「どんな時に単体運用で十分か」を 1 段落ずつ
3. 「両方使う必然性」のまとめ（200〜300 字）
4. 他ツール（Spec Kit / Kiro / Cursor）への外部リンク（脚注扱い、比較はしない）

## 10. 注意点（caveats）の最終配置

### 10.1 章末に埋め込む 7 トピック

各章末の「⚠️ 注意点」セクションに 1〜2 段落で記述（独立章にはしない）:

1. **change proposal を出すタイミング**: 「素振り」「捨てコード」では change を起こさない。実装すると決めた変更のみ change にする。proposal 数の濫発は archive 履歴を汚す。
2. **AI が delta セクションを混同しがち**: `proposal.md` の delta（追加 / 変更 / 削除の区別）は AI が混同しやすい。`openspec validate` を必ず通す。validation エラーは無視せず修正する。
3. **Superpowers skill のハードゲート遵守**: `brainstorming` skill は「設計承認前に implementation skill を呼ばない」ハードゲートを持つ。skip させない。`verification-before-completion` も同様、証拠を貼る前に「完了」と言わない。
4. **TDD と spec の整合性**: テストを書く前に `proposal.md` の delta が確定し `openspec validate` を通っていること。テストは spec の検証可能な振る舞いを表現する形で書く。
5. **archive のタイミング**: PR マージ直後に `/opsx:archive`。後回しにすると次の change が古い spec を参照して delta 生成を誤る。
6. **context hygiene**: フルループは長くトークンを消費する。`/opsx:propose` 直後・実装直前・PR 直前の 3 箇所で context をクリアする運用を前提に章を区切る。OpenSpec 公式も「実装前に context をクリア」と明言している。
7. **artifact 出力先の明示指示**: Superpowers の `brainstorming` / `writing-plans` skill はデフォルトで `docs/superpowers/...` に書こうとする。Model A 運用では skill 呼び出し時にユーザーが明示的に「`openspec/changes/<id>/design.md` に書いて」「`openspec/changes/<id>/tasks.md` に書いて」と指示する。各章にコピペ可能な指示テンプレを置く。

### 10.2 README に抜粋する 3 つ（再掲）

8.3 の通り。

## 11. トーン・スタイル

- 各章は 5 ブロック固定（ゴール / 手順 / コード例 / 注意点 / 次章）。
- 断定で書く。冗長な前置きや「〜と説明されている」式の曖昧表現を避ける。
- コマンドはコピペで動く形に。プレースホルダは `<>` で明示。
- コードブロック多用。画像は最小限（撮影が必要なら `docs/screenshots-todo.md` に記録）。
- 日本語のみ。英語化は本リポジトリのスコープ外。

## 12. 制約・前提・依存

- **OpenSpec のバージョン**: 本ドキュメントは 2026-05 時点の `@fission-ai/openspec` 最新版（`/opsx:` 系 slash command）を前提とする。旧 `/openspec:` 系 command や旧 artifact 構造は扱わない。
- **Superpowers のバージョン**: 本リポジトリは `superpowers` v5.x 系を前提とする。skill 名（`superpowers:brainstorming` 等）はそのバージョンの命名に依存する。バージョン更新で skill 名が変わったら本ドキュメントも更新する。
- **Claude Code のモデル**: 高 reasoning モデル（Opus 4.x クラス）を推奨する記述を入れるが、強制はしない。
- **`example/` の言語**: TypeScript + Node を採用する。理由: OpenSpec の前提環境 (Node 20+) と一致し、テストランナ（Vitest）の起動が軽い。読者の母語に依存しない題材（温度変換）でカバーする。
- **ライセンス**: MIT。

## 13. 完了の定義（Definition of Done）

本ドキュメントの実装は、次のすべてを満たしたとき完了する:

1. `README.md` が完成し、Mermaid 図 4 枚が GitHub 上で正しくレンダリングされる
2. `docs/01-intro.md` 〜 `docs/09-archive.md` が、各章 5 ブロック構造で書かれている
3. `docs/appendix-cheatsheet.md`, `docs/appendix-comparison.md`, `docs/screenshots-todo.md` が存在する
4. `example/` を clone した状態で、`example/STEPS.md` の各 step が git tag （または明示的な手順）で再現可能
5. `example/` の最終状態（step-09）で、`openspec validate` が通る
6. `example/` の最終状態で、`npm test` が通る
7. リンク切れ・コードブロック実行不能箇所がない（手動チェック）
8. すべての章末に「⚠️ 注意点」セクションが（割り当てがある章は）存在する

## 14. オープン課題（Open Questions）

writing-plans 着手前に確定が必要な項目はないが、実装中に判断が必要な点を残しておく:

- **`example/` のテストランナ確定**: 第一候補 Vitest、第二候補 Node 標準 `node:test`。Vitest は標準で TypeScript と watch が動くため第一候補。実装着手時に最終決定。
- **`example/` の package manager**: npm を第一候補（OpenSpec README が npm を主に例示）。pnpm/yarn/bun も動くが、ドキュメントの統一性のため npm に揃える。
- **git tag による step 管理 vs ディレクトリスナップショット**: 第一候補は git tag（履歴が綺麗）。ただし「clone した瞬間に全 step を見たい」需要があるなら `example/snapshots/step-0X/` のディレクトリ案も検討余地あり。初版は git tag で進める。
- **CI**: 本リポジトリ自体に CI を設けるかは未定（lint / link-check 程度を CI に乗せる選択肢あり）。初版スコープ外、後続改善。

## 15. 参考リンク

- OpenSpec: https://github.com/Fission-AI/OpenSpec
- OpenSpec 公式 docs: https://github.com/Fission-AI/OpenSpec/tree/main/docs
- Superpowers (Claude Code plugin): `/plugin install superpowers` で導入可能、ローカルキャッシュは `~/.claude/plugins/cache/claude-plugins-official/superpowers/`
- Claude Code 公式: https://claude.com/claude-code
