# 網站設計與內容模型

## 資訊架構

- 導覽列：Projects · Blog · About。
- `/`：精簡自介 → 精選作品 → 最新文章 → 聯絡。
- `/about/`：個人背景、工程興趣與學習方向。
- `/projects/` 與 `/projects/[id]/`：工程作品列表及長篇技術說明。
- `/writing/` 與 `/writing/[id]/`：導覽列稱為 Blog，依 category（Paper Notes / Course Notes / Dev Log）篩選。
- `/experience/`：轉址到 `/about/#experience`；經歷、教育與履歷下載併入 About。

## 內容模型

Writing：title、description、date、updated、tags、category、draft、featured、relatedProjects。
Projects：title、description、date、tags、category、draft、featured、order、role、period、links、relatedWriting。
兩者均以 Markdown / MDX 儲存；正文自由組織，不要求固定章節。draft 內容不產生公開頁面或 RSS 項目。

## 頁面結構

共用頁首、頁尾、內容列表及閱讀版型。閱讀欄最大 760px；桌面顯示側邊目錄，手機改為可展開目錄。

## 視覺系統

紙本筆記風格：米白背景（#faf7f0）、深墨色文字、鏽紅強調色（#a84a22）；深色模式為暖深棕底配淺米字。標題、姓名使用 serif（`--serif`），內文使用系統 sans-serif，序號、日期與技術標籤使用 monospace。
全站最大寬度 1080px，8px 間距基準。細線只用於列表與章節分界。不使用裝飾卡片、陰影或動畫套件。

## 來源與編輯原則

作品與經歷來自提供的履歷。GitHub fork 明確標示來源關係。量化結果保留 component-ablation 測試範圍，不擴大成整體模型加速或品質指標。關於頁是依履歷及需求整理的可編輯初稿。沒有提供文章原稿，因此公開文章保持空白，技術示範放在 draft。
