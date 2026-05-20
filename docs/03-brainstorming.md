# 第 3 章 — ブレストで要件を固める

## この章のゴール

`/superpowers:brainstorming` skill を使って「温度変換 CLI で何を作るか」を会話で決め、その成果を次章で OpenSpec の artifact に書き起こす準備をする。

## 手順

### 1. example/ に入って context をクリア

```bash
cd example
# Claude Code を起動するか、すでに開いているなら /clear で context をリセット
```

新しいトピックに入る前に `/clear` でコンテキストをリセットすることで、前の会話の残影が要件決定に混入しない。

### 2. brainstorming skill を呼ぶ

Claude Code で次のように入力する:

```text
/superpowers:brainstorming temperature converter CLI を作りたい。摂氏と華氏の相互変換を提供する。
```

skill が起動すると、ゴール・スコープ・完了条件などを順番に確認してくる。対話を通じて要件を絞り込む。

### 3. skill との対話で次を合意する

対話の中で以下の 4 点を確定させる:

- ターゲット: CLI ツール
- 入出力: `temp-convert <value> <c-to-f|f-to-c>` で値を変換して標準出力に出す
- スコープ外: GUI、複数言語対応、温度以外の単位
- 完了条件: テストが通る + CLI が実行できる

### 4. ブレスト成果を次章で OpenSpec artifact に書き起こす（重要）

`/superpowers:brainstorming` のデフォルトは `docs/superpowers/specs/...` への書き出しだが、Model A 運用では OpenSpec 側に集約する。skill から「設計を書き出す」と言われた段階で、次のように指示する:

```text
`docs/superpowers/specs/` には書かないでください。次章 (`/opsx:propose add-temperature-converter`) で OpenSpec の `openspec/changes/add-temperature-converter/proposal.md` と `design.md` に書き起こします。会話の中で内容を確定させてください。
```

## artifact 例（この時点では会話メモのみ）

ブレスト終了時点では OpenSpec への書き出しはまだ行わない。以下は会話で合意した内容のメモ例だ。

```text
要件サマリ:
- C↔F の双方向変換
- CLI 引数: <value> <direction>
- direction ∈ {c-to-f, f-to-c}
- 出力: 変換後の数値（標準出力 1 行）
- エラー: 数値でない引数 / 未知の direction → stderr + exit 1
```

## ⚠️ 注意点

### Superpowers skill のハードゲート遵守

`brainstorming` skill は「設計承認前に implementation skill を呼ばない」というハードゲートを持つ。ユーザーが「OK」と承認するまで `writing-plans` 等は起動されない設計になっている。skip させず、必ず会話で承認を出してから次章へ進む。

### artifact 出力先の明示指示

このリポジトリは Model A 運用のため、skill のデフォルト出力先 `docs/superpowers/specs/...` は使わない。skill が「ここに書きます」と言ったときに、上記の指示テンプレで OpenSpec 側に向ける。

## 次の章へ

[第 4 章 — change proposal を起こす](./04-openspec-propose.md)
