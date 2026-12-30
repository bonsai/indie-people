# indie-people

インディーズ音楽の人物・グループ・作品・レーベル・イベント・場所・関係性をつなぎ、音楽シーンの形成と変化を探索できるオープンなデータ基盤。

## Project thesis

**音源から人へ、人から作品へ、作品からシーンへ。**

indie-people は単なるアーティスト名鑑やディスコグラフィーではない。誰が、いつ、どこで、誰と、どの作品やイベントに関わり、どのようなシーンを形成したのかを、出典付きの関係データとして記録する。

「インディーズ」はジャンル名ではなく、制作・資金・流通・運営の独立性を含む活動形態として扱う。メジャー／インディーを固定的な人物属性にせず、時期・作品・契約・流通単位で記述する。

## Core domains

- People: ミュージシャン、プロデューサー、エンジニア、評論家、制作者、運営者
- Groups: バンド、ユニット、コレクティブ、企画編成
- Labels: インディペンデント／自主制作レーベル、ディストリビューター
- Works: アルバム、EP、シングル、コンピレーション、映像作品
- Tracks: 楽曲、録音、参加クレジット
- Events: ライブ、フェス、ツアー、上映、展示
- Places: ライブハウス、スタジオ、レコード店、練習場所
- Relations: 所属、参加、共演、制作、影響、運営、共催など
- Sources: 公式情報、作品クレジット、インタビュー、記事、配信サービス等

## Architecture principles

1. GitHub上のJSONをレビュー済み正規データの基準とする。
2. D1は調査候補・レビュー待ちデータの作業領域とし、自動で正規データへ昇格させない。
3. すべての重要な事実・関係に出典と確認状態を持たせる。
4. 人物・グループ・作品・イベントの同一性を、表示名だけで決めない。
5. Spotify、YouTube、Bandcamp等は外部識別子・参照先として扱い、サービスのデータを正規データの唯一の根拠にしない。
6. minyo-peopleとは独立したリポジトリ・アプリとして運用し、必要な場合だけ外部IDやリンクで接続する。
7. Cloudflare Workers Freeを前提に、短時間・上限付きの処理とする。外部AI API費用は別枠で上限管理する。

## Initial implementation direction

- Hono + Vite + React + TypeScript
- Cloudflare Workers
- D1 for candidate/review workflow
- GitHub JSON for canonical data
- SPA/PWA interface
- API and data contracts before large-scale ingestion

## Documents

- [Architecture](docs/architecture.md)
- [Data model](docs/data-model.md)
- [Roadmap](docs/roadmap.md)

## Status

Initial design. No production database, deployment, or external API integration is authorized by this document.
