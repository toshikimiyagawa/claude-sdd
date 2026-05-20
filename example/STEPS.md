# example の step 一覧

各 step は git tag に対応する。`git checkout step-NN` でその時点の状態を再現できる。

| Step | 章 | 状態 |
|---|---|---|
| step-01 | docs/03 | `openspec init` 完了 + ブレストで要件合意（章だけ） |
| step-02 | docs/04 | `/opsx:propose add-temperature-converter` 完了、`proposal.md` / spec delta / `design.md` 確定、`openspec validate` 通過 |
| step-03 | docs/05 | `tasks.md` が TDD ループに分解された状態 |
| step-04 | docs/06 | TDD 実装完了（C↔F の純関数 + CLI + テスト） |
| step-05 | docs/07 | 検証エビデンス収集（テスト/typecheck/CLI 手動実行） |
| step-06 | docs/08 | レビューと PR の章のみ更新（コード変更なし） |
| step-07 | docs/09 (前半) | cycle 1 archive 完了、`openspec/specs/temperature-converter/spec.md` に統合 |
| step-08 | docs/09 (中盤) | `/opsx:propose add-kelvin-support` 完了 |
| step-09 | docs/09 (後半) | cycle 2 archive 完了、spec に K が統合された最終状態 |

## 全 step を順に再現する

```bash
for tag in step-01 step-02 step-03 step-04 step-05 step-06 step-07 step-08 step-09; do
  git checkout $tag
  echo "--- $tag ---"
  ls openspec/changes 2>/dev/null || echo "(no changes dir)"
done
git checkout main
```
