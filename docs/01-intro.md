# 第 1 章 — Claude Code で spec-driven 開発をはじめる

## この章のゴール

「spec-driven 開発とは何か」「Claude Code でやる利点」「なぜ OpenSpec と Superpowers を組み合わせるか」を 10 分で把握する。

## spec-driven 開発とは

spec-driven 開発とは、要件・仕様・実装・検証のすべてを**文書化された artifact で前進させる**開発スタイルだ。コードを書く前に仕様（spec）を確定し、実装後はその spec に照らして動作を検証する。変更が生じたときは spec を先に更新し、コードを追随させる。「なんとなく動いている」ではなく「spec どおりに動いている」という状態を常に保つのが目的だ。

AI コーディングの文脈では、この手法が特に効果を発揮する。Claude Code のようなチャット型 AI は、会話が長くなるほど以前の判断やコンテキストを参照しにくくなる。spec を artifact として外部ファイルに書き出しておけば、いつでも「今の正しい仕様」に立ち返ることができる。チャット履歴ではなく spec ファイルが「真実の源泉（source of truth）」となるため、開発が日をまたいでも、AI に与えるコンテキストを再現できる。

spec-driven 開発は大規模プロジェクト専用ではない。1 人・小規模・短期プロジェクトでも、仕様をファイルに落とす習慣を持つだけで、実装の手戻りと「AI への再説明コスト」を大幅に削減できる。

## OpenSpec が解くこと

OpenSpec（Fission-AI）は、spec の**変更管理**に特化したフレームワークだ。`/opsx:propose <id>` コマンドで「change」という変更単位を起こし、`openspec/changes/<id>/` 配下に proposal・spec delta・design・tasks の 4 種類の artifact を自動生成する。`openspec validate` で整合性を確認し、PR マージ後に `/opsx:archive <id>` を実行すると delta が `openspec/specs/<spec-id>/spec.md` に統合されて change は archive フォルダに移動する。これにより、**仕様がどう変化したかの履歴**が Git とは独立した形で残る。

OpenSpec がなければ、「仕様書を更新し忘れたコード」や「どの commit で仕様が変わったか追えない状態」に陥りやすい。OpenSpec は spec を**コードと同じ生存期間で管理する仕組み**を提供し、AI が生成した delta の誤りも `openspec validate` が検出する。仕様の正本を 1 ファイルに集約しつつ、変更の差分と経緯を archive に蓄積する点が OpenSpec の中心的な価値だ。

## Superpowers が解くこと

Superpowers は Anthropic 公式の Claude Code プラグインで、**作業の進め方（ワークフロー）** を skill として強制する。`/superpowers:brainstorming` で要件を合意し、`/superpowers:writing-plans` で実装計画を立て、`/superpowers:test-driven-development` で赤→緑→リファクタのサイクルを回し、`/superpowers:verification-before-completion` で完了の証拠を提示する。各 skill はハードゲートを持ち、前段が完了していない状態での先走りを防ぐ。

OpenSpec が「何を作るか」を管理するのに対し、Superpowers は「どう進めるか」を管理する。AI は放置すると「仕様が曖昧なまま実装し始める」「テストより先にコードを書く」「完了を証拠なしに宣言する」といった手癖を持ちやすい。Superpowers の skill はその手癖を矯正し、spec-driven 開発の各フェーズを正しい順序で踏ませる役割を担う。

## なぜ「両方」を組み合わせるのか（比較サマリ）

| 観点 | 手動 | OpenSpec 単体 | Superpowers 単体 | 組み合わせ |
|---|---|---|---|---|
| 仕様の正本がある | × | ◎ | △ | ◎ |
| 変更履歴（delta） | × | ◎ | × | ◎ |
| ブレスト→仕様確定 | △ | △ | ◎ | ◎ |
| TDD/検証のガード | × | × | ◎ | ◎ |
| Claude Code 統合 | × | ◎ | ◎ | ◎ |

OpenSpec は「何が正しい仕様か」の管理に強く、Superpowers は「どう進めるか」の管理に強い。手動運用では両方とも属人化し、単体運用ではそれぞれの弱点が残る。組み合わせることで、**仕様の正本管理（OpenSpec）と作業フローの強制（Superpowers）が分業しつつ補完する**spec-driven ループが完成する。

詳細は [appendix-comparison.md](./appendix-comparison.md) を参照。

## このリポジトリの読み方

- 第 1〜2 章は前提知識と環境構築。
- 第 3〜9 章は `example/`（温度変換 CLI）を進めながら 1 サイクル + 2 サイクル目を完走する手順。各章は `example/` の git tag（`step-01`〜`step-09`）と対応している。
- `docs/appendix-cheatsheet.md` に skill 一覧と `/opsx:` コマンド早見表がある。
- `docs/appendix-comparison.md` に 4 運用の詳細比較がある。

## 次の章へ

[第 2 章 — 環境構築](./02-setup.md) で OpenSpec と Superpowers を導入する。
