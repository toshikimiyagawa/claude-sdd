# 第 2 章 — 環境構築

## この章のゴール

Node.js / OpenSpec / Superpowers plugin を入れ、`example/` を動かす前提を整える。

## 手順

### 1. 前提

以下の 3 つが揃っていることを確認する。

- Node.js 20.19.0 以上（`node -v` で確認）
- Claude Code 最新版（Plugin 機能が使えるバージョン）
- git

### 2. OpenSpec のインストール

```bash
npm install -g @fission-ai/openspec@latest
openspec --version
```

バージョン番号が表示されれば成功。

### 3. Superpowers plugin の導入（Claude Code 内で実行）

Claude Code を起動し、対話的に plugin マーケットプレイスを開く:

```text
/plugin
```

リストから `superpowers` を選んでインストールする。完了後、適用するために再読み込み:

```text
/reload-plugins
```

確認: `/superpowers:brainstorming` のような skill が補完に出れば成功。

### 4. このリポジトリを clone

```bash
git clone https://github.com/<your-org>/claude-sdd.git
cd claude-sdd
npm install
```

`<your-org>` は実際の GitHub ユーザー名または Organization 名に置き換える。

### 5. 動作確認

```bash
cd example && npm test
```

初期状態ではテストファイルが存在しないため、以下のように表示されて終了コード 0 で抜ける。

```text
No test files found, exiting with code 0
```

これは `package.json` の `test` スクリプトに `--passWithNoTests` フラグが設定されているための正常動作だ。テストファイルは第 6 章で実装する。

## ⚠️ 注意点

`/plugin` でインストールした後、**`/reload-plugins` を必ず実行する**。省略すると skill が Claude Code に読み込まれず、`/superpowers:brainstorming` などのコマンドが補完に現れない。セッションをまたいで skill が消えた場合は再度 `/reload-plugins` を実行する。

OpenSpec は Node.js 20.19.0 未満の環境では動作しない。`node -v` の結果が `v20.19.0` より古い場合は、[nodenv](https://github.com/nodenv/nodenv) や [nvm](https://github.com/nvm-sh/nvm) などのバージョン管理ツールで Node を更新してから進む。

## 次の章へ

[第 3 章 — ブレストで要件を固める](./03-brainstorming.md) で `/superpowers:brainstorming` を使って要件を合意し、`proposal.md` の下書きを作る。
