// The page numbers refer to PDF page order (including the cover).
// red / marked record the slides' visual emphasis. remember / understand are study suggestions.
window.REVIEW_GUIDE = {
  '1-1': {
    source:'人工智慧應用 1｜PDF 2–3 頁',
    red:['管理科學：數學和科學、最佳化；過去的模型驅動與現代的資料驅動。','非結構化資料、多元資料；從資料學知識、部署 AI 應用、評估管理決策效果三步驟。'],
    remember:['管理科學的定義與最佳化（Optimization）。','Model-driven → Data-driven；非結構化資料（文字、圖片、影音）。','AI 管理模型開發三步驟及先後順序。'],
    understand:['需求預測、資源配置及風險管理為何可使用 AI。','為何模型準確度只是評估的一部分，最終要看管理決策是否改善。']
  },
  '1-2': {
    source:'人工智慧應用 1｜PDF 2、23–26 頁',
    red:['第 24 頁深紅色標題並列 Traditional Programming（Model-Driven）與 Machine Learning（Data-Driven）。','第 25 頁紅字 faster／come up、MORE data／find，強調由想出答案轉為從資料找答案。'],
    marked:['第 24 頁兩張輸入與輸出流程圖。'],
    remember:['Traditional programming：Data ＋ Program → Output。','Machine learning：Data ＋ 已知 Output（訓練標籤）→ Program／Model。','模型驅動規則預先設定，資料驅動從資料學習規律。'],
    understand:['為何影像辨識等任務難以由人寫完規則。','歷史資料分布改變時，學得的規律可能失效。Sherlock Holmes 等情境例子掌握意義即可。']
  },
  '1-3': {
    source:'人工智慧應用 1｜PDF 4 頁',
    marked:['金字塔旁以紅色大箭頭表示由訊號向智慧逐層提升。'],
    remember:['五層順序：Signal（訊號）→ Data（資料）→ Information（資訊）→ Knowledge（知識）→ Wisdom（智慧）。','資訊是有意義的整理結果；知識為從資料取得的規律；智慧將知識用於判斷與決策。'],
    understand:['能從一個具體例子判斷資料、資訊、知識和智慧各屬哪一層。','圖中的照片、配色只是示意。']
  },
  '1-4': {
    source:'人工智慧應用 1｜PDF 5–12 頁；人工智慧應用 2｜PDF 38 頁',
    red:['初階工作受規律、標準化、重複任務自動化影響；跨領域、創造力、溝通及持續學習。','中高階依然重視策略判斷、倫理、團隊管理；AI 策略應用、資料素養、領導變革、負責任 AI。','學會與 AI 協作；第 38 頁另強調定義目標與評估成效、管理 AI 員工。'],
    marked:['第 7 頁 Observed Exposure 獨立一頁並附實際職業暴露資料，第 8–9 頁以職涯流程與紅色文字圖解職位變化。'],
    remember:['Observed Exposure（觀測暴露度）：衡量現實職場中實際被 AI 自動化的任務。','初階工作與中高階工作面對 AI 的差異。','初階：跨領域、創造力與溝通、工具、持續學習；中高階：策略、資料素養、領導、倫理。'],
    understand:['由工作內容判斷哪些任務易被自動化、哪些仍需人類判斷。','裁員新聞、各職業暴露比例及最新 AI 工具名稱屬情境背景，理解趨勢即可。']
  },
  '2-1': {
    source:'人工智慧應用 1｜PDF 13–17、21 頁',
    red:['三波浪潮：Logic Reasoning、Knowledge Representation、Machine Learning，以及人的邏輯、專家知識、歷史資料之比較。','第 21 頁紅色學習路徑：Python → ML → DL → Kaggle／Practices。'],
    marked:['第 14 頁 AI 包含 ML、ML 包含 DL 的同心分類圖；第 16 頁三波浪潮及兩次 AI 寒冬圖。'],
    remember:['AI ⊃ ML ⊃ DL 的包含關係。','三波浪潮及代表：邏輯推理（Prolog）、知識表示（Expert System）、資料學習（ML／DL）。','1956 Dartmouth Workshop 為 AI 發展重要起點。'],
    understand:['兩次 AI 寒冬與第三波受資料、運算及硬體成長的影響。','GPU 歷史、人物和年份為背景；重點是科技為何在近代快速發展。']
  },
  '2-2': {
    source:'人工智慧應用 1｜PDF 29–33 頁',
    red:['Training、labeled examples、Testing。'],
    marked:['第 30 頁藍色大公式 y＝f(x)；第 32–33 頁以 Step 1、2、3 色塊圖呈現學習系統與三步驟。'],
    remember:['x＝輸入特徵、f＝預測函數／模型、y＝輸出。','Training 由訓練資料學得 f；Testing 對未見過的資料使用 f。','Define a set of functions → Goodness of function → Pick the best function。'],
    understand:['Loss Function 衡量預測與真值差距，最佳化用來選參數。','辨認圖片辨識例子中的輸入、標籤、模型及預測結果，公式推導為進階理解。']
  },
  '2-3': {
    source:'人工智慧應用 1｜PDF 22、29 頁；人工智慧應用 2｜PDF 7–9 頁',
    red:['第 9 頁 Supervised、Unsupervised 與 E-out／testing set。'],
    marked:['Learning Map 彩色分類圖與三種學習類型視覺示意。'],
    remember:['Supervised（有標籤）、Unsupervised（無標籤）、Semi-supervised（部分有標籤）、Reinforcement（行動回饋）。','Classification＝離散類別；Regression＝連續數值；Clustering＝分群。','關聯規則、降維屬常見非監督式任務。'],
    understand:['依題目的資料有無標籤、輸出形式及回饋方式判斷學習類型。','決策樹、KNN、SVM 等認得用途即可；MAP、MLE 等方法理解用途及名詞。']
  },
  '2-4': {
    source:'人工智慧應用 1｜PDF 18–20 頁；人工智慧應用 2｜PDF 16–17 頁',
    marked:['第 19 頁以色塊列出 MLP、AE、CNN、GAN、RNN、Transformer；第 20 頁對照 ML 與 DL 的特徵擷取流程，並以紅色問號提示黑盒子。'],
    remember:['三大應用：Computer Vision、NLP、Speech Recognition。','傳統 ML 常需手動特徵工程；DL 由多層網路學習表示及預測。','CNN＝影像；RNN／LSTM＝序列；Transformer＝注意力與語言；GAN＝生成；AE＝壓縮表示／異常。'],
    understand:['MLP 與神經網路基本概念，以及為何深度模型需要較多運算、較難解釋。','能依資料型態挑選架構，詳細卷積、梯度和各層運算理解即可。']
  },
  '2-5': {
    source:'人工智慧應用 1｜PDF 27 頁',
    red:['第 6 步模型建立（Modeling）：分類、迴歸、分群、深度學習、LLM 整行紅字。'],
    remember:['九步驟依序：問題定義、資料蒐集、探索性分析、前處理、特徵工程、模型建立、模型評估、結果解釋、部署與監控。','Modeling 與 Evaluation 的用途差異；EDA、Preprocessing、Feature Engineering 的英文與意思。'],
    understand:['能依實際行為判斷目前是哪一階段，例如畫分布圖是 EDA、處理缺失值是前處理。','認得 SHAP／LIME／XAI 是模型解釋方法，原理與實作細節為進階。']
  },
  '3-1': {
    source:'人工智慧應用 2｜PDF 2–4 頁',
    red:['Training set（observed）、Testing set（unobserved）；No Free Lunch rule；Validation set 的「模型選擇」。'],
    remember:['Training 訓練參數、Validation 選模型／超參數、Test 最終檢驗泛化。','No Free Lunch：沒有單一演算法在所有任務都最優。'],
    understand:['為何訓練與測試資料分布應有關聯，及為何測試集不能反覆用來挑模型。','能判斷 ANN 權重、網路結構等分別應在哪個資料集決定。']
  },
  '3-2': {
    source:'人工智慧應用 2｜PDF 5 頁；MIS Lab 1｜PDF 23 頁',
    marked:['第 5 頁以綠色分割圖展示 Cross Validation；Lab 1 第 23 頁模型優化列為常見方法。'],
    remember:['k-fold：將開發資料分 k 份，k−1 份訓練、1 份驗證，輪流 k 次，再取平均。','測試集另外保留作最終評估。'],
    understand:['能算出各折訓練筆數、驗證筆數及平均分數。','理解樣本量少時使用交叉驗證的原因與資料洩漏風險。']
  },
  '3-3': {
    source:'人工智慧應用 2｜PDF 9–10 頁',
    red:['Supervised、Unsupervised；E-out 與 testing set；第 10 頁深紅色標題 Under-fitting VS. Over-fitting。'],
    marked:['第 9 頁誤差公式與 E-out 上界使用紅框；第 10 頁以紅色箭頭指向欠擬合／過擬合區，並呈現訓練及測試誤差曲線。'],
    remember:['E-in＝訓練誤差，E-out＝未見資料／測試誤差。','Under-fitting：訓練、測試表現都差；Over-fitting：訓練很好、測試較差。','能看曲線判斷模型複雜度過低或過高。'],
    understand:['欠擬合可合理提升複雜度；過擬合可控制複雜度、剪枝、增加有效資料。','理解公式揭示樣本量與模型複雜度的影響，VC 上界的完整數學推導為進階。']
  },
  '3-4': {
    source:'人工智慧應用 2｜PDF 6、11–12 頁',
    red:['Learning Algorithms 用來找出知識結構並擷取有用資訊；Outlier。','影響表現的四項：Types of training、background knowledge、type of feedback、learning algorithms。'],
    marked:['Outlier 投影片以紅點標出特殊觀測值；Performance 頁另列 Modeling、Optimization 兩因素。'],
    remember:['Outlier（離群值）：與其他觀測明顯不同的資料。','影響表現的四項因素與 Modeling／Optimization 兩個重要面向。'],
    understand:['離群值可能是資料錯誤或真實特殊事件，先查原因再選擇保留、修正或移除。','能依情境判斷資料品質、模型選擇及最佳化如何影響表現。']
  },
  '3-5': {
    source:'人工智慧應用 2｜PDF 13–14 頁；MIS Lab 1｜PDF 3、24–25 頁',
    red:['Evaluation 頁特別用紅字列出 Accuracy、Precision and Recall、Squared error。'],
    marked:['第 14 頁紅綠混淆矩陣與 Precision、Recall、Accuracy 公式；Lab 1 第 24 頁另列 F1、ROC-AUC 與矩陣。'],
    remember:['TP、TN、FP、FN 與 Type I（FP）、Type II（FN）的意思。','Accuracy、Precision、Recall、F1 的分母與公式，尤其 Precision vs Recall。','F1 為調和平均；ROC-AUC 是 ROC 曲線下面積；Squared error 是平方誤差。'],
    understand:['類別不平衡下 Accuracy 為何可能很高但漏判嚴重。','依 FP／FN 成本選評估指標，並理解 F1 沒有統一的及格線。','Likelihood、Entropy、K-L divergence 等其餘評估名稱了解用途即可。']
  },
  '4-1': {
    source:'人工智慧應用 2｜PDF 18–21 頁',
    marked:['第 19 頁圖片對照 Classification、Classification + Localization、Object Detection、Instance Segmentation、Image Generation；紅色 CAT 是圖中的分類標籤。','第 20–21 頁用 YOLOv12 示範即時物件偵測。'],
    remember:['Classification（整張圖類別）、Localization（主要物件位置）、Object Detection（多物件類別＋位置）、Instance Segmentation（逐個物件輪廓）。','Image Generation＝產生新圖像；YOLO＝即時物件偵測。'],
    understand:['能根據是否需要整張圖類別、位置框或像素遮罩，選擇適合任務。','理解語意分割與實例分割的差異；不必背 YOLOv12 的效能數字及架構參數。']
  },
  '4-2': {
    source:'人工智慧應用 2｜PDF 23–25、31 頁',
    marked:['第 25 頁黃色星形特別凸顯 Attention、Transformer；黃色方框提示將詞轉成向量並比較向量相似程度。','第 31 頁再次以黃色星形標示 Transformer。'],
    remember:['NER、Sentiment Analysis、POS Tagging 的用途與 NLP 常見歧義。','三階段、代表模型及固定詞向量（Word2Vec／GloVe）與語境向量（ELMo／BERT／GPT）差異。','Attention＝注意力機制；Transformer＝以注意力為核心的模型架構。'],
    understand:['能解釋同一個詞為何在不同語境有不同表示。','LSTM／GRU、Seq2Seq 與 Self-Attention 的用途；內部矩陣運算及 Q／K／V 為進階細節。']
  },
  '4-3': {
    source:'人工智慧應用 2｜PDF 27–29 頁',
    red:['第 27 頁三階段：分辨／預測、創造／生成、行動／代理，以及由告訴答案到完成任務。','GAN 為生成式影像模型的重要里程碑；第 29 頁 LLM、Diffusion、VLM／Agent 三列均為紅字，含代表模型及特色。'],
    remember:['Discriminative AI（分類／預測）、Generative AI（生成內容）、Agentic AI（規劃、工具、行動）。','GAN＝Generator 與 Discriminator；Transformer → BERT／GPT。','LLM → GPT／LLaMA；Diffusion → Stable Diffusion／Imagen；VLM／Agent → 多模態、代理。'],
    understand:['能從具體情境分辨預測、生成與代理，並理解 GAN 兩個網路的對抗機制。','各時期年份、模型最近版本及廠牌為發展背景，辨認代表技術即可。']
  },
  '4-4': {
    source:'人工智慧應用 2｜PDF 30–37 頁',
    red:['文字接龍、巨量參數與文字資料、AI Hallucinations（AI 幻覺）。','第 32–37 頁另以紅字／紅圈標出部分新版本名稱與比較日期，屬模型發展背景。'],
    marked:['第 31 頁黃色星形標示 Transformer；第 34–37 頁多個比較圖以紅圈標出模型。'],
    remember:['LLM 透過巨量資料預訓練，依上下文預測下一個 token。','ICL＝在上下文給範例；RLHF＝從人類回饋調整模型；Hallucination＝看似合理卻錯誤的生成。','GPT、BERT 所屬的 Transformer 架構。'],
    understand:['能區分 ICL、Fine-tuning、RLHF 及幻覺查核方式。','比較圖反映模型能力、速度與成本會變動；版本、榜單排名與價格理解趨勢即可。']
  },
  '4-5': {
    source:'人工智慧應用 2｜PDF 38 頁；人工智慧應用 3｜PDF 10–13 頁',
    red:['會提供背景、設計流程、驗證結果、管理 AI 員工；定義目標、評估成效、團隊協作、跨領域。','Prompt Engineering、Context Engineering、Harness Engineering；指令設計、資訊環境設計、AI 工作制度設計。'],
    remember:['Prompt＝指令設計；Context＝資訊環境設計；Harness＝工作制度設計。','Agent＝Model＋Harness；Plan → Act → Check → Revise。','人負責設定目標、驗證結果、監督及決策。'],
    understand:['比較只加提示、補充政策背景、增加工具或檢查流程，分別屬哪一層。','RAG、log、trace 等可作為 Context／Harness 的實作例子，理解用途即可。']
  },
  '5-1': {
    source:'人工智慧應用 3｜PDF 3 頁',
    red:['Chat → Act；AI Agent 是能自主執行任務的 AI 系統；Agentic AI 為設計哲學、能力框架與環境。'],
    remember:['AI Agent＝自主執行任務的具體系統；Agentic AI＝相應設計理念及能力框架。','四個基本功能：Goal、Planning、Action、Reflection & Self-correction。'],
    understand:['聊天機器人回答問題，代理系統可規劃、呼叫工具、完成任務與修正。','找資料、比價、安排出差等案例掌握區別即可。']
  },
  '5-2': {
    source:'人工智慧應用 3｜PDF 4、13 頁',
    red:['五項元件名稱全以紅字列出：Brain、Tools、Memory、Planning／Reasoning／Loop、Perception。'],
    marked:['第 4 頁以代理元件框圖標示模型、工具、記憶及推理；第 13 頁工作制度圖補足循環與回饋。'],
    remember:['五大元件的中英文與功能；短期記憶 vs 長期記憶。','Plan → Act → Reflect → Loop，以及 Agent＝Model＋Harness。'],
    understand:['依代理失誤情境判斷缺少哪個元件，例如忘記偏好、缺乏檢查、無法讀取環境。','ReAct 的操作邏輯與實際工具、資料庫種類理解即可。']
  },
  '5-3': {
    source:'人工智慧應用 3｜PDF 5 頁',
    marked:['整頁比較八類 Agent 框架、代表工具與核心概念。'],
    remember:['八類及用途：Tool-calling、Graph／Workflow、Role-based Multi-Agent、Agentic RAG、Low-code、Cloud Managed、Personal／Always-on、Coding。','常見代表配對：LangGraph＝圖形流程；CrewAI＝多角色；Dify／n8n＝低程式碼；OpenClaw＝常駐個人助理。'],
    understand:['根據需要工具呼叫、審批流程、角色分工、文件檢索或視覺化建置，選擇框架。','其餘廠牌、SDK 與完整框架清單認得大方向即可。']
  },
  '5-4': {
    source:'人工智慧應用 3｜PDF 6–8 頁',
    red:['OpenClaw 的介面、能動手、長期記憶、Skill、資安；人機協作的自主夥伴、多代理、Manager、自動化及自然語言控制。'],
    marked:['第 7 頁以三幅流程圖比較 Embedding、Copilot、Agent 模式。'],
    remember:['OpenClaw＝自主代理框架／介面，可串接 LLM；Skill、Heartbeat、Cronjob、Subagent 與長期記憶。','Embedding 嵌入工具、Copilot 全程協作、Agent 自主執行。','Multi-Agent Systems、人由 Operator 轉向 Manager。'],
    understand:['為何簡報建議隔離專用電腦：代理可存取檔案及操作系統。','理解不同人機協作模式與工作分配；技能數量及通訊軟體清單屬例子。']
  },
  '5-5': {
    source:'人工智慧應用 3｜PDF 9 頁；人工智慧應用 2｜PDF 38 頁',
    red:['穩定性與可靠性、任務可能失敗、幻覺、責任歸屬；資安隱私與倫理、安全控管、Responsible AI；成本高昂。'],
    remember:['企業部署三大風險：穩定／可靠、資安／隱私／倫理、成本。','懂得責任歸屬、權限控制、人工審核（Human-in-the-loop）與結果驗證的目的。'],
    understand:['依敏感資料、外部指令、退款或錯誤行動情境選擇控制方式。','最小權限、Prompt Injection 等是風險實作延伸，理解原理及案例即可；成本倍數屬說明。']
  },
  '6-1': {
    source:'MIS Lab 1｜PDF 2–3、6–13 頁',
    marked:['作業說明要求檢查筆數、型態、缺失與流失類別比例；第 13 頁資料觀察示範 df.info、describe、nunique。'],
    remember:['NumPy＝數值／陣列；Pandas＝表格資料；scikit-learn＝模型與前處理；Matplotlib／Seaborn＝視覺化。','df.info()、head()、describe()、nunique()、isnull().sum() 的用途。','流失率＝流失人數／總人數；以多數類作為簡易基準。'],
    understand:['Series 與 DataFrame 的資料型態、兩種資料匯入方法及基本探索流程。','資料來源網址、套件作者與企鵝各變數細節屬實作背景。']
  },
  '6-2': {
    source:'MIS Lab 1｜PDF 3、14–15 頁',
    marked:['第 14–15 頁灰色提示框列缺失值的刪除／補值方法；作業明確要求 TotalCharges 轉為數值再補缺失值。'],
    remember:['isnull().sum() 檢查缺失；pd.to_numeric(errors="coerce") 無法轉換的值會成為 NaN。','刪除或補值依資料缺失比例、型態與原因判斷；數值型常用平均數、中位數、眾數等。'],
    understand:['為何空白字串可能沒有被 isnull() 找到、為何 tenure＝0 時補 TotalCharges＝0 合理。','理解如何檢查轉型後缺失及避免測試資料洩漏。']
  },
  '6-3': {
    source:'MIS Lab 1｜PDF 16–18 頁',
    marked:['第 16 頁獨立公式框標示 Z-score、Min-Max；第 17 頁色塊列三種編碼；第 18 頁並列三大特徵選取方法。'],
    remember:['Standardization：平均 0、標準差 1，Z＝(x−μ)/σ；Min-Max：縮放至 0–1，(x−min)/(max−min)。','Label、Frequency、One-hot Encoding 的輸出與適用情境。','Filter、Wrapper、Embedded；Wrapper 的 Forward、Backward、RFE。'],
    understand:['能解釋整數編碼的假順序問題、One-hot 維度增加及何時需要縮放。','Filter 快、Wrapper 反覆建模、Embedded 隨訓練選取；Lasso、Ridge、Elastic Net 的差異理解即可。']
  },
  '6-4': {
    source:'MIS Lab 1｜PDF 19–21 頁',
    marked:['第 21 頁黃色星號及 Training Set 箭頭特別強調「先切分測試、訓練集，再針對訓練集重採樣」。'],
    remember:['Training／Validation／Testing 的功能；stratify 維持類別比率。','Oversampling 增加少數類、Undersampling 減少多數類、SMOTE 合成少數類樣本。','先切割，再只對訓練集及各訓練折重採樣。'],
    understand:['為何測試集要保留原始分布，以及切割前重採樣的資料洩漏問題。','80/20、70/30 是常用示例，依資料量決定；ENN 認得其為欠採樣方法即可。']
  },
  '6-5': {
    source:'MIS Lab 1｜PDF 22–25 頁；人工智慧應用 2｜PDF 4–5、13 頁',
    marked:['Lab 1 第 23 頁註明測試集僅用於最終評估；第 24–25 頁展示分類／迴歸指標及公式。'],
    remember:['Grid Search＝窮舉組合；Random Search＝隨機抽組合；Cross Validation＝交替訓練與驗證。','Pipeline 讓前處理與模型在各訓練折內正確執行；GridSearchCV 用來比較超參數。','分類指標 Accuracy、Precision、Recall、F1、ROC-AUC；迴歸指標 MAE、MAPE、MSE、RMSE、R²。'],
    understand:['為何測試集只作最終評估；能依輸出為類別或連續值選擇評估指標。','理解 MAE／MSE／RMSE 的誤差意義，R² 表示解釋變異；不必背所有套件的匯入語句。']
  },
  '6-6': {
    source:'MIS Lab 1｜PDF 3–4、24 頁',
    red:['作業規格以紅字標出 hw1_predictions.csv 與輸出欄位 customerID、predicted_churn、churn_probability。'],
    marked:['作業說明明列商業分析：為何找出流失客戶要關注 Recall，並討論 FP、FN 代價。'],
    remember:['流失預測正類定義、Recall 與 Precision 的含意；FP＝多花挽留資源、FN＝漏掉流失風險。','HW1 輸出三欄：customerID、predicted_churn、churn_probability。'],
    understand:['用混淆矩陣解讀正式模型 Recall 約 0.783、Precision 約 0.514、F1 約 0.621，與其他基準比較。','能解釋為何高 Accuracy 的模型未必符合挽留目標；實際分數與特徵重要度為 HW1 範例。']
  },
  '7-1': {
    source:'MIS Lab 2｜PDF 3–5、17 頁',
    red:['第 3 頁以紅字區別「範例資料」與「作業資料」，後者依 Lab1 輸出及 customerID 連接客戶留言。'],
    marked:['第 3 頁以兩個資料源對照與範例圖說明依 customerID 合併；第 4–5 頁藍色提示框列分組統計方法。'],
    remember:['customerID 是 Lab1、Lab2 對齊的共同鍵；確認重複、缺失及配對筆數。','value_counts()＝類別筆數；groupby()＝分組；get_group()＝取特定群組；groupby()[欄位].mean()＝分組平均。'],
    understand:['能依題目寫出或辨認合併、分組後計數／平均的語法。','理解 inner／left join 與重複 ID 如何影響分析，掌握流程即可。']
  },
  '7-2': {
    source:'MIS Lab 2｜PDF 6–10、15、17 頁',
    marked:['第 6–10 頁以實際圖表對照 Matplotlib、Seaborn 的不同圖種與參數。'],
    remember:['折線圖看趨勢、散佈圖看變數關係、直方圖看分布、長條圖比較類別。','plt.subplot(r,c,i)：排列與第 i 張；hue＝色彩分組；style、size、alpha、bins、kde 的用途。'],
    understand:['依管理問題選圖，正確標示圖名、座標軸、圖例及樣本數。','顏色名稱、調色盤組合、精確參數值與完整畫圖程式理解即可。']
  },
  '7-3': {
    source:'MIS Lab 2｜PDF 11–13、15–18 頁',
    marked:['第 11 頁表格將 Request、Response、API Key 與服務處理串成流程；第 13 頁示範 Colab Secrets。'],
    remember:['API（Application Programming Interface）：程式與服務交換資料的介面；Request、Response、API Key 的功能。','API 金鑰用以驗證權限，應透過安全儲存機制使用。'],
    understand:['理解批次分類流程、速率限制、重試、進度儲存及輸出 JSON 檢核。','GroqCloud 註冊操作、免費配額及 API 參數為實作背景，掌握概念即可。']
  },
  '7-4': {
    source:'MIS Lab 2｜PDF 14、17–18 頁',
    red:['作業輸出規格：customerID、predicted_issue、customer_need。'],
    marked:['第 14 頁以圖解提示角色、任務、背景、範例、格式及清晰、具體、反覆實驗；第 17 頁明列五類與摘要規則。'],
    remember:['C1 價格與帳單、C2 網路品質、C3 客服服務、C4 合約與續約、C5 其他服務。','每則留言按主要訴求選一類；customer_need 依原文擷取需求、不可增加未提供的資訊。','輸出三欄及 Prompt 的角色、任務、背景、範例、格式。'],
    understand:['能處理同時提及多個問題的留言，分辨背景與主要訴求。','理解為何需驗證類別碼、非空需求及原文一致性。']
  },
  '7-5': {
    source:'MIS Lab 2｜PDF 17–18 頁；人工智慧應用 2｜PDF 13–14 頁',
    red:['Lab 2 第 18 頁用紅字提示作業的 LLM 分類品質加分項；它是作業評量項目。'],
    marked:['第 17 頁明確要求商業分析時說明合成資料與 LLM 分類結果的限制。'],
    remember:['Accuracy、Precision、Recall、Confusion Matrix 的意義；Macro-F1 為各類 F1 等權平均（本站評估延伸）。','合成資料與 LLM 自動分類有代表性與正確性限制。'],
    understand:['何以整體 Accuracy 會掩蓋少數類錯誤；可用各類 Recall 與 Macro-F1 補充。','小樣本、分類品質良好不能直接推及所有真實客戶；理解如何做人工查核及接續改善規則。']
  },
  '8-1': {
    source:'MIS Lab 3｜PDF 3–6 頁；MIS Lab 2｜PDF 14 頁',
    marked:['第 3 頁紅色箭頭強調 Prompt Engineering 的 Design → Test → Evaluate → Refine；第 4 頁深藍色 LAB 3 FOCUS 指向補足背景、限制及輸出要求。'],
    remember:['Prompt 的角色、任務、背景、範例、格式；Clarity、Specificity、Structure。','Zero-shot＝無範例；Few-shot＝少量範例；Chain-of-Thought＝多步推理引導。','Design → Test → Evaluate → Refine。'],
    understand:['比較改寫前後的提示缺口，理解為何具體的對象、資源限制及成果要求更可查核。','活動案例的人數、預算與 KPI 數值是示範，能看出改進原則即可。']
  },
  '8-2': {
    source:'MIS Lab 3｜PDF 7–9 頁',
    marked:['第 7 頁底部深藍色公式條：共用角色設定＋回答規範＋輸出結構＋行為限制；第 8 頁比較 System／User 指令衝突；第 9 頁底部提示 role 與 messages 功能。'],
    remember:['System Prompt 四要素：Role、Response Rules、Output Structure、Constraints。','System、User、Assistant 三種 Message Roles；每則訊息含 role 與 content。','指令衝突時 System 的優先級高於 User。'],
    understand:['能判斷限制、回答格式、角色分別應放在哪個部分。','理解模型仍可能不遵守指令，所以輸出需驗證；多輪 messages 可保留先前對話。']
  },
  '8-3': {
    source:'MIS Lab 3｜PDF 14–15 頁（另參考 18 頁）',
    red:['第 15 頁以深紅字標出未去重的錯誤結論：80 位、106.7%，以及錯把上午與下午人次當獨立客群。'],
    marked:['第 14 頁的深藍重點列示 Python 整理統計、Context 提供依據、LLM 解讀與建議；第 15 頁兩欄比較整理前後。'],
    remember:['Data → Python 清理／對齊／統計 → Context → LLM 解讀；Python 負責精確數字。','人次不等於人數；交叉客群須依共同條件統計。'],
    understand:['範例 75 報名、80 人次、12 重複，實到 68，出席率 68÷75≈90.7%；會用同類數據重算。','理解為何原始錯誤資料產生錯誤的決策，並能選擇加入 Context 的正確統計。']
  },
  '8-4': {
    source:'MIS Lab 3｜PDF 10–13 頁',
    marked:['第 12 頁底部淺藍提示特別比較 fn=to_upper 與 fn=to_upper()；第 13 頁深藍提示 .click() 連接 Python 才形成互動工具。'],
    remember:['Gradio＝將 Python 功能做成互動介面。六元件：Textbox、Dropdown、Button、Markdown、Dataframe、Slider。','click(fn=函式本身, inputs=輸入元件, outputs=輸出元件)；函式有括號會立即嘗試執行。','事件順序：點擊 → inputs → fn → return → outputs。'],
    understand:['能根據輸入、選項、按鈕、表格、滑桿或輸出需求選元件。','label、choices、value、headers、step 等常見參數認得用途即可；完整 UI 程式及部署細節為實作。']
  },
  '8-5': {
    source:'MIS Lab 3｜PDF 16–19 頁；MIS 實作與期末專題｜PDF 3 頁',
    red:['HW3 第 18 頁以深紅字要求使用自己同一批資料，不可重新抽樣、用他人成果或替代資料。'],
    marked:['作業說明列出 A、B、C 的資料與 Prompt 控制；課程目標列比較三模式與策略品質。'],
    remember:['A＝HW1 資料＋P1；B＝HW1＋HW2 抱怨資料＋相同 P1；C＝B 資料＋改良 P2。','A→B 比資料影響；B→C 比 Prompt 影響；保持其他條件一致。'],
    understand:['能辨識混淆變因：同時改資料和提示會難以判斷改善來源。','策略的目標客群、證據、執行方案、KPI、試辦的用途；同一批 250 筆為 HW3 實作要求。']
  },
  '8-6': {
    source:'MIS Lab 3｜PDF 14–19 頁；人工智慧應用 2｜PDF 30、38 頁',
    red:['AI 講義第 30 頁紅字 AI Hallucinations，第 38 頁紅字「驗證結果」；Lab 3 第 15 頁深紅列出錯誤出席率與錯誤客群分析。'],
    marked:['Lab 3 第 16 頁以 Evidence Check 作為課程目標；第 18–19 頁明列使用 Pandas 查核 AI 實際生成結果（作業至少三項）。'],
    remember:['Evidence Check＝將 AI 主張與可查證的原始資料、Pandas 統計核對。','生成前提供可信 Context；生成後查核實際輸出；相關性不等於因果。'],
    understand:['會查核單一條件與交叉條件人數，確認數字、解釋及管理策略是否有證據。','FAIL 應修正主張或明列未知與假設；試辦、對照與 KPI 用於進一步驗證管理成效。']
  }
};
