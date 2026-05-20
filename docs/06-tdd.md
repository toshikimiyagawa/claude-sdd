# 第 6 章 — TDD で実装する

## この章のゴール

`/superpowers:test-driven-development` の流儀で、`tasks.md` の各タスクを「赤 → 緑 → リファクタ」で進める。

## 手順

### 1. context をクリア

writing-plans → 実装の境目で `/clear` を実行する。

### 2. tasks.md を辿る

Task 1.1（最初の失敗テスト）から順に:

1. テストを書く（実装はまだない、import エラー OK）
2. `npm test` → FAIL を確認
3. 純関数の最小実装を書く
4. `npm test` → PASS
5. 境界値テスト（`100°C`, `-40°C`）を追加
6. `npm test` → 全 PASS

Task 1.2〜3.4 まで同じパターンで進める。

### 3. test ファイルの最終形

```typescript
import { describe, it, expect } from 'vitest';
import { celsiusToFahrenheit, fahrenheitToCelsius } from '../src/temperature.js';

describe('celsiusToFahrenheit', () => {
  it('converts 0°C to 32°F', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
  });
  it('converts 100°C to 212°F', () => {
    expect(celsiusToFahrenheit(100)).toBe(212);
  });
  it('converts -40°C to -40°F', () => {
    expect(celsiusToFahrenheit(-40)).toBe(-40);
  });
});

describe('fahrenheitToCelsius', () => {
  it('converts 32°F to 0°C', () => {
    expect(fahrenheitToCelsius(32)).toBe(0);
  });
  it('converts 212°F to 100°C', () => {
    expect(fahrenheitToCelsius(212)).toBe(100);
  });
  it('converts -40°F to -40°C', () => {
    expect(fahrenheitToCelsius(-40)).toBe(-40);
  });
});
```

### 4. 純関数の最終形

```typescript
export function celsiusToFahrenheit(c: number): number {
  return c * 9 / 5 + 32;
}

export function fahrenheitToCelsius(f: number): number {
  return (f - 32) * 5 / 9;
}
```

### 5. CLI の最終形

```typescript
import { celsiusToFahrenheit, fahrenheitToCelsius } from './temperature.js';

const args = process.argv.slice(2);
const [valueStr, direction] = args;

if (!valueStr || !direction) {
  console.error('Usage: temp-convert <value> <c-to-f|f-to-c>');
  process.exit(1);
}

const value = Number(valueStr);
if (Number.isNaN(value)) {
  console.error(`Invalid number: ${valueStr}`);
  process.exit(1);
}

let result: number;
switch (direction) {
  case 'c-to-f':
    result = celsiusToFahrenheit(value);
    break;
  case 'f-to-c':
    result = fahrenheitToCelsius(value);
    break;
  default:
    console.error(`Unknown direction: ${direction}`);
    process.exit(1);
}

console.log(result);
```

### 6. 動作確認

```bash
cd example
npm test                       # 6/6 passed
npm run typecheck              # クリーン
npm run cli -- 100 c-to-f      # 212
npm run cli -- 32 f-to-c       # 0
npm run cli -- abc c-to-f      # stderr + exit 1
npm run cli -- 100 unknown     # stderr + exit 1
```

## ⚠️ 注意点

### Superpowers skill のハードゲート遵守

`test-driven-development` skill は「テストを書く前に実装を書かない」「テストが赤いことを確認する前に実装に進まない」というハードゲートを持つ。skip すると spec と実装が乖離する。境界値（`-40°C = -40°F` のような）も spec の Scenario と一致させる。

### TDD と spec の整合性

テストを書く前に、`proposal.md` の delta が確定し、`openspec validate <change-id>` が通っていることを確認する。テストは「spec の Scenario」を実行可能な形に変換したものであり、spec が動いていない状態で書くテストは規約から外れる可能性が高い。

## 次の章へ

[第 7 章 — 完了を検証する](./07-verification.md)
