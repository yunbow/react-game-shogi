# 将棋ゲーム (TypeScript + React + Storybook)

React 18とTypeScriptで構築された将棋ゲームです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-game-shogi/demo/

## 主要機能

### 操作方法
- **クリック**: 駒を選択・移動
- **持ち駒クリック**: 持ち駒を盤面に打つ
- **成り選択**: 敵陣で駒が成れる場合、選択ダイアログが表示
- **対局開始ボタン**: ゲームをリセット

### 将棋ゲーム
- 完全な将棋ルール実装（全駒種の動き、成り、持ち駒）
- 二歩、行き所なしの禁手チェック
- 棋譜記録・表示
- 成り選択ダイアログ
- レスポンシブデザイン

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール

## プロジェクト構造

```
src/
├── features/                   # 機能別モジュール
│   └── shogi/                  # 将棋ゲーム機能
│       ├── components/         # 機能専用コンポーネント
│       │   ├── Board/          # 将棋盤
│       │   ├── Cell/           # 盤面のセル
│       │   ├── Piece/          # 駒コンポーネント
│       │   ├── CapturedPiece/  # 持ち駒の駒
│       │   ├── CapturedPieces/ # 持ち駒エリア
│       │   ├── GameInfo/       # ゲーム情報
│       │   ├── MoveHistory/    # 棋譜表示
│       │   └── PromotionDialog/ # 成り選択ダイアログ
│       ├── ShogiGame/          # 機能ルートコンポーネント
│       ├── useShogiGame.ts     # ゲームロジックフック
│       └── types.ts            # 機能固有の型定義
├── components/                 # 共通UIコンポーネント
│   └── Button/                 # 操作ボタン
├── types/                      # 共通型定義
│   └── css-modules.d.ts        # CSS Modules型定義
├── stories/                    # Storybook用ストーリー
├── Config.ts                   # 設定値
├── App.tsx                     # メインアプリ
└── main.tsx                    # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License