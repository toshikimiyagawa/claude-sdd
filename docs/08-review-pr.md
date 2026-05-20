# 第 8 章 — レビューと PR

## この章のゴール

`/superpowers:requesting-code-review` でセルフレビューしてから、`gh` CLI で PR を作る。

## 手順

### 1. context をクリア（PR 直前）

```text
/clear
```

### 2. セルフレビュー

```text
/superpowers:requesting-code-review この branch の変更内容（example/ 配下）をレビューしてください。観点: テスト網羅、命名、CLI のエラーハンドリング、spec との整合。
```

skill は実装と spec を読んで「Strengths / Critical / Important / Minor」の形式でフィードバックを返す。

### 3. レビューフィードバックの反映

Critical / Important の指摘があれば修正コミットを追加する。Minor は次の change にまわすか、メモとして残す。修正コミットのメッセージは `fix: ...` で。

### 4. PR 作成

```bash
git push -u origin <branch-name>
gh pr create --title "feat: add temperature converter (add-temperature-converter)" --body "$(cat <<'EOF'
## Summary
- 摂氏 ↔ 華氏の変換を行う CLI を追加
- OpenSpec change: add-temperature-converter

## Test plan
- [x] npm test 全パス（6/6）
- [x] npm run typecheck クリーン
- [x] npm run cli -- 100 c-to-f → 212
- [x] npm run cli -- 32 f-to-c → 0
- [x] npm run cli -- abc c-to-f → stderr + exit 1
- [x] openspec validate add-temperature-converter クリーン
EOF
)"
```

### 5. マージ

PR レビュー → 承認 → squash merge。

## ⚠️ 注意点

セルフレビューは「自分が書いた直後に自分で見る」のが目的であり、第三者レビューの代替ではない。チーム運用では、別人による review を経てからマージするのが原則。本ガイドの `example/` は単独運用前提なのでセルフレビューで止めている。

## 次の章へ

[第 9 章 — archive と 2 サイクル目](./09-archive.md)
