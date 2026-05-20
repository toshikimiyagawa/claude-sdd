# 撮影が必要なスクリーンショット一覧

ドキュメント中はコードブロック中心だが、TUI の見た目を伝えるために以下のカットを撮って配置する。撮影できたら該当章のプレースホルダを画像参照に置き換える。

| ID | 場所 | 撮るもの | 推奨ファイル名 |
|---|---|---|---|
| sc-01 | docs/02-setup.md | `/plugin` 実行後、Superpowers を選択する画面 | `docs/images/02-plugin-picker.png` |
| sc-02 | docs/03-brainstorming.md | `/superpowers:brainstorming` の最初の数往復（質問と回答） | `docs/images/03-brainstorm-dialog.png` |
| sc-03 | docs/04-openspec-propose.md | `/opsx:propose` 実行直後の出力（artifact 生成メッセージ） | `docs/images/04-opsx-propose.png` |
| sc-04 | docs/06-tdd.md | テストが赤 → 緑になる Vitest watch モードの遷移 | `docs/images/06-tdd-watch.png` |
| sc-05 | docs/09-archive.md | `/opsx:archive` 完了時の出力（spec 更新と archive 移動） | `docs/images/09-opsx-archive.png` |

## 撮影時の注意

- ターミナルのフォントサイズは大きめ（14pt 以上）
- 余分な ANSI カラーや絵文字は読みづらい場合があるので、Claude Code の出力をそのまま素直に撮る
- 解像度は 1600px 横幅程度、PNG 推奨
- スクショは `docs/images/` ディレクトリに配置（このディレクトリは画像がない限り作らない）
