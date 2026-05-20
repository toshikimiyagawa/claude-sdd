# temperature-converter Specification

## Purpose

ユーザーが温度値を異なる単位間で変換できる CLI を提供する。
## Requirements
### Requirement: 温度変換 CLI を提供する

システムは SHALL `temp-convert <value> <direction>` を CLI として提供し、ユーザーが温度値を変換できるようにする。direction は `c-to-f` / `f-to-c` / `c-to-k` / `k-to-c` のいずれか。

#### Scenario: 摂氏から華氏への変換

- **Given** `value=100`, `direction=c-to-f`
- **When** `temp-convert 100 c-to-f` を実行
- **Then** 標準出力に `212` が表示され、exit code は 0

#### Scenario: 華氏から摂氏への変換

- **Given** `value=32`, `direction=f-to-c`
- **When** `temp-convert 32 f-to-c` を実行
- **Then** 標準出力に `0` が表示され、exit code は 0

#### Scenario: 摂氏からケルビンへの変換

- **Given** `value=0`, `direction=c-to-k`
- **When** `temp-convert 0 c-to-k` を実行
- **Then** 標準出力に `273.15` が表示され、exit code は 0

#### Scenario: ケルビンから摂氏への変換

- **Given** `value=273.15`, `direction=k-to-c`
- **When** `temp-convert 273.15 k-to-c` を実行
- **Then** 標準出力に `0` が表示され、exit code は 0

#### Scenario: 不正な数値

- **Given** `value=abc`, `direction=c-to-f`
- **When** `temp-convert abc c-to-f` を実行
- **Then** stderr に診断メッセージが表示され、exit code は 1

#### Scenario: 未知の direction

- **Given** `value=100`, `direction=unknown`
- **When** `temp-convert 100 unknown` を実行
- **Then** stderr に診断メッセージが表示され、exit code は 1

