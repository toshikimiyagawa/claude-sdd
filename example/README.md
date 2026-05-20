# example: temperature converter

claude-sdd ガイドの題材として使う温度変換 CLI のサンプル実装。

## 起動

```bash
npm install
npm test
npm run cli -- 100 c-to-f
```

## 構成

- `src/temperature.ts`: 純関数の変換ロジック
- `src/cli.ts`: CLI 引数 parse + dispatch
- `tests/temperature.test.ts`: Vitest テスト
- `openspec/`: OpenSpec 管理下の spec と change 履歴
- `.claude/`: OpenSpec が生成した `/opsx:*` slash command + skill 定義（Claude Code 用）

## 各 step の状態を確認する

```bash
# 任意の step に checkout
git checkout step-04   # TDD 実装直後
git checkout step-07   # cycle 1 archive 後
git checkout step-09   # cycle 2 archive 後（最終状態）
git checkout main      # 戻る
```

各 step の意味は [STEPS.md](./STEPS.md) を参照。

## ドキュメント本体

[../README.md](../README.md) → [../docs/](../docs/)
