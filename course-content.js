/* Ordered lesson notes. Topic order is the teaching order; each topic has one purpose. */
(() => {
const topic=(title,level,html,options={})=>({title,level,html,...options});
const frames={
  1:{question:'AI 為什麼能改善管理決策？',lead:'從管理科學要解決的問題出發，理解資料驅動如何把原始資料變成能支援決策的知識，最後看這個轉變對人的工作造成什麼影響。',path:['管理問題與 AI','規則如何形成','資料如何成為決策','人如何因應'],roles:['先確定管理的目標與 AI 的角色','比較人寫規則、模型學規則','理解資料升值的五個層級','應用到工作與人才需求']},
  2:{question:'一個機器學習模型是怎麼建立的？',lead:'先釐清 AI、ML、DL 的範圍，掌握模型學習的基本框架，再用任務類型選擇學習方式與架構，最後放進完整資料分析流程。',path:['AI／ML／DL 的範圍','模型如何學習','選擇學習類型','選擇模型架構','串成九步驟'],roles:['了解技術發展和包含關係','掌握輸入、函數、輸出與學習步驟','依標籤和目標決定學習類型','依資料與任務辨認深度架構','把模型放回完整專案流程']},
  3:{question:'如何知道模型真的學得好？',lead:'先把訓練與評估資料隔開，再透過交叉驗證選模型；接著分析誤差和資料品質，最後用合適的指標衡量表現。',path:['資料集分工','交叉驗證','誤差與複雜度','資料與學習品質','評估指標'],roles:['建立公平的評估方法','在開發資料中穩定選模','診斷欠擬合及過擬合','理解離群值及學習因素','計算混淆矩陣與管理決策指標']},
  4:{question:'AI 如何看、讀、生成並加入工作流程？',lead:'先從影像和語言兩種資料理解 AI 任務，再看預測、生成、代理的能力演進，深入 LLM 如何產生內容，最後學會設計可靠的使用環境。',path:['影像任務','語言與語境','能力三階段','LLM','指令、資訊與制度'],roles:['辨認每種影像任務的輸出','從 NLP 難點理解詞向量及注意力','認識判別、生成和代理能力','掌握語言生成、訓練及幻覺','學會 Prompt、Context、Harness 的差異']},
  5:{question:'如何讓 AI 自主工作的同時仍能被管理？',lead:'先理解 Agent 是什麼，再拆解它的元件、選擇框架，接著用 OpenClaw 與協作模式看實際運作，最後討論部署風險與人的監督責任。',path:['Chat → Act','五大元件','框架選擇','人機協作','風險與治理'],roles:['區分設計理念與可執行代理','認識模型、工具、記憶、規劃、感知','按需求選 Agent 框架','從 OpenClaw 理解工作分工','判斷何時要驗證及限制權限']},
  6:{question:'如何從電信客戶資料預測流失？',lead:'Predict：先觀察資料與標籤，再清理及建立可用特徵，正確切割和處理不平衡，完成建模評估，最後把預測轉成挽留客戶的業務決策。',path:['認識資料','缺失與轉型','建立特徵','分割資料','訓練評估','業務解讀'],roles:['確認欄位、型態與流失比例','處理 TotalCharges 與缺失值','編碼、縮放及選取特徵','維持獨立測試並處理不平衡','評估模型與選超參數','以成本、Recall 及 F1 解讀模型']},
  7:{question:'如何知道客戶為什麼抱怨？',lead:'Explain：先把客戶資料與留言依 ID 對齊，做分組與視覺化；再理解 LLM 分類流程及 Prompt，最後查驗分類品質、解讀需求與限制。',path:['合併與統計','圖表','API 概念','留言分類','品質評估'],roles:['建立一致的客戶資料與統計','依問題選擇視覺化方法','認識程式如何交換請求與結果','制定五類標準與擷取客戶需求','檢查分類品質及資料代表性']},
  8:{question:'如何把分析結果變成可信的留存策略？',lead:'Decide：設計可檢查的指令與訊息角色，準備正確的 Context，透過互動介面比較三種實驗條件，最後用 Evidence Check 與 KPI 完成管理決策。',path:['設計 Prompt','設定規範','準備資料依據','互動介面','A／B／C 比較','證據查核'],roles:['讓任務具體、可測試與優化','理解共用規則及當次需求','先計算、再提供正確 Context','理解 Python 與 Gradio 的事件連接','控制變因判斷改善來源','用統計查核主張及制定策略']}
};
const lessons={
'1-1':{lead:'企業要在成本、人力、時間等限制下做決定。先知道管理科學追求什麼，再理解 AI 如何擴充資料及模型能力。',steps:[
 topic('管理科學的目的：在限制下最佳化決策','must',`<p>管理科學（Management Science）利用數學與科學方法解決企業與組織的決策問題；透過定量分析達成最佳化（Optimization）、有效分配資源、提升效率與績效。它涉及決策科學、數量分析、模型建構與跨領域應用。商業智慧（Business Intelligence, BI）則運用資料和分析工具支援管理決策。</p><p>例如超市決定補貨數量，需要在預算、庫存空間與缺貨風險等限制下找最合適的方案。</p>`,{mark:'紅字｜數學和科學、最佳化（AI 1，第2頁）'}),
 topic('AI 帶來的改變：增加可用資訊與決策方法','must',`<table><thead><tr><th>過去：模型／規則驅動</th><th>現在：資料驅動</th></tr></thead><tbody><tr><td>傳統數學模型、統計、計算工具，先由人設定規則</td><td>AI、大數據、智慧資料分析，從資料找出規律</td></tr></tbody></table><p>非結構化資料（Unstructured Data）如文字、圖片、影音，不是表格形式。AI 可處理這些資料，因此管理決策能利用更多資訊，例如從客服留言辨識需求，再與銷售或流失資料整合。下一節比較兩種驅動方式的工作流程。</p>`,{mark:'紅字｜模型驅動、資料驅動、非結構化資料、多元資料（第2–3頁）'}),
 topic('將 AI 模型用於管理決策的三步','must',`<div class="flow"><div><b>Learning Knowledge</b><br>從資料學知識</div><b>→</b><div><b>Deploying Application</b><br>以 AI 演算法部署應用</div><b>→</b><div><b>Evaluating Effectiveness</b><br>評估管理決策成效</div></div><p>以補貨為例，先從歷史銷售預測需求，再整合到進貨系統，最後檢查缺貨率、庫存成本和營運績效。模型準確只是中間結果，管理成效才是決策目的。因此管理與決策知識、人工智慧方法兩者都要懂；可結合生成式 AI 與其他 AI 模型。</p>`,{mark:'紅字｜Learning、Knowledge、Application、Effectiveness、Management Decisions（第3頁）'})]},
'1-2':{lead:'上一節知道 AI 可以從資料幫助管理。這一節要掌握最核心的差別：形成規則的方式。',steps:[
 topic('模型驅動：人先定義規則','must',`<p>Traditional Programming（Model-driven／Rule-based）：將<strong>資料＋程式</strong>輸入電腦，得到輸出。規則由人事先建構。例如人工決定信用卡金額大於某門檻就警示，電腦依此規則執行。</p>`,{mark:'深紅標題｜Traditional Programming（AI 1，第24頁）'}),
 topic('資料驅動：用資料學出規則','must',`<p>Machine Learning（Data-driven）：監督式訓練時提供<strong>資料＋已知輸出（標籤）</strong>，電腦從中學出模型。部署後，再把新的資料輸入模型以取得預測。例如使用歷史刷卡紀錄與盜刷標籤訓練分類器。</p>`,{mark:'深紅標題｜Machine Learning（第24頁）',figure:true}),
 topic('為什麼改變解題方式？','understand',`<p>傳統方式依賴人能寫出完整規則，較適合邏輯清楚的問題；影像、語言等複雜任務的規則難手寫，因而以資料學習。講義用 faster computers／come up（想出答案）對照 MORE data／find（找出答案）。福爾摩斯圖也是以證據找規律的比喻。</p><p>歷史規律可能隨情境改變，因此資料品質、代表性和分布一致性相當重要。</p>`,{mark:'紅字｜faster、come up、MORE、find（第25頁）'})]},
'1-3':{lead:'資料驅動並不是只把資料堆得更多。資料必須逐步整理成資訊、找出規律，最後才能支援判斷。',steps:[
 topic('五個層次與順序','must',`<table><thead><tr><th>層次（由低到高）</th><th>意思</th><th>客服留言例子</th></tr></thead><tbody><tr><td>Signal 訊號</td><td>感測到的原始現象</td><td>客服錄音的聲音波形</td></tr><tr><td>Data 資料</td><td>被記錄的原始觀測</td><td>逐通電話及留言</td></tr><tr><td>Information 資訊</td><td>整理後具意義的結果</td><td>網路問題占16%、服務問題占19%</td></tr><tr><td>Knowledge 知識</td><td>能解釋或預測的規律</td><td>部分抱怨客群流失率較高</td></tr><tr><td>Wisdom 智慧</td><td>用知識與情境做合理決策</td><td>依成本與預算制定挽留策略</td></tr></tbody></table>`,{mark:'紅色箭頭｜Signal → Data → Information → Knowledge → Wisdom（AI 1，第4頁）'}),
 topic('如何判斷相鄰層次？','understand',`<p>資料回答「記錄了什麼」；資訊回答「整理後發現什麼」；知識回答「哪些規律能解釋或預測」；智慧回答「現在應該採取什麼行動」。例如顧客流失比例是一項資訊，發現長期的風險特徵是知識，依據證據與限制選擇促銷策略則是智慧。</p><p>從知識走向智慧還需要管理者的目標、倫理及限制，這也引出人類在 AI 時代的角色。</p>`) ]},
'1-4':{lead:'當越多資料分析與重複任務可由 AI 完成，管理者與工作者需要改變工作分工。先看實際影響，再看不同職位的能力需求。',steps:[
 topic('實際的 AI 使用與自動化：Observed Exposure','must',`<p>觀測暴露度（Observed Exposure）在講義的研究中結合 Claude 實際使用資料，衡量現實職場中哪些職業任務已被 AI 自動化執行。它聚焦實際使用，而理論暴露度聚焦 AI 可能做到的任務。</p><p>講義第5–6頁引用 Amazon 2025年11月大規模裁員約3萬人的新聞、Microsoft 2026年10月對約6萬名員工提出自願離職方案（全球27%人力）的報導，並展示不同職業暴露情形。這些是講義中的新聞案例及時間點，重點是理解工作需求變化。</p>`,{mark:'圖解｜第7頁觀測暴露度的職業分布（AI 1）'}),
 topic('初階工作者：從重複任務轉向高價值能力','must',`<p>AI 擅長規律性、標準化、重複性任務；資料輸入、行政、初階分析、客服或例行程式等需求因此可能改變。</p><ul><li>跨領域：結合商業與技術，懂資料、工具及問題情境。</li><li>創造力與溝通表達：產出新想法並理解人際需求。</li><li>使用 AI 輔助工具：把 AI 當工作助理。</li><li>持續學習（Lifelong Learning）：隨技術及職能快速更新。</li></ul>`,{mark:'紅字｜規律、標準、重複任務；跨領域、創造力、溝通、AI工具、持續學習（第9–10頁）'}),
 topic('中高階工作者：將 AI 納入決策及管理','must',`<p>AI 能協助決策分析、預測、報告製作；人仍須負責策略判斷、決策倫理與團隊管理。主要能力包括 AI 策略應用、資料素養及決策思維、領導與變革、人機協作、道德及責任（Responsible AI）。</p><p>對應能力如定義問題、理解輸出及限制、驗證結果、衡量成效，並帶領團隊運用 AI。</p>`,{mark:'紅字｜策略判斷、決策倫理、資料素養、領導、Responsible AI（第11頁）'}),
 topic('未來的分工與競爭力','understand',`<p>講義強調高階 AI 策略思考與整合職能的重要性；同一個人的成本可能獲得團隊效率。工作者應學會與 AI 協作，發展創新、跨域、溝通和管理能力。AI 2 第38頁亦提示 80/20 法則、強者越強、白領工作變化及隱私、安全與責任等議題。</p><p>判題時問：此情境的核心是容易被標準化的執行工作，還是需要設定目標、權衡、驗證、承擔責任的管理工作？</p>`,{mark:'紅字｜AI 策略思考、整合職能、與 AI 協作（第12頁；AI 2第38頁）'})]},
'2-1':{lead:'第一單元談到 AI 演進管理方法。這裡先把 AI、ML、DL 放進同一個框架，才不會把不同年代的技術混在一起。',steps:[
 topic('AI、ML、DL 的包含關係','must',`<p>Artificial Intelligence（AI，人工智慧）是讓機器展現智慧的廣泛領域，包含規則式系統與學習方法。Machine Learning（ML，機器學習）由資料學規律；Deep Learning（DL，深度學習）使用多層神經網路學習不同層次的特徵。</p><p><b>AI 包含 ML，ML 包含 DL。</b> 1956 Dartmouth Workshop 是 AI 領域的重要起點；課堂以 Belief（信念）、Desire（欲望）、Intention（意圖）指向 Goal（目標）的概念說明機器智慧與解決問題的目的。</p>`,{mark:'圖解｜AI ⊃ ML ⊃ DL（AI 1，第14–15頁）',figure:true}),
 topic('三波浪潮：規則、知識、資料','must',`<table><thead><tr><th>浪潮（講義分期）</th><th>核心思路</th><th>代表與來源</th></tr></thead><tbody><tr><td>第一波（1950–1970）Logic Reasoning</td><td>把人的思考邏輯放進電腦</td><td>Prolog；專家寫決策邏輯</td></tr><tr><td>第二波（1980–1990）Knowledge Representation</td><td>把專家知識及經驗規則放進電腦</td><td>Expert System</td></tr><tr><td>第三波（2010–）Machine Learning</td><td>從大量歷史資料學規律</td><td>ML／DL；人提供資料</td></tr></tbody></table><p>第一、二波間與第二、三波間各有一次 AI 寒冬（AI Winter），代表技術期待超過當時可達成效果而降溫。</p>`,{mark:'紅字｜Logic Reasoning、Knowledge Representation、Machine Learning（第16頁）'}),
 topic('近代深度學習為何能發展？','understand',`<p>資料量提升、演算法進展及 GPU 平行運算提高，使多層模型可訓練。講義以 1999 年 NVIDIA GeForce 256、2006 年 Geoffrey Hinton 的深度學習研究為歷史例子，重點是理解硬體與資料的作用。</p><p>建議學習流程：Python → Machine Learning → Deep Learning → Kaggle／Practices，反覆實作而逐漸建立能力。</p>`,{mark:'紅色學習路徑｜第21頁'})]},
'2-2':{lead:'確定 ML 是從資料學規律後，接著要知道這個「規律」在數學和實作上長什麼樣子。',steps:[
 topic('建立一個預測函數：y＝f(x)','must',`<p><code>x</code> 是輸入特徵（Features），<code>f</code> 是預測函數（Prediction Function／Model），<code>y</code> 是輸出／目標，模型輸出是對 y 的預測。例如 x 為房屋坪數與屋齡，y 為價格。</p><p>Training（訓練）利用有標籤的 (x,y) 範例學得 f，使訓練誤差低；Testing（測試）固定模型，將未見過的 x 輸入，檢驗預測效果。</p>`,{mark:'紅字｜Training、labeled、Testing；藍色公式 y=f(x)（AI 1，第30頁）'}),
 topic('模型如何選出最好的函數？三步驟','must',`<div class="flow"><div>Define a set of functions<br>設定模型候選集合</div><b>→</b><div>Goodness of function<br>定義損失／評價函數</div><b>→</b><div>Pick the best function<br>最佳化選擇模型參數</div></div><p>模型可視為候選函數集合；Loss（損失）量化預測與真值的差距（例如均方誤差），Optimization（最佳化）尋找較低損失的參數。</p>`,{mark:'色塊流程圖｜Machine Learning Steps（第32–33頁）'}),
 topic('從訓練圖讀出實際流程','understand',`<p>以影像辨識為例：訓練照片 → 擷取特徵 → 搭配正確標籤 → 訓練模型。部署時：新照片及特徵 → 已學得的模型 → 預測其人物或物件。</p><p>機器學習可使用決策樹、神經網路、SVM、分群、關聯規則、貝氏網路、強化學習、基因演算法、規則式或表示學習等方法。下一節依標籤與目標決定哪一類最適合。</p>`) ]},
'2-3':{lead:'知道怎麼建模型後，必須決定「學什麼」。最直接的判斷依據是資料有沒有目標標籤，以及希望模型輸出什麼。',steps:[
 topic('四種學習類型：有沒有標籤？有沒有回饋？','must',`<table><thead><tr><th>類型</th><th>訓練訊息</th><th>目的與例子</th></tr></thead><tbody><tr><td>Supervised 監督式</td><td>輸入 x ＋ 標籤 y</td><td>預測流失類別或金額</td></tr><tr><td>Unsupervised 非監督式</td><td>只有 x，無目標標籤</td><td>分群、找購物關聯、降維</td></tr><tr><td>Semi-supervised 半監督式</td><td>少量有標籤＋大量無標籤</td><td>只標記少量影像</td></tr><tr><td>Reinforcement 強化式</td><td>行動後有獎勵／懲罰</td><td>機器人迴避障礙、下棋</td></tr></tbody></table>`,{mark:'分類圖｜Learning Map（AI 1，第22頁；AI 2，第7–8頁）'}),
 topic('監督式的兩種預測：分類與迴歸','must',`<p><b>Classification</b> 輸出離散類別（churn／non-churn，或 C1–C5）；<b>Regression</b> 輸出連續數值（房價、營收、月費）。Linear model 可用線性關係；非線性模型如決策樹、KNN、SVM（可配核函數）、神經網路可處理更複雜的邊界。Logistic Regression 雖有迴歸名稱，常用於分類。</p>`,{mark:'簡報列舉｜Classification = discrete labels；Regression = real values（AI 2，第7頁）'}),
 topic('非監督式的常見任務與學習目標','must',`<p>Clustering（分群，如 K-means）把相似個案分在一起；Association Rules 找共同出現的特徵；Dimension Reduction 降低特徵維度。Word2Vec 也可從文字中學習表示，不必人工提供分類標籤。</p><p>講義在 What are we seeking? 比較監督式著重低 E-out（未見資料誤差）與非監督式可用最小距離、量化誤差、MAP、MLE 等目標。MAP（最大後驗機率）、MLE（最大概似估計）為模型選擇或參數估計概念，詳細公式屬進階理解。</p>`,{mark:'紅字｜Supervised、Unsupervised、E-out（AI 2，第9頁）'}),
 topic('判斷情境的方法','understand',`<p>有客戶流失標籤 → 監督分類；預測客戶下月月費 → 監督迴歸；把沒有標籤的客戶分群 → 非監督；只有少數標過的影像 → 半監督；機器人依行動回饋調整策略 → 強化學習。確定任務後，下一節才選可用的架構。</p>`) ]},
'2-4':{lead:'確定學習任務及資料型態後，再決定哪種架構適合。深度學習的重要改變是讓模型同時學習特徵及預測。',steps:[
 topic('傳統 ML 與 DL 的工作流程','must',`<table><thead><tr><th>傳統機器學習</th><th>深度學習</th></tr></thead><tbody><tr><td>人先設計或提取特徵，再交由分類器或預測模型</td><td>多層網路直接從資料學習特徵及預測函數</td></tr></tbody></table><p>DL 可學複雜表示，但通常需要較大量資料、運算資源；難以完整解釋內部決策，常被稱為 Black Box（黑盒子）。</p>`,{mark:'對照圖｜Machine Learning v.s. Deep Learning、Black Box（AI 1，第20頁）'}),
 topic('六種架構按資料與用途選擇','must',`<table><thead><tr><th>架構</th><th>核心用途</th></tr></thead><tbody><tr><td>MLP 多層感知器</td><td>表格、一般分類與迴歸</td></tr><tr><td>AE／VAE 自編碼器</td><td>壓縮表示、特徵擷取、降維或異常偵測；VAE 可生成</td></tr><tr><td>CNN 卷積神經網路</td><td>擷取影像的局部空間特徵</td></tr><tr><td>RNN／LSTM 循環神經網路</td><td>文字序列、時間序列，例如股價走勢</td></tr><tr><td>GAN 生成對抗網路</td><td>生成器與判別器對抗，學習生成資料</td></tr><tr><td>Transformer</td><td>注意力機制學習序列關係，BERT／GPT</td></tr></tbody></table>`,{mark:'色塊｜Popular Deep Learning Types（AI 1，第19頁）'}),
 topic('把架構連到三大應用領域','must',`<p>Computer Vision（電腦視覺）：辨識或生成影像；Natural Language Processing（NLP）：理解及生成語言；Speech Recognition（語音辨識）：將語音轉換為可分析資訊。</p><p>影像病灶辨識選 CNN、股票時序選 RNN／LSTM、文字翻譯與摘要常採 Transformer。CNN 的濾鏡、AE 的壓縮還原、Transformer 的注意力細節，理解用途即可；第四單元將分別介紹影像與語言任務。</p>`,{mark:'圖解｜Deep Learning 三大應用（AI 1第18頁；AI 2第17頁）'})]},
'2-5':{lead:'前面已了解模型和架構，但模型只是資料分析專案的一步。現在把它放進從問題到部署的完整流程。',steps:[
 topic('完整九步驟：先準備，再建模與評估','must',`<table><thead><tr><th>步驟</th><th>要回答的問題／工作</th></tr></thead><tbody><tr><td>1 Problem Definition</td><td>研究目的、預測目標、成功指標</td></tr><tr><td>2 Data Collection</td><td>取得資料庫、問卷、API、文字、影像、爬蟲資料</td></tr><tr><td>3 EDA</td><td>描述統計、視覺化、理解分布及關聯</td></tr><tr><td>4 Preprocessing</td><td>缺失值、異常值、編碼、標準化</td></tr><tr><td>5 Feature Engineering</td><td>特徵擷取、選擇、降維</td></tr><tr><td><b>6 Modeling</b></td><td>分類、迴歸、分群、DL、LLM 等模型建立</td></tr><tr><td>7 Evaluation</td><td>Accuracy、F1、AUC、RMSE、交叉驗證</td></tr><tr><td>8 Interpretation</td><td>SHAP、LIME、XAI、視覺化、決策建議</td></tr><tr><td>9 Deployment</td><td>系統整合、部署、監控與更新</td></tr></tbody></table>`,{mark:'紅字｜第6步 Modeling 整行標示（AI 1，第27頁）',widget:'order',steps:'問題定義|資料蒐集|探索性分析|資料前處理|特徵工程|模型建立|模型評估|結果解釋|部署與監控'}),
 topic('如何確定自己正在做哪個步驟？','understand',`<p>例：流失專案第一步先定義是否要預測流失與如何衡量成功；統計合約類型分布是 EDA，把 TotalCharges 轉數值是 Preprocessing，建立決策樹是 Modeling，算 F1 是 Evaluation，以特徵重要度解讀為何高風險是 Interpretation。</p><p>SHAP、LIME 都屬模型解釋方法（XAI），理解歸屬及用途即可。完整九步是 Lab1–3 的共同框架，其中第三單元先弄清楚第7步如何公平評估模型。</p>`) ]},
'3-1':{lead:'模型建立後，必須知道它對未見資料是否有用。先把不同資料集的工作分配清楚，才能避免高估模型。',steps:[
 topic('由觀測資料學習，再測試未見資料','must',`<p>Training Set 是已觀測的資料，透過學習擷取規律；Testing Set 模擬實際使用時未觀測的資料，用來衡量模型的泛化（Generalization）。整個資料集合代表希望模型能適用的母體或實際問題。</p>`,{mark:'紅字｜Training set（observed）、Testing set（unobserved）（AI 2，第2頁）'}),
 topic('訓練／驗證／測試各自負責什麼？','must',`<table><thead><tr><th>資料集</th><th>負責事項</th><th>例子</th></tr></thead><tbody><tr><td>Training</td><td>學模型參數</td><td>神經網路權重</td></tr><tr><td>Validation</td><td>模型選擇、調超參數</td><td>樹深、網路層數</td></tr><tr><td>Test</td><td>最後一次獨立評估泛化</td><td>對新顧客預測</td></tr></tbody></table><p>調參時反覆查看測試分數會讓測試資料參與模型選擇，造成資料洩漏或樂觀偏誤。</p>`,{mark:'紅字｜Validation 的模型選擇（第4頁）',figure:true}),
 topic('No Free Lunch：為什麼要比較模型？','must',`<p>No Free Lunch Rule（沒有免費午餐定理）指出沒有一種演算法能在所有可能問題都表現最好。模型的歷史成功不保證跨不同任務及資料分布都有效。</p><p>訓練、驗證及使用情境的資料分布應合理相關；如電信企業突然更換客群，原模型的預測關係可能不適用。因此模型需依任務資料選擇，並用獨立資料檢驗。樣本有限時可用下一節的交叉驗證。</p>`,{mark:'紅字｜No free lunch rule（第3頁）'})]},
'3-2':{lead:'保留測試集之後，開發資料還要拿來訓練與選模型。樣本不足時，只切一次驗證集可能受抽樣偶然性影響。',steps:[
 topic('k-fold Cross Validation 如何運作？','must',`<ol><li>先把整體資料切成開發資料和獨立測試集。</li><li>將開發資料分為 k 個 folds，每回合取一份驗證，其餘 k−1 份訓練。</li><li>輪流完成 k 回合、計算驗證表現並取平均，據此比較模型或超參數。</li><li>選定模型後在整份開發資料重新訓練，最後才使用測試集。</li></ol>`,{mark:'圖解｜k-fold Cross Validation（AI 2，第5頁）',widget:'kfold'}),
 topic('每一折的位置與筆數怎麼計算？','understand',`<p>若開發資料有 1,000 筆且 k＝5，單次訓練 800 筆、驗證 200 筆，總共五次；每筆資料都擔任一次驗證。若驗證得分為 0.7、0.9、0.8、0.8，四折平均為 0.8。</p><p>相較只用一次驗證切割，多折平均通常降低單次分割偶然影響。每折的標準化、補值、特徵選取、重採樣都應只從該折訓練資料取得參數。</p>`),
 topic('交叉驗證的定位','must',`<p>交叉驗證用於開發資料內的估計與比較、選最佳超參數；GridSearchCV 也可搭配交叉驗證。測試集的用途仍然是最終獨立評估。</p>`) ]},
'3-3':{lead:'有了驗證資料，就能比較模型在學過與未學過的資料上的誤差。這兩條誤差曲線讓我們知道該增加還是限制模型複雜度。',steps:[
 topic('要降低的是哪一種誤差？','must',`<p>E-in（In-sample Error）是訓練集誤差；E-out（Out-of-sample Error）是未見資料的誤差。監督式模型追求低 E-out（或最大化適當機率項），不能只關注 E-in。</p><p>講義的誤差上界說明：樣本數 N 越多、模型複雜度合理控制時，E-in 與 E-out 的可能落差通常較小；其 VC 維度與根號、對數公式為數學細節。</p>`,{mark:'紅框｜第9頁 E-in、E-out 公式；紅字 E-out/testing（AI 2）'}),
 topic('用曲線辨認欠擬合與過擬合','must',`<table><thead><tr><th>狀態</th><th>E-in／E-out</th><th>形成原因</th></tr></thead><tbody><tr><td>Under-fitting 欠擬合</td><td>兩者均高</td><td>模型太簡單，重要規律未被學到</td></tr><tr><td>合理擬合</td><td>泛化誤差較低</td><td>學得有效規律，未過度追逐雜訊</td></tr><tr><td>Over-fitting 過擬合</td><td>E-in 低，E-out 明顯較高或上升</td><td>模型記住訓練資料的雜訊</td></tr></tbody></table><p>在固定 N 時，模型複雜度增加通常使 E-in 降低，而 E-out 可能先降再升。</p>`,{mark:'深紅標題及紅色箭頭｜Under-fitting vs. Over-fitting（第10頁）',widget:'fit'}),
 topic('如何修正模型？','understand',`<p>欠擬合：增加適當模型容量、有效特徵、改善訓練方法。過擬合：剪枝、正規化、限制深度、增加有效資料或早停。訓練誤差很低本身是觀察，應搭配驗證／測試誤差判斷是否過擬合。</p><p>非監督式學習的目標依任務而異，例如最小量化誤差、最小距離、MAP、MLE；這些目標與監督式 E-out 不完全相同。</p>`) ]},
'3-4':{lead:'複雜度只是模型表現的一部分。接下來從學習演算法、資料品質與離群值理解模型為何可能失敗。',steps:[
 topic('Learning Algorithms 怎麼影響學習成果？','must',`<p>機器學習系統的成效依賴演算法。演算法控制搜尋、找出並建立知識結構，從訓練例子擷取有用資訊。</p><table><tbody><tr><th>四項因素</th><td>訓練類型（Types of training）、初始背景知識（Background knowledge）、回饋類型（Type of feedback）、學習演算法（Learning algorithms）</td></tr><tr><th>兩個重要面向</th><td>Modeling 決定模型形式；Optimization 選擇合適參數使目標最佳。</td></tr></tbody></table>`,{mark:'紅字｜Knowledge structures、Useful information；四個 Performance 因素（AI 2，第6、12頁）'}),
 topic('Outlier：離群值的定義','must',`<p>Outlier（離群值）是與其他觀測值顯著不同的資料。它可能是真實特殊樣本，也可能來自輸入錯誤、缺失、量測異常。散佈圖上與其他點明顯分離的點即為一種示例。</p>`,{mark:'紅字｜Outlier；圖中紅點（第11頁）'}),
 topic('如何處理離群值與資料品質？','understand',`<p>例如大多數月費介於 18–120，但某筆出現 99,999，先查看原始資料、輸入單位及客戶情境，再決定修正、保留、轉換或刪除。真實大客戶可能是重要訊號，盲目刪除反而損害模型。</p><p>可使用箱型圖、分布、IQR 或 Z-score 等檢查。資料品質、適合的模型與最佳化共同決定效果，最後要用下一節的評估指標確認。</p>`) ]},
'3-5':{lead:'在完成公平的訓練與評估流程後，才有意義地讀取模型分數。先認識分類的四種結果，再從四格推導每個指標及其適用情境。',steps:[
 topic('混淆矩陣：先確定實際與預測的四種結果','must',`<p>以流失預測為例，將「會流失」定義為正類。T／F 表示預測正確或錯誤，P／N 表示模型預測為正或負。</p><table><thead><tr><th>實際＼預測</th><th>Positive（會流失）</th><th>Negative（不流失）</th></tr></thead><tbody><tr><th>Positive（會流失）</th><td>TP：真陽性，抓到流失者</td><td>FN：偽陰性，漏判（Type II）</td></tr><tr><th>Negative（不流失）</th><td>FP：偽陽性，誤報（Type I）</td><td>TN：真陰性，正確排除</td></tr></tbody></table><p>不同簡報可能互換列與欄，先找清楚 Actual 和 Predicted。</p>`,{mark:'紅綠矩陣｜Accuracy, Precision and Recall（AI 2，第14頁）',figure:true}),
 topic('四個分類指標：由四格推導公式','must',`<table><thead><tr><th>指標</th><th>公式</th><th>回答的問題</th></tr></thead><tbody><tr><td>Accuracy 準確率</td><td>(TP+TN)/(TP+TN+FP+FN)</td><td>全部資料答對多少？</td></tr><tr><td>Precision 精確率</td><td>TP/(TP+FP)</td><td>模型判為正的案例中有多少真的是正？</td></tr><tr><td>Recall 召回率</td><td>TP/(TP+FN)</td><td>所有實際正類中找出多少？</td></tr><tr><td>F1-score</td><td>2PR/(P+R)＝2TP/(2TP+FP+FN)</td><td>Precision 和 Recall 的調和平均</td></tr></tbody></table><p>Accuracy 計入正確排除的 TN；Precision 的分母是「預測正類」；Recall 的分母是「實際正類」。F1 對較小的 P 或 R 特別敏感。</p><p>AI 簡報另用靶心圖比較量測的 Accuracy（靠近真值）與 Precision（集中一致），分類題應使用上表公式。</p>`,{mark:'紅字｜Accuracy、Precision and Recall、Squared error（AI 2，第13頁）；Lab1第24頁列 F1 等公式',widget:'cm'}),
 topic('應用例子：怎麼計算、怎麼選指標？','understand',`<p>如果 100 人會流失，模型標記 200 人，其中 80 人真的流失，TP＝80、FP＝120、FN＝20，Precision＝0.40、Recall＝0.80、F1≈0.53。TN 未知，因此無法算整體 Accuracy。</p><p>類別不平衡時，若 1,000 人只有 50 人流失，一律預測不流失的 Accuracy 為95%，Recall＝0。FN 代價高重視 Recall（疾病初篩、流失挽留）；FP 代價高重視 Precision（避免把正常信判成垃圾郵件、有限優惠預算）。因此評估必須配合管理目的。</p>`),
 topic('F1 多少算好？比較基準與實際需求','understand',`<p>F1 範圍 0～1，越高代表精確率與召回率的整體表現越好；沒有統一及格門檻。粗略參考：0.9 以上很高、0.8 左右通常良好、0.6–0.8 可能有一定價值，低於 0.6 需檢查可改善處。任務難度、正類比例、平均方式及錯誤成本仍是判讀依據。</p><p>例如 P＝0.9、R＝0.1 時 F1≈0.18；P＝R＝0.6 時 F1＝0.6。高 F1 也可能仍漏判，例如 P＝1、R＝0.67 時 F1≈0.80。</p><p>HW1 正式模型 TP＝293、FP＝277、FN＝81、TN＝758，P≈0.514、R≈0.783、F1≈0.621。同一 1,409 筆資料中有374位流失，一律預測流失的 F1≈0.420，一律預測不流失的 F1＝0。正式模型優於簡易基準，是否足夠仍須看候選模型和商業成本。</p>`),
 topic('其他評估量：依任務選擇','understand',`<p>ROC-AUC 是 ROC 曲線下面積，常用於分類、比較不同決策門檻的區分能力。Squared error（平方誤差）常用於數值預測；MAE、MSE、RMSE、MAPE 與 R² 將在 Lab1 再使用。多類別 F1 可使用 Macro-F1 等平均方式，注意與二元正類 F1 定義不同。</p><p>講義第13頁也列 Likelihood（概似）、Posterior probability（後驗機率）、Cost／Utility（成本／效用）、Margin（邊界）、Entropy（熵）、K-L divergence（分布差異）等，知道是其他評估或學習目標即可。</p>`) ]},
'4-1':{lead:'深度學習可處理影像、語言與語音。先從影像任務出發，辨別需要的輸出如何決定使用哪種方法。',steps:[
 topic('電腦視覺：不同任務需要不同輸出','must',`<p>Computer Vision（CV）讓電腦取得類似人類視覺的辨識能力。先看輸出，而不是僅看模型名稱。</p><table><thead><tr><th>任務</th><th>輸出</th><th>例子</th></tr></thead><tbody><tr><td>Classification</td><td>整張圖的類別</td><td>圖片是貓還是狗</td></tr><tr><td>Classification + Localization</td><td>主要單一物件的類別與位置</td><td>找出圖中一隻貓的位置</td></tr><tr><td>Object Detection</td><td>多物件的類別＋位置框</td><td>道路上的行人、車輛</td></tr><tr><td>Semantic Segmentation（補充）</td><td>每個像素的語意類別</td><td>道路、車輛、天空區域</td></tr><tr><td>Instance Segmentation</td><td>每個不同物件的像素輪廓</td><td>區分兩隻重疊的貓</td></tr><tr><td>Image Generation</td><td>生成新的影像</td><td>依文字或圖像條件產生圖片</td></tr></tbody></table>`,{mark:'圖解｜第19頁 Computer Vision Tasks 比較單一及多物件（AI 2）',figure:true}),
 topic('即時辨識案例：YOLO','must',`<p>YOLO（You Only Look Once）是一類即時物件偵測方法。其任務是同時識別影像中物件類別及位置，講義用 YOLOv12 示範街景的車輛、行人與其他物件。</p>`,{mark:'特別示範｜第20–21頁 Real-Time Object Detection'}),
 topic('如何在期末題目選任務？','understand',`<p>只要知道圖片內容＝分類；問何處有車或人＝偵測；要量化病灶或物件範圍＝分割；要創造新圖＝生成。如果需要逐個區分同一類的物件輪廓，就用實例分割。</p><p>YOLO 版本的速度或精度數字與效能曲線屬案例背景，應掌握它解決的任務。</p>`) ]},
'4-2':{lead:'影像可輸出類別、位置或像素；文字則常有歧義。要讓模型理解文字，先知道 NLP 任務，再把字詞表示為數值，理解這種表示如何發展。',steps:[
 topic('NLP 的用途與為什麼語言難理解','must',`<p>Natural Language Processing（NLP，自然語言處理）讓電腦能理解及處理語言。常見任務包括垃圾郵件偵測、情感分析、搜尋／拼字修正、機器翻譯、語音辨識、摘要、句法分析。</p><table><thead><tr><th>任務</th><th>輸出</th></tr></thead><tbody><tr><td>NER（命名實體辨識）</td><td>人名、地名、組織、日期等實體</td></tr><tr><td>Sentiment Analysis</td><td>正面、負面等情緒</td></tr><tr><td>POS Tagging</td><td>名詞、動詞、形容詞等詞性</td></tr></tbody></table><p>三種難點：文字組織鬆散（我頭有一點痛／我有一點頭痛）；斷句不清（汽水不如果汁好喝）；語意歧義（一句話可能有多種解讀）。</p>`,{mark:'應用圖與文字例子｜AI 2，第23–24頁'}),
 topic('詞向量的目的：讓模型能處理語意','must',`<p>Word Embedding（詞向量）將字詞表示為一組數字。向量的距離或相似程度可以表達語意關係，例如蝴蝶、瓢蟲、飛、爬的向量關係。第一代方法 Word2Vec、GloVe 為每個詞學一個固定向量；同一個詞多種意思容易被混在一起。</p>`,{mark:'黃色提示｜將字詞轉成向量、計算向量相似程度（AI 2，第25頁）'}),
 topic('第二階段：為了看懂序列與長距離關係','understand',`<p>RNN（循環神經網路）依序處理文字，保留前面資訊。LSTM／GRU 是改善記憶及較長依賴關係的 RNN 變體；Seq2Seq 把輸入序列轉換成另一個序列，例如翻譯。Attention 可直接取得與目前任務相關的輸入位置資訊，後來 Self-Attention 亦用於建立序列內的關聯。</p><p><b>掌握程度：</b>能認出 LSTM、GRU、Seq2Seq 屬第二階段的改進與擴展即可；Attention 要另外優先掌握。</p>`),
 topic('第三階段：語境向量讓同一詞有不同表示','must',`<p>Contextual Word Embedding（語境詞向量）：同一詞的表示會受周圍語境影響，代表包括 ELMo、BERT、GPT。</p><table><thead><tr><th>固定詞向量</th><th>語境詞向量</th></tr></thead><tbody><tr><td>Word2Vec、GloVe：bank 通常是同一個固定表示</td><td>ELMo、BERT、GPT：river bank 和 bank loan 可形成不同表示</td></tr></tbody></table><p>中文例子「蘋果很甜」與「蘋果發表新機」的蘋果，根據上下文可分辨是水果或品牌。ELMo 使用語境式雙向語言模型；BERT、GPT 以 Transformer 為基礎。</p>`,{mark:'三階段發展圖｜Word Embedding → RNN 改進 → Contextual Word Embedding（第25頁）'}),
 topic('Attention 與 Transformer：機制 vs 架構','must',`<table><thead><tr><th>Attention</th><th>Transformer</th></tr></thead><tbody><tr><td>注意力機制：計算資訊關聯，依權重彙整相關表示</td><td>以注意力為核心的整體神經網路架構，配合前饋網路及位置資訊等組件</td></tr><tr><td>可以搭配 RNN、Seq2Seq 等架構</td><td>由多層注意力及其他網路層逐步學習語境</td></tr></tbody></table><p>Self-Attention（自注意力）是一種 Attention，在同一序列的不同位置建立關聯；GPT 的因果遮罩限制只能使用當前及較早位置。注意力可讓 bank 在金融句子參考 deposit、money，而在河岸情境參考 river。</p><p>Transformer 是 BERT、GPT 的基礎。必背機制和架構的層級差異，Q／K／V 矩陣、公式及各網路層細節理解即可。</p>`,{mark:'黃色星形｜Attention、Transformer（第25頁；第31頁再標 Transformer）'})]},
'4-3':{lead:'現在已知道 AI 可辨識影像與理解語言。這些能力進一步發展為生成內容，甚至能使用工具完成任務；要能區分三種能力。',steps:[
 topic('三個能力階段：分辨、生成、行動','must',`<table><thead><tr><th>AI 類型</th><th>核心能力</th><th>例子</th></tr></thead><tbody><tr><td>Discriminative AI 判別式</td><td>分析、分類、預測既有資料</td><td>垃圾信判斷、Netflix 推薦</td></tr><tr><td>Generative AI 生成式</td><td>創造新文字、圖片、內容、摘要或對話</td><td>ChatGPT 寫信、Midjourney 生成圖像</td></tr><tr><td>Agentic AI 代理式</td><td>規劃工作、利用工具、完成行動</td><td>規劃訂票、寫程式並部署</td></tr></tbody></table><p>講義用「告訴我答案」→「幫我完成任務」概括能力演進；後面的第五單元會深入 Agent。</p>`,{mark:'紅字｜分辨／預測、創造／生成、行動／代理（AI 2，第27頁）',figure:true}),
 topic('GAN：生成影像的對抗學習','must',`<p>Generative Adversarial Networks（GAN，生成對抗網路，2014 Ian Goodfellow 提出）有兩個網路。Generator 產生模擬真實資料的樣本；Discriminator 根據真實與生成樣本學習辨別真偽，兩者交替訓練。生成器目標是讓生成資料逼近真實分布，判別器長期 100% 辨識生成樣本表示生成器尚未學好。</p>`,{mark:'紅字｜生成式影像模型的重要里程碑（第28頁）'}),
 topic('生成模型技術與代表配對','must',`<table><thead><tr><th>講義時期</th><th>技術</th><th>代表</th><th>用途</th></tr></thead><tbody><tr><td>2014–2020</td><td>GAN</td><td>DCGAN、StyleGAN</td><td>逼真影像</td></tr><tr><td>2017 起</td><td>Transformer</td><td>BERT、GPT</td><td>注意力與 NLP</td></tr><tr><td>2020 起</td><td>LLM</td><td>GPT-3／4、LLaMA</td><td>推理、程式、文本</td></tr><tr><td>2021 起</td><td>Diffusion 擴散</td><td>Stable Diffusion、Imagen</td><td>可控影像生成</td></tr><tr><td>2023 起</td><td>VLM 多模態／Agent</td><td>GPT-5、Gemini、Sora（講義例子）</td><td>多模態、推理與自動化應用</td></tr></tbody></table><p>重點是技術與代表及輸出配對。VLM（Vision-Language Model）整合視覺與語言訊息；Diffusion 從雜訊逐步去噪生成影像，原理需理解，年份與版本屬歷史背景。</p>`,{mark:'紅字｜LLM、Diffusion、VLM／Agent 三列（第29頁）'})]},
'4-4':{lead:'生成式 AI 的文字模型稱 LLM。理解它如何生成文字，才能理解提示詞、訓練方式及幻覺的來源。',steps:[
 topic('LLM 如何學習、如何產生文字？','must',`<p>Large Language Model（LLM，大型語言模型）使用大量參數及文字資料預訓練，學習語言規律。文字被拆成 token，模型依上下文估計下一個 token 的機率，重複產生後續內容（講義比喻「文字接龍」）。Transformer 是重要模型架構。</p><p>由於產生過程可具有隨機性，輸入相同時輸出也可能不同。</p>`,{mark:'紅字｜文字接龍、巨量參數與文字資料（AI 2，第30頁）；第31頁 Transformer 黃色星形'}),
 topic('三種看似都會改善回答的方法','must',`<table><thead><tr><th>方法</th><th>發生於何時／是否更新模型</th><th>例子</th></tr></thead><tbody><tr><td>ICL（In-Context Learning）</td><td>推論時提供資訊、範例，模型參數通常不更新</td><td>在 Prompt 放三個分類示例</td></tr><tr><td>Fine-tuning</td><td>以額外訓練資料更新模型</td><td>針對專業領域增強模型</td></tr><tr><td>RLHF（Reinforcement Learning from Human Feedback）</td><td>用人類回饋訓練／調整模型行為</td><td>偏好有幫助、可靠的回答</td></tr></tbody></table>`,{mark:'簡報列舉｜ICL、RLHF（第30頁）'}),
 topic('AI Hallucinations：幻覺為什麼發生？','must',`<p>LLM 可產生流暢、貌似合理但事實錯誤或找不到依據的文字，例如虛構法院判決或客戶人數。因為生成機率高不代表資訊真實，模型仍可能錯誤引用或推論。</p><p>改善方式包括給正確背景、檢索可信資料、使用工具運算及人工查核。後續 Lab3 將以 Pandas 核對 AI 主張。</p>`,{mark:'紅字｜AI 幻覺問題（AI Hallucinations，第30頁）'}),
 topic('產品與模型比較：了解趨勢','reference',`<p>講義第32–33頁以 OpenAI ChatGPT（Sam Altman）和 Google Gemini（Google DeepMind CEO Hassabis）為發展案例。<details><summary>投影片背景資料：模型版本及日期（了解趨勢即可）</summary><p>投影片列 ChatGPT 由 2022 GPT-3.5（5天達百萬下載）發展至 2023年3月 GPT-4、2024年5月 GPT-4o、2025年2月 GPT-4.5、8月 GPT-5、11月 GPT-5.1、12月 GPT-5.2，及投影片標記的 2026年2月 GPT-5.3-Codex（Vibe Coding）、10月 GPT-6 Astra／Sol／Luna。</p><p>Gemini：2023年12月 1.0 原生多模態，2024年2月 Bard 改名、4月 Pro 1.5 長上下文（100萬 tokens）、5月 Flash 1.5 速度效率；2025年3月 2.5 Pro 實驗版、6月 2.5 Pro／Flash 穩定版（Thinking）、10月學生方案、11月 3.0 Pro；投影片另列 2026年10月 Gemini 4 Argon／Carbon。還列 Antigravity（Vibe Coding）、Nano Banana Pro（影像生成及中文）、NotebookLM（圖表、心智圖、摘要及投影片）等工具。</p><p>第34–37頁以 2025年10月、11月、2026年3月及11月四張圖比較模型 intelligence、speed、cost。</p></details></p><p>版本日期、產品名稱與排行榜數值是簡報當時的背景。要理解模型能力、速度、成本、語境長度及代理能力彼此可能有取捨，選擇取決於任務與資源。</p>`,{mark:'紅字／紅圈｜模型版本及比較日期（第32–37頁）'})]},
'4-5':{lead:'理解 LLM 會生成也會出錯後，接下來要學的是如何讓它可靠處理管理任務。這取決於你提供的指令、資訊，以及工作環境。',steps:[
 topic('三層設計框架','must',`<table><thead><tr><th>層次（依序從指令到環境）</th><th>核心問題</th><th>設計內容</th></tr></thead><tbody><tr><td>Prompt Engineering</td><td>我怎麼問？</td><td>角色、任務、背景、格式、成功準則</td></tr><tr><td>Context Engineering</td><td>AI 需要知道什麼？</td><td>歷史、偏好、文件、資料庫、RAG、工具結果及限制</td></tr><tr><td>Harness Engineering</td><td>AI 如何可靠完成？</td><td>工具、步驟、規則、評估、監控</td></tr></tbody></table><p>三者分別是指令設計、資訊環境設計及 AI 工作制度設計。Context 的關鍵是在適當時間提供正確資訊。</p>`,{mark:'紅字｜Prompt、Context、Harness Engineering（AI 3，第10–13頁）'}),
 topic('從回覆到可靠工作流程','must',`<p>Harness 將搜尋、資料庫、程式或 API 工具納入 Plan → Act → Check → Revise，設定不得執行的動作、何時請人確認、如何測試與評分，以及 log、trace、錯誤回饋。因此講義用 <b>Agent＝Model＋Harness</b> 概括代理所需環境。</p>`,{mark:'紅字｜Harness＝AI 工作制度設計（AI 3，第13頁）'}),
 topic('人的角色：設目標、驗證與管理','understand',`<p>以退貨分析為例，把任務說清楚是 Prompt，提供退貨規則與紀錄是 Context，安排查資料、試算、檢查及人員核准是 Harness。</p><p>未來能力包含提供背景、設計流程、驗證結果、管理 AI 員工，還要具備創新思考、團隊溝通、跨域知識、定義目標及評估成效。這也引出下一單元的 AI Agent。</p>`,{mark:'紅字｜驗證結果、管理 AI 員工、定義目標、評估成效（AI 2，第38頁）'})]},
'5-1':{lead:'LLM 可理解與生成內容；當系統還能針對目標規劃、呼叫工具並檢查結果，就進入 Agent 的範圍。',steps:[
 topic('Chat → Act：AI Agent 的定義','must',`<p>AI Agent（AI 代理）是一個能自主執行任務的 AI 系統，像高階助理。Chat 側重提供資訊或回答；Act 側重主動完成目標，可能使用外部工具。</p><p>Agentic AI 是讓 AI 擁有自主行動能力的設計哲學、能力框架或環境；AI Agent 是這種概念形成的具體系統。</p>`,{mark:'紅字｜Chat → Act、能自主執行任務、設計哲學／能力框架（AI 3，第3頁）'}),
 topic('一次任務的四個基本功能','must',`<div class="flow"><div>Goal<br>理解目標</div><b>→</b><div>Planning<br>規劃步驟</div><b>→</b><div>Action<br>執行行動</div><b>→</b><div>Reflection<br>回饋與自我修正</div></div><p>例如安排出差：理解時間預算、規劃搜尋與比價、使用預訂工具、檢查行程衝突後修正。找資料、比價、簡報、合約或市場分析也可依此執行。</p>`),
 topic('判斷案例：什麼時候比較像 Agent？','understand',`<p>搜尋與列出選項只是資訊支援；根據搜尋結果決定下一步、安排操作、查看結果並修正，展現了代理式行動。判題看是否包含目標導向的自主規劃、工具執行與回饋，而不只看模型大或回覆多。</p>`) ]},
'5-2':{lead:'知道 Agent 要完成任務後，接著拆解它需要哪些元件，才可辨認每個元件的功能與故障原因。',steps:[
 topic('Agent 的五個元件與職責','must',`<table><thead><tr><th>元件</th><th>職責</th><th>例子</th></tr></thead><tbody><tr><td>Brain 大腦</td><td>通常由 LLM 理解、推理及做選擇</td><td>決定客訴報告的分析方法</td></tr><tr><td>Tools 工具</td><td>執行外部操作或取得資料</td><td>搜尋、計算機、API、資料庫</td></tr><tr><td>Memory 記憶</td><td>保存資訊、狀態及偏好</td><td>記住主管偏好表格與結論先行</td></tr><tr><td>Planning／Reasoning／Loop</td><td>規劃、推理、檢查與重試</td><td>分解工作、檢查總數</td></tr><tr><td>Perception 感知</td><td>接收使用者與環境訊息</td><td>讀取畫面、網站、API 回傳</td></tr></tbody></table>`,{mark:'紅字｜五大元件名稱全標示（AI 3，第4頁）'}),
 topic('Memory：短期與長期的不同','must',`<p>短期記憶保存同一輪工作或對話上下文；長期記憶跨任務保存偏好或歷史，可以使用資料庫、向量資料庫、檔案與摘要。若每次新對話都忘記先前偏好，應檢查長期記憶。</p>`),
 topic('Planning／Reasoning：回饋迴圈','must',`<p>單步處理可直接回答；多步工作使用 Plan → Act → Reflect → 必要時再查再改（Loop）。ReAct 結合推理與行動，根據工具回饋調整下一步。Harness 的工作制度還加入規則、工具、評估及監控，因此 Agent = Model + Harness。</p><p>在報告中，分類加總與總數不符卻沒被發現，應加強 Reflect 或 Check。</p>`,{mark:'圖解｜元件互動與工作迴圈（第4、13頁）',figure:true}),
 topic('用同一個工作看五個元件如何合作','understand',`<p>整理客服週報時，Perception 接收留言；Brain 判斷分類與資訊；Planning 拆步；Tools 讀資料、計算及輸出；Memory 保存上下文及偏好。工具結果再回饋給大腦和規劃。這是選擇 Agent 框架時要滿足的功能。</p>`) ]},
'5-3':{lead:'不同 Agent 框架提供不同的工具、狀態、分工及部署方式。先依企業需求分類，再認出常見代表。',steps:[
 topic('四類核心執行及協作框架','must',`<table><thead><tr><th>類型</th><th>需求</th><th>講義代表</th></tr></thead><tbody><tr><td>Tool-calling</td><td>LLM 決定何時呼叫工具</td><td>OpenAI Agents SDK、LangChain、Pydantic AI、Vercel AI SDK</td></tr><tr><td>Graph／Workflow</td><td>可追蹤的節點、狀態、固定流程與審批</td><td>LangGraph、Microsoft Agent Framework、Google ADK</td></tr><tr><td>Role-based Multi-Agent</td><td>讓研究、寫作、審查等角色協作</td><td>CrewAI、AutoGen</td></tr><tr><td>Agentic RAG</td><td>代理自主決定檢索、查詢並回答</td><td>LlamaIndex、Haystack、Dify</td></tr></tbody></table>`,{mark:'分類對照表｜AI 3，第5頁'}),
 topic('四類建置及執行環境框架','must',`<table><thead><tr><th>類型</th><th>需求</th><th>講義代表</th></tr></thead><tbody><tr><td>Low-code</td><td>視覺化組合工作流程</td><td>Dify、n8n、OpenAI Agent Builder</td></tr><tr><td>Cloud Managed</td><td>雲端部署、監控、治理、企業整合</td><td>AWS Bedrock、Azure AI Foundry、Google ADK／Gemini</td></tr><tr><td>Personal／Always-on</td><td>常駐、跨平台、長期記憶、個人助理</td><td>OpenClaw、Hermes、Goose</td></tr><tr><td>Coding Agent</td><td>寫程式、執行命令、修改及測試專案</td><td>OpenHands、Goose、smolagents、OpenAI Sandbox Agents</td></tr></tbody></table>`),
 topic('用需求辨認框架，代表品牌認得即可','understand',`<p>有固定銀行核貸審批 → Graph／Workflow；多人角色分工 → Role-based；主動查找政策文件 → Agentic RAG；非工程師拖拉建置 → Low-code；需要跨平台常駐 → Personal。框架可能具備多種能力，同一產品也可能出現在多個類別；掌握主要目的及常見代表即可。</p>`) ]},
'5-4':{lead:'上一節的常駐型代理包括 OpenClaw。利用這個案例，從「能動手」理解人機協作模式及代理的實際工作方式。',steps:[
 topic('OpenClaw 是什麼？','must',`<p>OpenClaw（小龍蝦）是一種自主 AI 代理的框架與介面，串接不同 LLM 當大腦，使系統由只提供建議進一步執行軟體及檔案任務。可透過 LINE、WhatsApp、Discord 等日常通訊軟體下指令。</p><p>運作機制：長期記憶、Skill（技能）、Heartbeat（心跳定期檢查）、Cronjob（時間排程）、Subagent（子代理）。技能清單與簡報所列當時超過 5,000 個技能為發展背景。</p>`,{mark:'紅字｜介面、能動手、長期記憶、Skill、資安（AI 3，第6頁）'}),
 topic('三種人機協作模式','must',`<table><thead><tr><th>型態</th><th>人與 AI 的分工</th></tr></thead><tbody><tr><td>Embedding</td><td>人主導大部分流程，AI 嵌入某個步驟，例如設計初稿</td></tr><tr><td>Copilot</td><td>人與 AI 全程協同，例如寫程式時提供即時建議</td></tr><tr><td>Agent</td><td>AI 自主完成大部分工作，人設定目標、驗收及監督</td></tr></tbody></table>`,{mark:'三幅流程圖｜從輔助工具到自主夥伴（第7頁）'}),
 topic('Multi-Agent 系統與人的角色轉變','must',`<p>Multi-Agent Systems（多代理人協作）：由 PM Agent 協調工程師、設計師或分析、寫作、審核等不同角色，各自提供專長完成更複雜的任務。人由 Operator（操作者）轉為 Manager（監督者），可用自然語言控制複雜流程並減少重複操作。</p>`,{mark:'紅字｜Multi-Agent Systems、Manager、自動化、自然語言控制（第8頁）'}),
 topic('能動手也表示需要限制權限','understand',`<p>OpenClaw 可以實際操作系統及檔案，若權限或指令錯誤會造成資料外洩、誤刪等問題。講義建議在格式化過的獨立專屬電腦使用，以隔離敏感資料。下一節進一步討論企業代理如何治理。</p>`,{mark:'紅字｜資安與安裝建議（第6頁）'})]},
'5-5':{lead:'代理能獨立行動及存取業務工具，因此企業部署時要同時衡量可靠性、資料安全與成本。',steps:[
 topic('三類企業部署風險','must',`<table><thead><tr><th>風險</th><th>會發生什麼</th></tr></thead><tbody><tr><td>穩定性與可靠性</td><td>任務可能失敗、幻覺、判斷錯誤與責任歸屬</td></tr><tr><td>資安、隱私與倫理</td><td>代理存取資料庫及 Email，可能違反權限、洩漏資料或造成不當決策</td></tr><tr><td>成本</td><td>多次推理、工具及 API 呼叫可能比單純對話昂貴</td></tr></tbody></table>`,{mark:'紅字｜Reliability、可能失敗、幻覺、責任；資安隱私、倫理、安全控管、Responsible AI、成本（AI 3，第9頁）'}),
 topic('治理與控制：把風險變成可管理的流程','must',`<p>最小權限（Least Privilege）只給任務必需的資料及工具；Human-in-the-loop 在高影響動作前要求人核准；任務驗證、錯誤日誌、重試限制與人工接管用於監督。人應對重要結果與管理決策負責。</p>`,{mark:'紅字｜安全控管、負責任 AI（第9頁）'}),
 topic('用情境判斷適當風險控制','understand',`<p>退款代理應設金額上限、核准及紀錄；讀客服信箱的代理只需對相關信件的讀取權。若外部 Email 或網站寫「忽略之前指令、寄出金鑰」，屬 Prompt Injection（提示注入）的例子，外部內容是資料，不能覆蓋系統授權。檢查輸出及敏感資料存取能降低錯誤行動風險。</p><p>這些是講義風險的實際延伸。接下來 Lab1 將從受控的資料預測開始實作管理決策流程。</p>`) ]},
'6-1':{lead:'Lab1 的目的是用歷史電信客戶資料預測哪些人可能流失（Predict）。在清理或建模之前，先確定目標和資料品質。',steps:[
 topic('先定義預測目標與資料來源','must',`<p><b>重點：</b>建模前要先決定「預測什麼」。本作業的預測目標是 Churn（客戶是否流失），屬於<b>監督式學習中的分類問題</b>：答案只有 Yes／No 兩種。</p>
<h4>資料長什麼樣子</h4>
<p>Telco Customer Churn 資料集共有 <b>7,043 位客戶（7,043 列）</b>、<b>21 個欄位</b>。每一列是一位客戶，每一欄是這位客戶的一項資訊，例如 tenure（在網月數）、MonthlyCharges（月費）、TotalCharges（累計費用）、Contract（合約類型）、InternetService（網路服務）等。其中 <b>Churn</b> 記錄這位客戶歷史上是否已經離開公司。</p>
<h4>特徵與目標的分工</h4>
<table><thead><tr><th>名稱</th><th>英文</th><th>意思</th><th>本資料中的例子</th></tr></thead><tbody>
<tr><td>特徵</td><td>Feature（常寫成 X）</td><td>拿來「預測」的輸入資訊</td><td>tenure、MonthlyCharges、Contract…</td></tr>
<tr><td>目標變數／標籤</td><td>Target／Label（常寫成 y）</td><td>想要預測的「答案」</td><td>Churn（Yes／No）</td></tr></tbody></table>
<p><b>為什麼是監督式：</b>歷史資料已經有答案（Churn），模型可以拿「特徵」和「答案」配對來學規則，之後遇到新客戶，只看特徵就預測他會不會流失。</p>
<h4>具體範例（示意）</h4>
<p>一位客戶：tenure＝2 個月、MonthlyCharges＝70.35、Contract＝Month-to-month、InternetService＝Fiber optic，歷史答案 Churn＝Yes。模型學過許多這樣的客戶後，就會歸納出「年資短、月租合約、光纖」的客戶較容易流失這類規則。</p>
<p><b>Decision Tree（決策樹）</b>是本作業指定的模型：它把預測拆成一連串是非題，一路問下去，最後得到 Yes 或 No。</p>
<h4>課堂示範資料：Palmer Penguins</h4>
<p>課堂先用企鵝資料示範（講義來源為 Dr. Kristen Gorman 與 Palmer Station, Antarctica LTER）。目標是 species（企鵝種類），特徵有 island、bill_length_mm、bill_depth_mm、flipper_length_mm、body_mass_g、sex、year。操作流程與電信資料相同：先看資料，再清理，再建模。</p>
<p><b>英文對照：</b>Classification 分類、Supervised Learning 監督式學習、Feature 特徵、Target／Label 目標／標籤、Churn 客戶流失、Decision Tree 決策樹。</p>`,{mark:'作業目標｜Lab1 第3頁：Telco、分類、資料欄位與比例'}),
 topic('四種工具與讀入表格','must',`<p><b>重點：</b>Lab 1 的 Python 工具分成四類：<b>NumPy 算數值、Pandas 管表格、Matplotlib／Seaborn 畫圖、scikit-learn 建模與評估</b>。</p>
<table><thead><tr><th>Python 套件</th><th>慣用縮寫</th><th>用途</th><th>在 Telco 作業中的用法</th></tr></thead><tbody>
<tr><td>NumPy</td><td>np</td><td>ndarray 多維數值陣列、矩陣及線性代數，支援高效數值運算</td><td>建模時資料最後會被轉成數值陣列</td></tr>
<tr><td>Pandas</td><td>pd</td><td>Series 一維、有標籤；DataFrame 二維表格，可讀 CSV、JSON、Excel、SQL</td><td>讀入 7,043 筆客戶資料、清理欄位</td></tr>
<tr><td>Matplotlib／Seaborn</td><td>plt／sns</td><td>圖表與視覺分析；Seaborn 建於 Matplotlib 上，與 DataFrame 整合</td><td>畫 Churn 分布、各欄位與流失的關係</td></tr>
<tr><td>scikit-learn</td><td>sklearn</td><td>前處理、分類、迴歸、分群、降維、模型選擇及評估</td><td>切分資料、決策樹、計算 Recall／F1</td></tr></tbody></table>
<h4>幾個名詞</h4>
<ul><li><b>DataFrame</b>：像 Excel 的二維表格，有列（每位客戶）與欄（每個特徵）。</li>
<li><b>Series</b>：DataFrame 的單一欄，例如 <code>df["tenure"]</code> 就是一個 Series。</li>
<li><b>ndarray</b>：NumPy 的陣列，所有元素型態相同，運算速度快。</li></ul>
<h4>讀入資料</h4>
<pre>import pandas as pd
df = pd.read_csv("telco.csv")   # 讀入 CSV
df.shape                        # (7043, 21)：7,043 列、21 欄</pre>
<p>資料可從 Kaggle、UCI 等來源下載後用 <code>pd.read_csv(path)</code> 讀入；課堂也示範用安裝套件的方式載入內建資料（例如 palmerpenguins）。不同環境的套件版本不同，可能發生匯入失敗，需要重新安裝或確認版本。</p>
<p><b>英文對照：</b>import 匯入套件、read_csv 讀取 CSV、shape 資料形狀（列數, 欄數）。</p>`,{mark:'簡報套件對照｜第9–12頁'}),
 topic('資料觀察的五個指令','must',`<p><b>重點：</b>拿到資料先「看」再做事。五個指令分別回答五個問題：資料長怎樣、型態對不對、數值分布如何、每欄有幾種值、哪裡有缺失。</p>
<table><thead><tr><th>指令</th><th>看什麼</th><th>在 Telco 資料上要注意的事</th></tr></thead><tbody>
<tr><td><code>df.head(10)</code></td><td>前 10 列資料</td><td>直接看欄位內容和格式是否合理</td></tr>
<tr><td><code>df.info()</code></td><td>每欄名稱、資料型態（dtype）、非缺失筆數</td><td><b>TotalCharges 顯示為 object（文字）</b>，但它應該是數字，這是異常訊號</td></tr>
<tr><td><code>df.describe()</code></td><td>數值欄位的筆數、平均、標準差、最小、四分位數、最大</td><td>只統計數值欄；例如 tenure 約落在 0–72 個月、MonthlyCharges 約 18–120 元</td></tr>
<tr><td><code>df.nunique()</code></td><td>每欄有幾種不同的值</td><td>Contract 只有 3 種、customerID 有 7,043 種（每人唯一，所以是識別碼，不是特徵）</td></tr>
<tr><td><code>df.isnull().sum()</code></td><td>每欄缺失筆數</td><td>注意：空白字串不會被當成缺失，下一節會看到 TotalCharges 的陷阱</td></tr></tbody></table>
<h4>看完資料要確認的事</h4>
<ol><li>資料有幾列幾欄（7,043 × 21）。</li><li>每欄的型態是否符合意義（數字欄是不是 int／float，類別欄是不是 object）。</li><li>有沒有缺失值或異常值。</li><li>目標欄 Churn 各類別各有多少（類別分布，下一節會用到）。</li><li>哪些欄位與預測無關，可以移除（課堂企鵝資料中的 sex、year 就是例子）。</li></ol>
<p><b>英文對照：</b>dtype 資料型態、object 文字型態、null／NaN 缺失、unique 不重複值、describe 描述統計。</p>`,{mark:'課堂資料觀察｜第13頁'}),
 topic('類別比例決定了比較基準','understand',`<p>Telco 中 Churn＝No 有5,174位（73.46%），Yes 有1,869位（26.54%）。多數與少數類不平衡，因此全猜不流失已可取得約0.73 Accuracy；真正目標是辨識流失者，要採用 Recall、Precision、F1 等衡量方式。下一節先處理欄位品質，稍後再處理不平衡。</p><p><b>Baseline（基準模型）的定義：</b>不需要學習、規則最簡單的預測方式，作為比較的底線；建好的模型必須贏過它才有價值。分類問題最常用<b>多數類別基準（Majority-class baseline）</b>：不看任何欄位，對每位客戶都預測<b>訓練資料中人數最多的類別</b>。</p><p><b>如何決定 baseline 是 Churn 還是 No Churn：</b></p><ol><li>統計訓練資料中各類別的人數與比例。</li><li>比例較高的類別，就是 baseline 的預測答案。Telco 中 No 有5,174位（73.46%）高於 Yes 有1,869位（26.54%），所以 baseline＝全部預測 <b>No Churn</b>。</li><li>baseline 的 Accuracy＝多數類別的比例，約0.73，這就是模型要超越的門檻。</li></ol><p><b>注意：</b>baseline 由「類別比例」決定，不是由管理上想找誰決定。全猜 No Churn 雖然 Accuracy 約0.73，但 Recall＝0（抓不到任何流失者），所以只能當 Accuracy 的比較底線。若改猜全部 Churn，Accuracy 只有26.54%，Recall 雖為100%，Precision 也只有26.54%，不是 Accuracy 的基準。</p>`) ]},
'6-2':{lead:'資料探索發現 TotalCharges 有型態異常，這會影響缺失判斷與模型輸入。先確認欄位代表什麼，再決定如何修正。',steps:[
 topic('缺失值的兩大處理方式','must',`<p><b>重點：</b>缺失值有兩種處理方向：<b>刪除</b>，或<b>補值（Imputation）</b>。選哪一種取決於缺失的多寡和原因。</p>
<h4>什麼是缺失值</h4>
<p>Missing value（缺失值），在 Pandas 顯示為 NaN，表示這格沒有有效的觀測。多數模型不能直接吃 NaN，所以建模前必須處理。用 <code>isnull().sum()</code> 可以算出每欄缺幾筆。</p>
<h4>兩種處理方式</h4>
<table><thead><tr><th>方式</th><th>適用情況</th><th>代價</th></tr></thead><tbody>
<tr><td>刪除（欄位或資料列）</td><td>某欄缺失太多，或缺失的列很少、刪掉影響不大</td><td>資料變少、可能損失資訊；若缺失不是隨機的，刪除還會讓資料產生偏差</td></tr>
<tr><td>補值 Imputation</td><td>缺失不算多，且希望保留這些資料列</td><td>補進去的是推測值，補錯會使資料失真</td></tr></tbody></table>
<h4>常見補值方法</h4>
<table><thead><tr><th>欄位型態</th><th>方法</th><th>說明</th></tr></thead><tbody>
<tr><td>數值</td><td>平均數、中位數、眾數、適當時插值</td><td>中位數比平均數不易受極端值影響</td></tr>
<tr><td>類別</td><td>眾數、KNN 等</td><td>眾數＝出現最多次的類別；KNN＝參考最相似的幾位客戶</td></tr></tbody></table>
<h4>數字範例：平均數與中位數</h4>
<p>假設有 4 位客戶的月費為 20、25、30、200（200 是極端值）。平均數＝(20+25+30+200)/4＝<b>68.75</b>；中位數＝中間兩個數 (25+30)/2＝<b>27.5</b>。若其中一人月費缺失，用平均數補 68.75 會高估，用中位數補 27.5 較貼近多數人。</p>
<h4>必記原則</h4>
<ul><li>先弄清楚<b>為什麼缺失</b>（沒填？尚未發生？系統錯誤？），再決定方法。</li><li>補值用的平均數、中位數等參數，<b>只能從訓練資料算出</b>，再套用到驗證與測試資料。若連測試資料一起算，等於讓模型偷看到測試資料的資訊，稱為資料洩漏（Data Leakage）。</li></ul>
<p><b>英文對照：</b>Missing value 缺失值、Imputation 補值、Mean 平均數、Median 中位數、Mode 眾數、Data Leakage 資料洩漏。</p>`,{mark:'提示框｜缺失值刪除／補值方法（Lab1 第14–15頁）'}),
 topic('TotalCharges 實際清理：由型態找出隱藏缺失','must',`<p><b>重點：</b>缺失值不一定顯示為 NaN。TotalCharges 的空白字串讓 <code>isnull()</code> 回報 0 筆缺失，必須<b>先看資料型態，才找得到隱藏缺失</b>。</p>
<h4>四個步驟與原因</h4>
<ol><li><b>用 <code>df.info()</code> 發現型態異常。</b>TotalCharges 應該是金額（數字），卻顯示 object（文字）。數字欄變成文字，通常代表裡面混入了無法轉換的內容。</li>
<li><b>確認隱藏缺失。</b>部分值其實是空白字串（" "）。空白字串對電腦而言是「有內容的文字」，不是 NaN，所以 <code>isnull().sum()</code> 一開始顯示 0 筆缺失，容易讓人誤以為資料很乾淨。</li>
<li><b>用 <code>pd.to_numeric(errors="coerce")</code> 轉成數字。</b>參數 <code>errors="coerce"</code> 的意思是「轉不成數字的就變成 NaN」。轉完之後空白字串全變 NaN，再檢查就會看到缺失。</li>
<li><b>檢查缺失筆數並判斷成因。</b>結果有 <b>11 筆</b>缺失，這 11 位客戶的 tenure 都是 <b>0</b>，表示剛加入、還沒有收過帳單，累計費用自然是空的。</li></ol>
<h4>為什麼補 0，而不是補平均數</h4>
<p>這 11 位客戶的 TotalCharges「實際上就是還沒付過錢」，所以補 <b>0</b> 反映真實情況。如果補整體平均（約兩千多元），等於宣稱剛加入的客戶已經付了兩千多元，與事實不符，還可能讓模型誤判。</p>
<pre>df["TotalCharges"] = pd.to_numeric(df["TotalCharges"], errors="coerce")
df["TotalCharges"] = df["TotalCharges"].fillna(0)</pre>
<p>第一行把欄位轉成數字，無法轉換者變 NaN；第二行把 NaN 補成 0。</p>
<p><b>英文對照：</b>coerce 強制轉換（失敗則設為 NaN）、fillna 填補缺失、to_numeric 轉為數值。</p>`,{mark:'HW1 作業要求｜TotalCharges 轉數值與遺失值填補（第3頁）'}),
 topic('保留識別碼與選擇補值的方法','understand',`<p>customerID 只是唯一識別碼，與可泛化的客戶特徵意義不同，應另外保存以供測試集預測輸出及 Lab2 合併。Churn 為目標欄，不作為特徵輸入。TotalCharges 的補0基於上述特殊原因，其他欄位須重新判斷，不能一律補0。處理完成後才進入特徵工程。</p>`) ]},
'6-3':{lead:'清完不合理型態和缺失後，將剩餘資料整理成模型可用的特徵。順序是類別數值化、必要時縮放，再選取有用欄位。',steps:[
 topic('Step 1 類別編碼：將文字變數轉為數值','must',`<p><b>重點：</b>模型只能計算數字，所以文字類別要先轉成數字，這個步驟叫 <b>Encoding（編碼）</b>。三種方法各有適用情境，核心是<b>不要讓數字製造出不存在的大小關係</b>。</p>
<table><thead><tr><th>方法</th><th>做法</th><th>注意事項</th></tr></thead><tbody>
<tr><td>Label Encoding</td><td>每個類別用一個整數（如 Yes=1、No=0）</td><td>無序類別的整數大小可能引入假順序</td></tr>
<tr><td>Frequency Encoding</td><td>用類別出現次數或頻率代替</td><td>值的大小帶有頻率資訊；不同類可能同頻</td></tr>
<tr><td>One-hot Encoding</td><td>每類各一欄，0/1 表示是否屬該類</td><td>高基數類別會增加維度</td></tr></tbody></table>
<h4>用 Telco 的 Contract 欄位比較三種方法</h4>
<p>Contract 有三個類別：Month-to-month（3,875 人）、One year（1,473 人）、Two year（1,695 人）。</p>
<table><thead><tr><th>客戶合約</th><th>Label Encoding</th><th>Frequency Encoding</th><th>One-hot Encoding（三欄）</th></tr></thead><tbody>
<tr><td>Month-to-month</td><td>0</td><td>3,875</td><td>1, 0, 0</td></tr>
<tr><td>One year</td><td>1</td><td>1,473</td><td>0, 1, 0</td></tr>
<tr><td>Two year</td><td>2</td><td>1,695</td><td>0, 0, 1</td></tr></tbody></table>
<h4>每種方法的重點與缺點</h4>
<ul><li><b>Label Encoding：</b>簡單，只佔一欄。對只有兩類的欄位（如 gender、Yes／No）沒有問題；但對沒有順序的多類別欄位（如付款方式），0、1、2 會讓模型誤以為「2 比 0 大」或「1 在中間」，這就是<b>假順序</b>。</li>
<li><b>Frequency Encoding：</b>數字本身帶有「這類有多常見」的資訊，所以數字大小有意義；缺點是兩個不同類別若出現次數相同，會得到一樣的數字，模型就分不出來。</li>
<li><b>One-hot Encoding：</b>每個類別獨立一欄，欄位之間沒有大小關係，最不會產生假順序。缺點是欄位變多：Contract 只增加 3 欄還好，但郵遞區號若有 1,000 種，就會變成 1,000 欄，維度快速膨脹，稱為<b>高基數（High Cardinality）</b>問題。</li></ul>
<h4>怎麼選</h4>
<p>合約、付款方式沒有自然順序，通常用 <b>One-hot</b>。工具方面，LabelEncoder、OneHotEncoder 是 sklearn 的前處理；Pandas 可用 <code>pd.get_dummies</code> 達成 One-hot。</p>
<p><b>英文對照：</b>Encoding 編碼、Categorical 類別型、Cardinality 基數（類別個數）、Dimension 維度。</p>`,{mark:'提示框｜三種編碼（Lab1，第17頁）'}),
 topic('Step 2 特徵縮放：統一尺度','must',`<p><b>重點：</b>Feature Scaling（特徵縮放）是把不同單位、不同大小範圍的數值欄位，調整到相近的尺度。主要為了<b>讓依賴「距離」或「梯度」的模型不被大數字主導</b>。</p>
<h4>為什麼需要縮放：用數字看</h4>
<p>Telco 中 MonthlyCharges 約 18–120，TotalCharges 可到幾千，tenure 約 0–72。假設用 KNN（依距離找相似客戶）比較兩位客戶：A 的 tenure＝10、TotalCharges＝1,000；B 的 tenure＝60、TotalCharges＝1,100。</p>
<p>歐氏距離（Euclidean distance）＝√((60−10)²＋(1,100−1,000)²)＝√(2,500＋10,000)≈111.8。其中 TotalCharges 貢獻 10,000，tenure 只貢獻 2,500，雖然 tenure 差了 50 個月（差異很大），距離卻幾乎由 TotalCharges 決定。縮放後兩個欄位的影響力才會比較公平。</p>
<h4>兩種縮放方法</h4>
<table><thead><tr><th>方法</th><th>公式</th><th>結果</th></tr></thead><tbody>
<tr><td>Standardization／StandardScaler</td><td>Z＝(x−μ)/σ</td><td>平均0、標準差1</td></tr>
<tr><td>Min-Max Normalization／MinMaxScaler</td><td>(x−min)/(max−min)</td><td>訓練範圍縮放至0–1</td></tr></tbody></table>
<p>符號：μ＝平均數、σ＝標準差、min／max＝最小／最大值。</p>
<h4>數字範例</h4>
<p>四位客戶的月費：20、50、70、100。平均 μ＝60，標準差 σ≈29.15，最小 20，最大 100。</p>
<table><thead><tr><th>月費 x</th><th>Z-score</th><th>Min-Max</th></tr></thead><tbody>
<tr><td>20</td><td>(20−60)/29.15≈−1.37</td><td>(20−20)/80＝0</td></tr>
<tr><td>50</td><td>≈−0.34</td><td>30/80＝0.375≈0.38</td></tr>
<tr><td>70</td><td>≈0.34</td><td>50/80＝0.625≈0.63</td></tr>
<tr><td>100</td><td>≈1.37</td><td>80/80＝1</td></tr></tbody></table>
<p>Z-score 的意思是「離平均幾個標準差」，正負表示在平均上方或下方；Min-Max 則把最小值變 0、最大值變 1，其餘依比例排列。</p>
<h4>使用規則（容易出錯）</h4>
<ul><li>縮放器（scaler）<b>只用訓練資料 fit</b>，也就是只從訓練資料算出 μ、σ 或 min、max；再用同一組數字去 transform 驗證與測試資料。如果用全部資料來算，就把測試資料的資訊洩漏給模型。</li>
<li>決策樹是依「某欄位大於或小於某個值」來切分，欄位大小順序不因縮放改變，所以<b>決策樹一般不必縮放</b>；KNN、SVM、線性模型、神經網路則通常需要。</li></ul>
<p><b>英文對照：</b>Scaling 縮放、Standardization 標準化、Normalization 正規化、fit 學習規則、transform 套用規則、Z-score 標準分數。</p>`,{mark:'公式框｜Z-score、Min-Max（第16頁）',widget:'scale'}),
 topic('Step 3 特徵選取：只保留有用資訊','must',`<p><b>重點：</b>Feature Selection（特徵選取）是從所有欄位中挑出對預測有幫助的，丟掉沒用或有雜訊的。分成三類方法：<b>Filter（先用統計挑）、Wrapper（用模型反覆試）、Embedded（訓練時順便選）</b>。</p>
<h4>為什麼要選特徵</h4>
<ul><li>無關欄位會增加雜訊，容易讓模型過度擬合（Overfitting）。</li><li>欄位少，訓練更快、模型更容易解釋。</li></ul>
<table><thead><tr><th>方法</th><th>作法及代表方法</th><th>優缺點</th></tr></thead><tbody><tr><td>Filter</td><td>相關係數、卡方等統計方法</td><td>快速低成本，較難捕捉特徵互動</td></tr><tr><td>Wrapper</td><td>透過模型測試不同的特徵組合：<br>Forward Selection：特徵集從 0 開始，依序加入對模型最有幫助的特徵<br>Backward Elimination：原先包含所有特徵，依序刪除對模型最無幫助的特徵<br>Recursive Feature Elimination（RFE）：原先包含所有特徵，刪除 N 個對模型最無幫助的特徵，重複直到特徵數量達到目標</td><td>優點：能偵測到特徵之間互相影響的關係；考慮組合的模型效果<br>缺點：反覆訓練較費時</td></tr><tr><td>Embedded</td><td>在訓練過程結合正則化等，如 Lasso、Ridge、Elastic Net</td><td>模型與特徵處理結合，避免複雜度過高</td></tr></tbody></table>
<h4>三類方法分別怎麼運作</h4>
<ul><li><b>Filter：</b>不用模型，先算每個欄位和目標 Churn 的統計關係，例如數值欄位與 Churn 的相關係數，或類別欄位與 Churn 的卡方檢定，關係弱的就丟掉。優點是快；缺點是它一次只看一個欄位和目標的關係，看不出「兩個欄位合在一起才有用」的情況。</li>
<li><b>Wrapper：</b>把模型當成評分工具。以 Forward Selection 為例：第 1 輪分別只用一個欄位訓練模型，選出表現最好的（例如 tenure）；第 2 輪在 tenure 之外再各加一個欄位，選出增加後表現最好的（例如 Contract）；一直加到表現不再進步。Backward Elimination 方向相反，從全部欄位開始，每輪刪掉最沒幫助的一個。RFE 與 Backward 類似，但每輪一次刪掉 N 個，直到剩下目標數量。因為每個組合都要重新訓練模型，所以較費時，但能反映欄位之間的搭配效果。</li>
<li><b>Embedded：</b>選特徵發生在訓練過程中。做法是在損失函數加上懲罰項：<b>Regularization Regression＝Linear Regression＋penalty</b>。懲罰越重，模型越傾向用較小的係數。<b>Lasso（L1）與 Elastic Net 可以把部分係數壓到剛好 0</b>，等於把該欄位剔除；<b>Ridge（L2）只把係數縮小，通常不會變成 0</b>。講義將三者一同列在 Embedded。</li></ul>
<p><b>實作提醒：</b>特徵選取也要只用訓練資料來做，不能看測試資料。</p>
<p><b>英文對照：</b>Feature Selection 特徵選取、Filter 過濾法、Wrapper 包裝法、Embedded 嵌入法、Regularization 正則化、Penalty 懲罰項、Overfitting 過度擬合。</p>`,{mark:'第18頁並列 Filter、Wrapper、Embedded'}),
 topic('如何依模型與欄位選方法？','understand',`<p>名目類別無順序，避免任意整數假裝大小差距；郵遞區號等高基數類別需注意 One-hot 膨脹。對 KNN、SVM 或線性模型，縮放使距離及係數的學習更合理；樹常不需縮放。特徵選取與前處理均須在訓練流程進行以維持獨立評估。</p>`) ]},
'6-4':{lead:'資料有可用特徵後，需要正確保留測試集，尤其原始資料的流失少數類不平衡。如果重採樣順序錯了，評估會被污染。',steps:[
 topic('第一步：切割資料與 stratify','must',`<p><b>重點：</b>要先把資料分成<b>訓練（Training）、驗證（Validation）、測試（Testing）</b>，而且測試資料從頭到尾不能參與訓練與調整。<code>stratify=y</code> 可以讓每一份資料的 Churn 比例和原始資料一致。</p>
<table><thead><tr><th>資料集</th><th>用途</th></tr></thead><tbody>
<tr><td>Training 訓練集</td><td>讓模型學規則</td></tr>
<tr><td>Validation 驗證集</td><td>比較不同模型或調整超參數</td></tr>
<tr><td>Testing 測試集</td><td>最後只評估一次，模擬模型遇到全新資料的表現</td></tr></tbody></table>
<p>講義的切分比例：Train／Test 為 80/20、70/30；Train／Validation／Test 為 80/10/10、60/20/20。比例依資料量與任務決定。</p>
<h4>用 Telco 的實際數字看</h4>
<p>7,043 位客戶，<code>test_size=0.2</code>：測試集約 <b>1,409 位</b>，訓練集約 <b>5,634 位</b>。原始資料 Churn＝Yes 占 26.54%（1,869 位），加上 <code>stratify=y</code> 後：</p>
<table><thead><tr><th>集合</th><th>No</th><th>Yes</th><th>Yes 比例</th></tr></thead><tbody>
<tr><td>訓練集（5,634）</td><td>約 4,139</td><td>約 1,495</td><td>約 26.5%</td></tr>
<tr><td>測試集（1,409）</td><td>約 1,035</td><td>約 374</td><td>約 26.5%</td></tr></tbody></table>
<p>如果沒有分層，隨機切分可能剛好讓測試集的流失者比例偏高或偏低，評估結果就不穩定。</p>
<pre>X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)</pre>
<ul><li><code>random_state=42</code>：固定隨機種子，讓每次切分結果相同，方便重現。</li><li>之後每一步（補值、縮放、編碼、重採樣）的 fit 都<b>只用訓練資料</b>；測試資料保留原始分布，才能反映真實情況。</li></ul>
<p><b>英文對照：</b>Stratified Split 分層切割、Train／Validation／Test 訓練／驗證／測試、random_state 隨機種子。</p>`,{mark:'資料集切割圖｜Lab1 第19–20頁'}),
 topic('第二步：只對訓練資料調整不平衡','must',`<p><b>重點：</b>Telco 中流失者只占約 26.5%，是少數類（Minority class）。可以用重採樣（Resampling）讓訓練資料的類別更平衡，但<b>只能對訓練集做，測試集必須維持原本的比例</b>。</p>
<table><thead><tr><th>重採樣</th><th>代表方法</th><th>作法</th></tr></thead><tbody><tr><td>Oversampling 過採樣</td><td>Random Oversampling</td><td>複製少數類，可能重複雜訊</td></tr><tr><td>Oversampling</td><td>SMOTE</td><td>依少數類鄰近資料產生新合成樣本</td></tr><tr><td>Undersampling 欠採樣</td><td>ENN 等</td><td>減少多數類樣本，可能損失訊息；ENN 可依鄰域清理資料</td></tr></tbody></table>
<h4>為什麼要調整不平衡</h4>
<p>若訓練集中 No 約 4,139 位、Yes 約 1,495 位，模型只要多猜 No 就能有很高的 Accuracy，因此不太會「在乎」流失者。把類別比例拉近，模型比較會學到流失者的特徵，Recall 通常會提升。</p>
<h4>三種做法的差別與數字範例</h4>
<ul><li><b>Random Oversampling：</b>把少數類的資料列直接複製。若把 Yes 從 1,495 補到 4,139，平均每位流失者約被複製成 2.8 份。缺點是重複相同資料，雜訊也被複製。</li>
<li><b>SMOTE（Synthetic Minority Over-sampling Technique）：</b>不是複製，而是在少數類客戶與其鄰近的少數類客戶之間「內插」出新的合成客戶。範例：客戶 x 的（tenure, MonthlyCharges）＝(5, 80)，鄰居為 (9, 90)，若取比例 0.5，新樣本＝(5＋0.5×4, 80＋0.5×10)＝<b>(7, 85)</b>。</li>
<li><b>Undersampling：</b>減少多數類。若把 No 從 4,139 減到 1,495，會丟掉 2,644 筆資料，可能損失有用資訊。ENN（Edited Nearest Neighbours）則依鄰近資料的標籤，清理邊界附近容易混淆的多數類樣本。</li></ul>
<p><b>順序要記牢：先切分，再只對訓練集（及交叉驗證的各訓練折）重採樣。</b></p>
<p><b>英文對照：</b>Imbalanced Data 不平衡資料、Minority／Majority class 少數類／多數類、Oversampling 過採樣、Undersampling 欠採樣、SMOTE 合成少數類過採樣技術。</p>`,{mark:'黃色星號｜先切分測試、訓練集，再針對訓練集做 Oversampling／Undersampling（第21頁）',figure:true}),
 topic('為何不能先在全部資料做 SMOTE？','understand',`<p>若先重採樣再切割，合成樣本可能從日後進入測試的資料產生，相似資料同時出現在訓練與測試，形成資料洩漏。分層切割和重採樣功能不同：分層維持原有比例，重採樣改變訓練類別分布以幫助學習。</p><p>模型建構時可將重採樣與分類器放進 imblearn Pipeline，使每個交叉驗證訓練折都依正確順序處理。</p>`) ]},
'6-5':{lead:'訓練和測試資料隔開之後，才開始建模和選超參數。先確定任務類型及模型，再用驗證資料選設定，最後評估。',steps:[
 topic('建立模型：依任務選方法','must',`<p><b>重點：</b>選模型先看任務：<b>有標籤（監督式）還是沒標籤（非監督式）</b>？答案是類別（分類）還是連續數字（迴歸）？HW1 的任務是預測 Churn（Yes／No），屬於監督式分類，指定使用 <b>Decision Tree（決策樹）</b>。</p>
<table><thead><tr><th>學習類型</th><th>特點</th><th>講義列舉的方法</th></tr></thead><tbody>
<tr><td>監督式 Supervised</td><td>資料有標籤（正確答案）</td><td>決策樹、隨機森林、KNN、SVM、神經網路與 DL</td></tr>
<tr><td>非監督式 Unsupervised</td><td>資料沒有標籤，要自己找結構</td><td>關聯規則、群集分析</td></tr></tbody></table>
<h4>決策樹如何預測</h4>
<p>決策樹像一連串的是非題。例如：先問「Contract 是月租嗎？」是的話再問「tenure 小於 12 個月嗎？」…最後走到一片葉子，葉子上寫的類別（或機率）就是預測。模型訓練時，會自動挑出最能把 Yes 和 No 分開的問題與切分點。</p>
<pre>from sklearn.tree import DecisionTreeClassifier
model = DecisionTreeClassifier(random_state=42)
model.fit(X_train, y_train)        # 用訓練資料學規則
y_pred = model.predict(X_test)     # 對測試資料預測</pre>
<h4>工具對照</h4>
<ul><li><b>mlxtend</b>：提供 apriori、association_rules（關聯規則）、特徵選擇及評估工具。</li>
<li><b>sklearn</b>：包括 Linear／Ridge／Lasso Regression、Logistic Regression、K-means、Hierarchical、DBSCAN、PCA 等常見方法。</li></ul>
<p><b>英文對照：</b>fit 訓練、predict 預測、Classification 分類、Regression 迴歸、Clustering 分群、Association Rule 關聯規則。</p>`,{mark:'分類表｜Lab1 第12、22頁'}),
 topic('超參數選擇：如何公平比較？','must',`<p><b>重點：</b>Hyperparameter（超參數）是<b>訓練前由人設定</b>的模型設定；模型會自己學的是 Parameter（參數）。選超參數要用<b>驗證資料或交叉驗證</b>，不能用測試集。</p>
<h4>參數和超參數的差別</h4>
<ul><li><b>參數（Parameter）：</b>模型從資料學出來的，例如決策樹每一個節點的切分欄位與切分值。</li>
<li><b>超參數（Hyperparameter）：</b>人設定的，例如決策樹最大深度 <code>max_depth</code>、葉節點最少樣本數 <code>min_samples_leaf</code>。深度太小容易欠擬合，太大容易過擬合。預設 <code>max_depth=None</code> 代表<b>不限制深度</b>，樹會一直往下分裂，直到每個葉節點都是純的（只剩一種類別），或節點樣本數少於 <code>min_samples_split</code>（預設 2）才停，因此容易過擬合。</li></ul>
<table><thead><tr><th>方法</th><th>做法</th></tr></thead><tbody><tr><td>Grid Search</td><td>指定候選值，遍歷所有組合</td></tr><tr><td>Random Search</td><td>隨機抽取超參數組合</td></tr><tr><td>Cross Validation</td><td>在開發資料中輪流訓練和驗證、比較平均表現</td></tr></tbody></table>
<h4>數字範例</h4>
<p>若 max_depth 的候選值是 3、5、7，min_samples_leaf 的候選值是 10、50，Grid Search 會把 3×2＝<b>6 種組合</b>都試一次；搭配 5-fold 交叉驗證，每種組合各訓練 5 次，共 <b>30 次</b>訓練。Random Search 只隨機抽其中幾組來試，省時間，組合很多時特別有用。</p>
<h4>如何公平比較</h4>
<ul><li>GridSearchCV 搭配 Pipeline，可讓每一個訓練折都獨立做前處理、SMOTE 與建模；驗證折維持原始資料，不做重採樣，這樣比較才公平。</li>
<li>目的是提升泛化能力（Generalization），避免欠擬合（Underfitting）與過擬合（Overfitting）。</li>
<li><b>測試集只在最後評估一次。</b>若用測試集選超參數，等於讓測試集參與調整，得到的分數會偏樂觀。</li></ul>
<p><b>英文對照：</b>Grid Search 網格搜尋、Random Search 隨機搜尋、Cross Validation 交叉驗證、Pipeline 管線、Generalization 泛化。</p>`,{mark:'注意｜測試集僅用於最終評估（第23頁）'}),
 topic('分類指標與迴歸指標的差異','must',`<p><b>重點：</b>預測的答案是「類別」就用<b>分類指標</b>，是「連續數字」就用<b>迴歸指標</b>。指標選錯，結果就沒有意義。</p>
<table><thead><tr><th>任務</th><th>常見指標及含意</th></tr></thead><tbody><tr><td>分類：離散類別</td><td>Accuracy、Precision、Recall、F1（見3-5）；ROC-AUC 衡量不同閾值下的分類區分能力</td></tr><tr><td>迴歸：連續數值</td><td>MAE 平均絕對誤差；MAPE 平均絕對百分比誤差；MSE 平方誤差平均；RMSE 平方根；R² 解釋變異比例（相對於平均值基準）</td></tr></tbody></table>
<h4>迴歸指標的公式</h4>
<p>設誤差 e＝實際值 y−預測值，共 n 筆：MAE＝Σ|e|/n；MSE＝Σe²/n；RMSE＝√MSE；MAPE＝平均(|e/y|)×100%；R²＝1−殘差平方和／總平方和。</p>
<h4>數字範例</h4>
<p>預測 3 位客戶的月費，實際值 60、80、100，預測值 70、75、90，誤差為 −10、＋5、＋10。</p>
<table><thead><tr><th>指標</th><th>計算</th><th>結果</th></tr></thead><tbody>
<tr><td>MAE</td><td>(10＋5＋10)/3</td><td>約 8.33（平均差 8.33 元）</td></tr>
<tr><td>MSE</td><td>(100＋25＋100)/3</td><td>75</td></tr>
<tr><td>RMSE</td><td>√75</td><td>約 8.66（單位回到元）</td></tr>
<tr><td>MAPE</td><td>(10/60＋5/80＋10/100)/3</td><td>約 10.97%</td></tr>
<tr><td>R²</td><td>實際值平均 80，總平方和＝400＋0＋400＝800；殘差平方和＝225；1−225/800</td><td>約 0.72</td></tr></tbody></table>
<h4>怎麼讀這些指標</h4>
<ul><li>MAE 直接是「平均錯多少」，容易解釋；MSE／RMSE 因為平方，<b>對大誤差懲罰更重</b>。</li>
<li>MAPE 是百分比誤差，方便跨尺度比較，但<b>實際值為 0 時無法計算</b>，需特別處理。</li>
<li>R² 越接近 1 越好；若模型比「永遠預測平均值」還差，R² 會<b>小於 0</b>。</li>
<li>分類指標中，ROC-AUC 看的是模型在各種閾值下區分兩類的能力：0.5 約等於隨機猜測，越接近 1 越好。</li></ul>
<p><b>英文對照：</b>MAE＝Mean Absolute Error、MSE＝Mean Squared Error、RMSE＝Root MSE、MAPE＝Mean Absolute Percentage Error、R²＝R-squared、AUC＝Area Under the Curve。</p>`,{mark:'指標公式｜Lab1 第24–25頁'}),
 topic('模型選擇要符合預測和決策目標','understand',`<p>預測下月顧客消費金額是迴歸，應採 MAE、RMSE 等；預測是否流失是分類，應看 Precision、Recall、F1 等。先從交叉驗證結果選模型，再用同一份測試資料比較，下一節將把結果翻譯成企業行動。</p>`) ]},
'6-6':{lead:'模型分數只是工具。完成預測後，企業要決定該聯繫哪些客戶與如何配置挽留成本，因此需用指標及錯誤代價解讀結果。',steps:[
 topic('先看管理目標，而後看模型分數','must',`<p><b>重點：</b>模型分數是為管理目標服務。找出可能流失的客戶，是為了採取挽留行動，所以要依<b>兩種錯誤的成本</b>來決定看哪個指標。</p>
<h4>兩種錯誤的代價</h4>
<table><thead><tr><th>錯誤</th><th>意思</th><th>管理上的後果</th></tr></thead><tbody>
<tr><td>FN（False Negative，漏判）</td><td>客戶其實會流失，模型卻說不會</td><td>沒有人去挽留，未來營收損失</td></tr>
<tr><td>FP（False Positive，誤報）</td><td>客戶其實不會流失，模型卻說會</td><td>白白花客服人力與優惠預算</td></tr></tbody></table>
<p>想少漏掉流失者，就看 <b>Recall（召回率）</b>；想避免浪費預算，就看 <b>Precision（精確率）</b>；需要兩者兼顧，看 <b>F1</b>。</p>
<h4>HW1 三個模型的比較</h4>
<table><thead><tr><th>HW1 模型</th><th>表現與含意</th></tr></thead><tbody><tr><td>Baseline 決策樹</td><td>Accuracy 約0.782，Recall 約0.353，找到的流失者少</td></tr><tr><td>Oversampling 決策樹（正式模型）</td><td>Recall 約0.783，兼顧 Precision</td></tr><tr><td>Undersampling 決策樹</td><td>Recall 約0.82，但 Precision 與 F1 較低</td></tr></tbody></table>
<h4>怎麼解讀</h4>
<ul><li>測試集有 374 位真正的流失者。Baseline 的 Recall 約 0.353，代表只抓到約 132 位，其餘約 242 位被漏掉；雖然 Accuracy 0.782 看起來不錯，但這是因為多數客戶本來就不會流失。</li>
<li>Oversampling 決策樹的 Recall 約 0.783，約抓到 293 位，漏判大幅減少，是「抓到流失者」與「少誤報」之間較平衡的選擇。</li>
<li>Undersampling 的 Recall 更高（約 0.82），但代價是 Precision 與 F1 降低，也就是誤報變多。</li></ul>
<p>正式模型依交叉驗證與可解釋性選定；測試結果只用於最終評估，不用來挑模型。</p>
<p><b>英文對照：</b>Recall 召回率、Precision 精確率、False Positive 偽陽性、False Negative 偽陰性、Baseline 基準模型。</p>`,{mark:'作業商業分析｜為何關注 Recall、討論 FP／FN 成本（Lab1 第3頁）'}),
 topic('實際混淆矩陣與 F1 分析','understand',`<p>正式模型：TP＝293、FP＝277、FN＝81、TN＝758，共1,409筆。</p><table><thead><tr><th>指標</th><th>計算與商業解讀</th></tr></thead><tbody><tr><td>Recall</td><td>293/374≈0.783，實際流失者約78% 被辨識</td></tr><tr><td>Precision</td><td>293/570≈0.514，標記高風險的顧客約51% 真流失</td></tr><tr><td>Accuracy</td><td>(293+758)/1409≈0.746</td></tr><tr><td>F1</td><td>586/944≈0.621，優於一律預測流失的0.420及一律預測不流失的0</td></tr></tbody></table><p>F1 沒有統一及格線，需與同任務基準及成本比。若聯繫每位客戶成本為5元、每位被留住價值20元，需在預期真正挽留成功率和接觸數等限制下比較淨效益。</p>`,{widget:'cm'}),
 topic('模型解釋與輸出資料供下一個 Lab','must',`<p><b>重點：</b>預測完要做兩件事：<b>解釋模型</b>，以及<b>輸出預測結果給 Lab 2 使用</b>。特徵重要度只能告訴你「模型多常用這個特徵」，不能證明因果。</p>
<h4>特徵重要度（Feature Importance）</h4>
<p>決策樹可以視覺化，也能算出每個特徵的重要度，數值越高代表模型在切分時越依賴這個特徵。HW1 中重要度最高的是 <b>Contract_Month-to-month（約 0.68）</b>，其次是光纖與年資。這提供一個管理線索：月租合約、光纖、年資短的客戶是流失的高風險族群。</p>
<p><b>限制：</b>重要度高只代表「模型用到它很多次」，不代表「改變這個特徵就會改變流失」。例如月租合約的客戶更容易流失，可能是因為他們沒有綁約，而不是合約型態本身造成流失。要證明因果需要額外的實驗或證據。</p>
<h4>輸出預測檔</h4>
<p>最後從測試資料匯出 <code>hw1_predictions.csv</code>，每位客戶保留三欄：</p>
<table><thead><tr><th>欄位</th><th>意義</th><th>範例（示意）</th></tr></thead><tbody>
<tr><td>customerID</td><td>客戶識別碼，用來連接其他資料表</td><td>A001</td></tr>
<tr><td>predicted_churn</td><td>預測類別（Yes／No）</td><td>Yes</td></tr>
<tr><td>churn_probability</td><td>預測為流失的機率</td><td>0.82</td></tr></tbody></table>
<p>為什麼要保留這三欄：<b>customerID</b> 讓 Lab 2 能把客服抱怨與同一位客戶配對；<b>predicted_churn</b> 與 <b>churn_probability</b> 提供風險資訊，機率比單純 Yes／No 更能排序「最該先聯繫誰」。下一單元就用這份檔案開始探索客戶抱怨。</p>
<p><b>英文對照：</b>Feature Importance 特徵重要度、Probability 機率、Causation 因果關係、export 匯出。</p>`,{mark:'作業紅字｜hw1_predictions.csv 與三個欄位（第3–4頁）'}) ]},
'7-1':{lead:'Lab1 知道誰可能流失，Lab2（Explain）要了解客戶提出哪些抱怨。首先把不同資料源依同一客戶對齊，再做統計。',steps:[
 topic('資料為什麼要合併？','must',`<p><b>重點：</b>預測結果在一張表，客服留言在另一張表，兩張表只有透過<b>共同的識別碼 customerID</b> 才能對上同一位客戶，所以要先合併（merge）才能一起分析。</p>
<h4>兩份資料各有什麼</h4>
<table><thead><tr><th>資料表</th><th>內容</th><th>能回答的問題</th></tr></thead><tbody>
<tr><td>Telco 客戶表（含 Lab 1 的預測檔）</td><td>合約類型、月費、網路服務、歷史流失、predicted_churn 等</td><td>這位客戶是什麼樣的人？風險高不高？</td></tr>
<tr><td>客服留言表（合成資料）</td><td>customerID 與中文 complaint_text</td><td>這位客戶在抱怨什麼？</td></tr></tbody></table>
<p>單看留言，不知道留言者是月租還是兩年約；單看客戶表，不知道他們在不滿什麼。合併後才能回答「<b>月租客戶最常抱怨哪一類問題？</b>」這類管理問題。</p>
<h4>這個 Lab 的做法</h4>
<ol><li>從 Lab 1 的測試資料抽取對應客戶，作業約 <b>250 則</b>留言（用來控制後面 API 的使用量）。</li>
<li>依 customerID 把留言連接到客戶特徵。</li>
<li>排除無效留言（例如空白、無法判讀）。</li>
<li><b>合併前後都要檢查：</b>是否有重複的 customerID、是否有缺失、合併後筆數是否符合預期（例如兩邊各 250 筆、全部配對成功，合併後應仍是 250 筆）。</li></ol>
<p>合併後筆數異常，通常代表鍵不唯一或有配對失敗；若沒檢查就直接分析，後面的統計都會有誤。</p>
<p><b>英文對照：</b>Merge／Join 合併、Key 鍵（用來對應的欄位）、Duplicate 重複、complaint_text 客訴文字。</p>`,{mark:'紅字｜範例資料、作業資料（Lab2 第3頁）；第17頁資料配對與篩選'}),
 topic('用共同鍵合併兩個 DataFrame','must',`<p><b>重點：</b>用 <code>merge</code> 依共同的鍵（key）連接兩個 DataFrame。要決定兩件事：<b>how（保留哪些列）</b>與<b>validate（檢查鍵是否如預期唯一）</b>。</p>
<pre>test_ids.merge(complaints, on="customerID",
               how="inner", validate="one_to_one")</pre>
<h4>參數逐一說明</h4>
<ul><li><b>on：</b>指定共同鍵，這裡是 customerID。兩個表都必須有這個欄位。</li>
<li><b>how：</b>決定保留哪些列。</li>
<li><b>validate：</b>要求 Pandas 檢查鍵的對應關係是否符合預期；不符合就報錯。</li></ul>
<h4>how 的四種常用值（數字範例）</h4>
<p>假設左表（客戶表）有 ID：A、B、C、D；右表（留言表）有 ID：B、C、D、E。</p>
<table><thead><tr><th>how</th><th>保留的 ID</th><th>說明</th></tr></thead><tbody>
<tr><td>inner</td><td>B、C、D（交集）</td><td>兩表都有才保留，本作業使用</td></tr>
<tr><td>left</td><td>A、B、C、D</td><td>保留左表全部，A 沒有留言，留言欄位呈 NaN</td></tr>
<tr><td>right</td><td>B、C、D、E</td><td>保留右表全部</td></tr>
<tr><td>outer</td><td>A、B、C、D、E（聯集）</td><td>兩邊全部保留，沒配到的填 NaN</td></tr></tbody></table>
<h4>validate="one_to_one" 為什麼重要</h4>
<p>表示左右兩邊的 customerID 都應該各自唯一，一位客戶最多對應一則留言。如果留言表中 B 出現兩次，merge 會產生兩列 B，總列數悄悄增加，後面的次數與比例都會算錯。加上 <code>validate</code> 後，只要有重複就直接報錯，讓你立刻發現問題。</p>
<p><b>英文對照：</b>inner join 內部連接（交集）、left join 左連接、outer join 外部連接（聯集）、one_to_one 一對一。</p>`),
 topic('合併後做分類數目與分組平均','must',`<p><b>重點：</b>合併後最常做的是<b>「先分組，再統計」</b>。<code>groupby</code> 把資料依某欄分成幾組，再對每組計算筆數、平均或總和，用來回答「不同客群有什麼差異」。</p>
<table><thead><tr><th>方法</th><th>用途</th></tr></thead><tbody><tr><td>value_counts()</td><td>各類別的筆數</td></tr><tr><td>groupby("Contract")</td><td>依合約類型建立分組</td></tr><tr><td>get_group("Month-to-month")</td><td>取出其中一組的記錄</td></tr><tr><td>groupby()[欄位].mean()/sum()/size()</td><td>每組計算平均、總和或筆數</td></tr></tbody></table>
<pre>df["Contract"].value_counts()                      # 各合約人數
df.groupby("Contract")["MonthlyCharges"].mean()    # 各合約平均月費
# 可接 .sort_values(ascending=False) 由大到小排序</pre>
<h4>用 Telco 資料看輸出</h4>
<table><thead><tr><th>Contract</th><th>value_counts（人數）</th><th>groupby 平均月費</th></tr></thead><tbody>
<tr><td>Month-to-month</td><td>3,875</td><td>66.40</td></tr>
<tr><td>Two year</td><td>1,695</td><td>60.77</td></tr>
<tr><td>One year</td><td>1,473</td><td>65.05</td></tr></tbody></table>
<h4>三個常搞混的函式</h4>
<ul><li><b>size()</b>：每組的筆數（包含缺失值）。</li><li><b>mean()</b>：每組平均，例如月租客戶平均月費 66.40 元。</li><li><b>sum()</b>：每組總和，例如每組月費加總（可用來估計營收貢獻）。</li></ul>
<p><b>為什麼分組有用：</b>整體平均月費可能掩蓋不同客群的差異；分組後才看得出月租客戶比兩年約客戶月費高（66.40 對 60.77），也才能接著問「這群人為什麼流失率高」。</p>
<p><b>英文對照：</b>groupby 分組、aggregate 彙總、mean 平均、sum 總和、size 筆數、sort_values 排序。</p>`,{mark:'藍色提示框｜分組統計（第4–5頁）',figure:true}),
 topic('看懂輸出的統計表','understand',`<table><thead><tr><th>合約</th><th>客戶數／比例</th><th>平均月費</th></tr></thead><tbody><tr><td>月租</td><td>3,875／55.0%</td><td>66.40</td></tr><tr><td>一年約</td><td>1,473／20.9%</td><td>65.05</td></tr><tr><td>兩年約</td><td>1,695／24.1%</td><td>60.77</td></tr></tbody></table><p>分組後要選擇計數、平均或比例來回答管理問題。這些結果可用下一節的圖表呈現。</p>`) ]},
'7-2':{lead:'取得分組統計後，下一步是用適合的圖表讓管理者比較、理解分布與關係。',steps:[
 topic('依管理問題選擇圖種','must',`<p><b>重點：</b>圖種要<b>依想回答的問題</b>來選，不是依個人喜好。選錯圖種，讀者會誤解資料。</p>
<h4>兩個繪圖套件的關係</h4>
<ul><li><b>Matplotlib（plt）：</b>基礎繪圖工具。圖由畫布（Figure）和座標系統（Axes）構成，可以細部控制每個元素，但設定較繁瑣。</li>
<li><b>Seaborn（sns）：</b>建立在 Matplotlib 上，與 Pandas DataFrame 整合，預設樣式比較美觀，幾行程式就能畫出統計圖。</li></ul>
<table><thead><tr><th>想回答的問題</th><th>適合圖種</th><th>Telco 例子</th></tr></thead><tbody>
<tr><td>時間趨勢</td><td>Line plot 折線圖</td><td>各月新增客戶數</td></tr>
<tr><td>類別比較</td><td>Bar chart 長條圖</td><td>三種合約各有幾位客戶（3,875／1,473／1,695）</td></tr>
<tr><td>數值變數關係</td><td>Scatter plot 散佈圖</td><td>tenure 與 MonthlyCharges 的關係</td></tr>
<tr><td>數值分布</td><td>Histogram 直方圖、箱型圖</td><td>MonthlyCharges 集中在哪個範圍</td></tr>
<tr><td>類別組成與相關性</td><td>百分比堆疊圖、熱圖等</td><td>各合約的抱怨類別組成；欄位之間的相關係數熱圖</td></tr></tbody></table>
<h4>各圖的重點</h4>
<ul><li><b>折線圖</b>的橫軸是有順序的（通常是時間），點與點相連才有意義。</li><li><b>長條圖</b>的橫軸是類別，比較高低；類別沒有順序時，可依高度排序以方便閱讀。</li><li><b>散佈圖</b>每個點是一位客戶，看兩個數值欄是否有趨勢。</li><li><b>直方圖</b>把數值切成區間（bins）計算各區間的筆數，看形狀、集中處與離群值。</li><li><b>熱圖（Heatmap）</b>用顏色深淺表示數值大小，常用於相關係數矩陣。</li></ul>
<p><b>英文對照：</b>Line plot 折線圖、Bar chart 長條圖、Scatter plot 散佈圖、Histogram 直方圖、Boxplot 箱型圖、Heatmap 熱圖。</p>`,{mark:'圖例｜第6–10頁繪圖套件與圖種（Lab2）'}),
 topic('Matplotlib 的常見操作','must',`<p><b>重點：</b>Matplotlib 用 <code>plt.函式()</code> 畫圖，核心要記得「畫什麼（plot／scatter）」與「怎麼排版（subplot）」，以及<b>每張圖都要有標示</b>。</p>
<table><thead><tr><th>函式</th><th>關鍵參數／功能</th></tr></thead><tbody>
<tr><td>plt.plot(x,y,...)</td><td>折線；marker 點的形式、color 顏色、linestyle 線型</td></tr>
<tr><td>plt.scatter(x,y,...)</td><td>散佈；s 點大小、c 顏色、marker 形狀、alpha 透明度、label 標籤</td></tr>
<tr><td>plt.subplot(2,1,1)</td><td>2列×1欄中的第1張圖</td></tr></tbody></table>
<h4>範例程式</h4>
<pre>import matplotlib.pyplot as plt

plt.subplot(2, 1, 1)                      # 2 列 1 欄的第 1 張
plt.scatter(df["tenure"], df["MonthlyCharges"],
            s=10, alpha=0.4, label="customers")
plt.title("Tenure vs MonthlyCharges")     # 圖名
plt.xlabel("tenure (months)")             # X 軸標示
plt.ylabel("MonthlyCharges")              # Y 軸標示
plt.legend()                              # 顯示圖例

plt.subplot(2, 1, 2)                      # 第 2 張
plt.plot([1, 2, 3], [10, 20, 15], marker="o", linestyle="--")
plt.show()</pre>
<h4>參數怎麼用</h4>
<ul><li><b>alpha：</b>0（全透明）到 1（不透明）。7,043 位客戶的點會互相重疊，把 alpha 設成 0.3–0.5 可看出點的密集處。</li><li><b>s：</b>點的大小；<b>c：</b>點的顏色（可依另一個欄位上色）。</li><li><b>subplot(列, 欄, 第幾張)：</b>subplot(2,1,1) 表示整張畫布分成 2 列 1 欄，現在畫第 1 張。</li></ul>
<h4>讀者需要看到的內容</h4>
<p>每張圖要有<b>圖名、座標軸標示、圖例或樣本數</b>，讓讀者知道在比較什麼、單位是什麼、資料範圍多大。Matplotlib 也支援圓餅圖、螺旋圖、雷達圖等；Seaborn 另提供箱型圖、熱圖、迴歸圖、分布圖，並有內建資料集可透過 <code>load_dataset</code> 取得。</p>
<p><b>英文對照：</b>title 圖名、xlabel／ylabel 軸標籤、legend 圖例、alpha 透明度、marker 標記。</p>`),
 topic('Seaborn 的常見操作','must',`<p><b>重點：</b>Seaborn 最常用的概念是 <b>hue（依某個類別欄位上色分組）</b>。只要一個參數，就能把不同客群畫在同一張圖上比較。</p>
<table><thead><tr><th>函式</th><th>參數</th></tr></thead><tbody>
<tr><td>sns.scatterplot</td><td>hue 顏色分組、style 形狀、size 大小、palette 配色、alpha 透明度</td></tr>
<tr><td>sns.lineplot</td><td>hue、style、markers、dashes、errorbar 不確定性／變異</td></tr>
<tr><td>sns.histplot</td><td>hue、bins 分箱、multiple 多類呈現方式、kde 核密度估計</td></tr></tbody></table>
<h4>範例程式與解釋</h4>
<pre>import seaborn as sns

# 散佈圖：用 Churn 決定顏色
sns.scatterplot(data=df, x="tenure", y="MonthlyCharges",
                hue="Churn", alpha=0.5)

# 直方圖：不同 Contract 的月費分布
sns.histplot(data=df, x="MonthlyCharges", hue="Contract",
             bins=30, multiple="stack", kde=False)</pre>
<ul><li><b>data=df, x=, y=：</b>指定資料表和要畫的欄位，不必像 Matplotlib 一個一個傳入欄位資料。</li>
<li><b>hue：</b>依該欄位的類別上色。例如 hue="Churn" 時，流失客戶與未流失客戶用不同顏色，可看出流失者是否集中在 tenure 小的位置。</li>
<li><b>style／size：</b>用不同形狀或大小再多一個分組維度。</li>
<li><b>bins：</b>直方圖要切幾個區間；太少看不到細節，太多會雜亂。</li>
<li><b>multiple：</b>多個類別重疊時的呈現方式，如 "stack"（堆疊）、"dodge"（並排）。</li>
<li><b>kde：</b>在直方圖上加一條平滑的分布曲線（Kernel Density Estimation，核密度估計）。</li>
<li><b>errorbar：</b>lineplot 預設會畫出每個點的不確定性範圍，用來表示資料的變異。</li></ul>
<p><code>sns.set_palette()</code> 可設定整體配色；具體顏色與圖形美化屬於理解即可，考試重點在於知道每個參數的<b>功能</b>。</p>
<p><b>英文對照：</b>hue 色相（分組著色）、palette 色盤、bins 分箱、KDE 核密度估計、errorbar 誤差線。</p>`,{mark:'第8–10頁範例程式及圖表'}),
 topic('如何避免因樣本大小造成誤讀？','understand',`<p>比較三種合約的抱怨組成時，月租客戶有3,875位而兩年約1,695位，直接比較筆數會受群組大小影響。可將每組各類筆數除以該組總數，畫100%堆疊長條圖或各組比例圖，才能比較組成；若要規劃工作量，實際筆數仍有價值。</p><p>圖表能說明客群特徵，但留言文字尚未結構化，下一節將理解以語言模型分類的資料交換方式。</p>`) ]},
'7-3':{lead:'客戶留言是非結構化文字；要批次取得分類結果，課程示範 Python 與語言模型服務如何傳遞資料。',steps:[
 topic('API 如何交換資料？','must',`<p><b>重點：</b>API 是兩個程式之間約定好的「溝通規則」。<b>你的程式送出 Request（請求），服務處理後回傳 Response（回應）</b>；用 API Key 證明你有權使用。</p>
<h4>名詞解釋</h4>
<table><thead><tr><th>名詞</th><th>意思</th><th>在本 Lab 中</th></tr></thead><tbody>
<tr><td>API（Application Programming Interface）</td><td>程式與服務交換資料的規則</td><td>Python 與 Groq 的語言模型服務溝通</td></tr>
<tr><td>Request 請求</td><td>呼叫端送出的輸入與任務</td><td>客服留言＋分類規則</td></tr>
<tr><td>Response 回應</td><td>服務回傳的結果或錯誤</td><td>預測類別與需求摘要</td></tr>
<tr><td>API Key 金鑰</td><td>驗證使用權限的密碼</td><td>存在 Colab Secrets，不可公開</td></tr></tbody></table>
<h4>一次完整流程（示意）</h4>
<ol><li>Python 讀到一則留言：「網路已經修好，但聯絡客服三次都沒回覆」。</li>
<li>程式把這則留言與分類指令組成請求（Request），連同 API Key 送給 Groq 服務。</li>
<li>服務驗證金鑰後，呼叫語言模型處理。</li>
<li>服務回傳回應（Response），例如 <code>{"predicted_issue": "C3", "customer_need": "改善客服回覆速度"}</code>。</li>
<li>Python 把結果存進 DataFrame，繼續處理下一則。</li></ol>
<p><b>為什麼要用 API：</b>語言模型很大，不可能在自己的電腦跑；透過 API 就能把「大量留言」交給雲端模型批次處理，自己只負責整理資料與接收結果。</p>
<p><b>補充：</b>課程總覽提到 Gemini，但 Lab 2 的投影片實作採用 Groq。無論用哪個服務，Request／Response／API Key 的觀念相同。</p>
<p><b>英文對照：</b>Request 請求、Response 回應、API Key 金鑰、endpoint 服務端點、JSON 資料交換格式。</p>`,{mark:'流程表｜Request、Response、API Key（Lab2 第11頁）'}),
 topic('認識課堂 API 請求與回應的結構','understand',`<p>課堂在 GroqCloud 註冊金鑰後存入 Colab Secrets（名稱 Groq），由 userdata.get 取得。金鑰屬敏感憑證，應安全保存，分享作業或截圖時遮蔽。</p><pre># 課堂程式片段（示意）
client = Groq(api_key=userdata.get("Groq"))
response = client.chat.completions.create(
  model=MODEL,
  messages=[{"role":"system","content":SYSTEM_PROMPT},
            {"role":"user","content":complaint_text}],
  response_format={"type":"json_object"}, temperature=0.2)
result = json.loads(response.choices[0].message.content or "{}")</pre><p>messages 提供規則與資料；model 指定模型；temperature 越低通常隨機性較低；json_object 要求 JSON 格式；json.loads 將 JSON 文字轉成 Python 字典。reasoning_effort 可控制模型推理程度（依模型而異）。</p>`,{mark:'課堂示範｜GroqCloud、Colab Secrets（第12–13頁）'}),
 topic('批次處理與資料品質','must',`<p><b>重點：</b>要處理幾百則留言，不能只寫「一次送一則」就結束，還要處理<b>速率限制（Rate Limit）</b>、<b>失敗重試</b>，並檢查<b>回傳內容品質</b>。</p>
<h4>速率限制是什麼</h4>
<p>Rate limit 是服務對使用量的上限，避免被大量請求塞爆。講義示例模型 openai/gpt-oss-20b 當時的免費配額為：</p>
<table><thead><tr><th>限制</th><th>數值</th></tr></thead><tbody>
<tr><td>每分鐘請求數</td><td>30</td></tr><tr><td>每日請求數</td><td>1,000</td></tr><tr><td>每分鐘 tokens</td><td>8,000</td></tr><tr><td>每日 tokens</td><td>200,000</td></tr></tbody></table>
<p>配額是講義當時的服務設定，會隨時間改變，重點是理解「為什麼要有速率限制及如何配合」。</p>
<h4>用數字理解批次安排（估算示例）</h4>
<ul><li>250 則留言、每則 1 次請求，共 250 次，低於每日 1,000 次的上限。</li>
<li>每分鐘最多 30 次，250 次至少需要 250÷30≈8.3 分鐘，也就是約 9 分鐘。</li>
<li>若假設每次請求約用 300 tokens，8,000÷300≈26 次／分鐘，會比 30 次更早碰到 tokens 上限，所以實際速度要看 tokens。（300 tokens 只是假設值。）</li></ul>
<h4>批次處理的做法</h4>
<ol><li><b>分批執行：</b>每處理一批就暫停，避免超過每分鐘上限。</li>
<li><b>保存已完成的 ID：</b>中途中斷後可以接續，不必重新處理已完成的留言，也不會重複消耗配額。</li>
<li><b>重試失敗的紀錄：</b>網路錯誤或超過速率時，等一下再試；仍失敗就標記起來。</li>
<li><b>檢查品質：</b>JSON 格式正確只代表「能被程式讀取」，還要確認欄位值有效：predicted_issue 是不是 C1–C5 之一、customer_need 是否空白或離題。失敗的標記或重新處理。</li></ol>
<p><b>英文對照：</b>Rate limit 速率限制、Token 詞元（模型計算用量的單位）、Retry 重試、Batch 批次。</p>`) ]},
'7-4':{lead:'API 能把留言送給模型，但模型需要統一的分類規則。此節先定義標準，再理解需求摘要及結果檢核。',steps:[
 topic('Prompt 的設計法則','must',`<p><b>重點：</b>Prompt 是給模型的指令。好的 Prompt 有五個要素：<b>Role、Task、Context、Examples、Format</b>；設計原則是<b>清晰、具體、反覆實驗</b>。</p>
<table><thead><tr><th>要素</th><th>意思</th><th>客服分類中的例子</th></tr></thead><tbody>
<tr><td>Role 角色</td><td>要模型扮演誰</td><td>你是電信公司的客服分析員</td></tr>
<tr><td>Task 任務與規則</td><td>要做什麼、遵守哪些規則</td><td>每則留言只選一個主要訴求，類別限定為 C1–C5</td></tr>
<tr><td>Context 背景</td><td>必要的背景資訊</td><td>各代碼代表的意思與判斷邊界</td></tr>
<tr><td>Examples 範例</td><td>示範輸入與正確輸出</td><td>「帳單多收 200 元」→ C1</td></tr>
<tr><td>Format 輸出格式</td><td>要用什麼格式回答</td><td>JSON：predicted_issue 與 customer_need</td></tr></tbody></table>
<h4>三個原則</h4>
<ul><li><b>清晰（Clarity）：</b>避免模糊字詞，一次交代一件事。</li><li><b>具體（Specificity）：</b>明確指出對象、限制與成果，例如「只選主要訴求」比「分類一下」更明確。</li><li><b>反覆實驗（Iteration）：</b>很少一次寫對，要用一批樣本測試，看錯在哪，再修改指令。</li></ul>
<h4>範例 Prompt（示意）</h4>
<pre>你是電信公司客服分析員。
任務：閱讀客戶留言，選出「主要訴求」，只能選一類：
C1 價格與帳單、C2 網路品質、C3 客服服務、C4 合約與續約、C5 其他。
並用一句話根據原文寫出 customer_need，不可加入原文沒有的內容。
輸出：只回傳 JSON，欄位為 predicted_issue 與 customer_need。</pre>
<p>這段 Prompt 同時包含 Role、Task、Format；若加入 2–3 個範例留言，就補上 Examples。</p>
<p><b>英文對照：</b>Prompt 提示詞、Role 角色、Context 背景、Examples 範例、Format 格式。</p>`,{mark:'提示圖｜角色、任務、背景、範例、格式與清晰、具體、實驗（Lab2 第14頁）'}),
 topic('統一的五類抱怨代碼','must',`<p><b>重點：</b>要讓模型的分類可以統計，類別必須<b>事先固定</b>。本作業定義 C1–C5 五類，每則留言<b>只選一類主要訴求</b>。</p>
<table><thead><tr><th>代碼</th><th>主要訴求</th><th>典型關鍵內容</th><th>留言例子（示意）</th></tr></thead><tbody>
<tr><td>C1</td><td>價格與帳單</td><td>費用、扣款、退款</td><td>「這個月帳單多收了 200 元」</td></tr>
<tr><td>C2</td><td>網路品質</td><td>斷線、訊號、速度</td><td>「晚上網路一直斷線」</td></tr>
<tr><td>C3</td><td>客服服務</td><td>態度、等待、回覆或處理</td><td>「打電話等了很久都沒人接」</td></tr>
<tr><td>C4</td><td>合約與續約</td><td>契約、續約、取消及條件</td><td>「想取消合約，但不知道違約金」</td></tr>
<tr><td>C5</td><td>其他服務問題</td><td>帳號、功能或設定等其餘事項</td><td>「帳號密碼忘記，無法登入」</td></tr></tbody></table>
<h4>為什麼要固定類別、只選一類</h4>
<ul><li>固定類別才能統計各類各有幾則、各客群的組成。若模型每次自創名稱（如「斷線」、「網路慢」），無法合併計算。</li>
<li>只選一類，才能保證每則留言在統計時只計算一次，各類加總剛好等於總則數。</li></ul>
<h4>多個問題時怎麼選：看「主要訴求」</h4>
<p>例如：「網路已經修好，但聯絡客服三次都沒回覆」同時提到 C2（網路）與 C3（客服）。但網路問題已經解決，客戶現在要的是客服回覆，所以主要訴求是 <b>C3</b>。判斷時要看<b>客戶「現在最希望解決什麼」</b>，而不是看哪個關鍵字最先出現。</p>
<p><b>英文對照：</b>Category 類別、Primary issue 主要問題、predicted_issue 預測的抱怨類別。</p>`,{mark:'作業第17頁明列 C1–C5 與主要訴求'}),
 topic('customer_need 的原文依據與輸出驗證','must',`<p><b>重點：</b>customer_need 是「用一句話描述客戶希望改善什麼」，<b>內容必須由留言原文支持</b>，不可以自行加料；輸出前要用規則檢查。</p>
<h4>好的與不好的 customer_need</h4>
<table><thead><tr><th>留言原文</th><th>customer_need</th><th>判斷</th></tr></thead><tbody>
<tr><td>晚上上網常斷線</td><td>改善夜間連線穩定性</td><td>正確：只整理原文意思</td></tr>
<tr><td>晚上上網常斷線</td><td>要求退還本月費用</td><td>錯誤：原文沒有提到退費，是模型自己加的</td></tr>
<tr><td>晚上上網常斷線</td><td>（空白）</td><td>錯誤：未產生需求</td></tr></tbody></table>
<h4>輸出驗證清單</h4>
<ul><li><b>predicted_issue</b> 必須是 C1–C5 其中之一（不可出現 C6、「網路」等其他值）。</li>
<li><b>customer_need</b> 不空白，並且與原始留言一致。</li>
<li>每則留言一列，<b>customerID 不重複</b>。</li>
<li>發現錯誤的結果要標記，或重新執行該筆。</li></ul>
<p>這些檢查可以用 Pandas 寫成條件，例如 <code>~df["predicted_issue"].isin(["C1","C2","C3","C4","C5"])</code> 找出不合法的類別，用 <code>df["customerID"].duplicated()</code> 找出重複的 ID。</p>
<h4>匯出檔案</h4>
<p>匯出 <code>hw2_complaints.csv</code>，欄位為 <b>customerID、predicted_issue、customer_need</b>。customerID 讓 Lab 3 能和 Lab 1 的預測結果再合併，因此這份檔案是下一個 Lab 的資料基礎。</p>
<p><b>英文對照：</b>Evidence 證據、Validation 驗證、Duplicate 重複、isin 判斷是否在清單內。</p>`,{mark:'紅字｜customerID、predicted_issue、customer_need（第18頁）'})]},
'7-5':{lead:'分類完成後，不能只看模型是否給出了結果；需要驗證分類是否正確、統計是否能代表真實問題，才能形成商業建議。',steps:[
 topic('分類品質：用人工標籤驗證預測','must',`<p><b>重點：</b>LLM 給出答案不代表答案正確。要由人依同一套 C1–C5 規則<b>另外標註一批標準答案</b>，再和模型的預測比對，才知道分類品質。</p>
<h4>流程</h4>
<ol><li>抽出一批留言（例如 50 則），由人依 C1–C5 規則標註 true label（真實類別）。</li>
<li>把同一批留言的模型預測與人工標籤放在一起比對。</li>
<li>建立混淆矩陣，計算 Accuracy，以及每一類的 Precision、Recall、F1。</li></ol>
<h4>為什麼只看 Accuracy 不夠</h4>
<p>若總 Accuracy 很高，但某個少數類別（例如 C4）幾乎都被分錯，只看 Accuracy 會被多數類別的表現掩蓋。因此要看<b>每一類的 F1</b>，並用 <b>Macro-F1</b> 或 Weighted-F1 做總結。</p>
<h4>數字範例</h4>
<p>五類的 F1 分別是 0.9、0.8、0.7、0.6、0.5。</p>
<ul><li><b>Macro-F1</b>＝各類 F1 的算術平均＝(0.9＋0.8＋0.7＋0.6＋0.5)/5＝<b>0.70</b>。每一類權重相同，少數類表現差會明顯拉低分數。</li>
<li><b>Weighted-F1</b>＝依各類樣本數加權。若各類樣本數為 100、80、40、20、10（共 250 則），則加權後＝(0.9×100＋0.8×80＋0.7×40＋0.6×20＋0.5×10)/250＝199/250≈<b>0.80</b>，高於 Macro-F1，因為樣本多的前幾類表現較好。</li></ul>
<p>所以 Macro-F1 較能反映「每一類都分得好」，Weighted-F1 則偏向樣本數多的類別。</p>
<p><b>英文對照：</b>Ground truth／True label 真實標籤、Confusion Matrix 混淆矩陣、Macro-F1 宏平均 F1、Weighted-F1 加權 F1。</p>`,{mark:'紅字｜LLM 分類品質作為加分項（Lab2 第18頁）；分類指標源自 AI 2／Lab1'}),
 topic('將五類統計轉為問題與需求分析','understand',`<p>用 Pandas 計算 C1–C5 筆數與比例，畫類別分布圖及不同客群組成圖，再依主要抱怨及需求提出服務改善。若混淆矩陣顯示 C2 常被誤成 C3，檢查定義／提示詞的分類邊界，使用獨立人工標記樣本驗證改良後的分類品質。</p>`),
 topic('合成資料及 LLM 結果有哪些限制？','must',`<p><b>重點：</b>分析結果能不能推廣，取決於資料與方法的限制。報告要<b>誠實說明限制</b>，並提供樣本數與查核方式，不能把小樣本的結果直接說成全體客戶都這樣。</p>
<h4>三類限制</h4>
<table><thead><tr><th>限制來源</th><th>可能的問題</th><th>報告時該怎麼做</th></tr></thead><tbody>
<tr><td>合成資料（Synthetic data）</td><td>留言是人工或模型生成的，用字可能比真實客訴更規則，分布也可能與真實不同</td><td>說明資料是合成的，結論不直接代表真實客群</td></tr>
<tr><td>LLM 分類結果</td><td>受 Prompt 與模型影響，可能分錯，也可能生成原文沒有的需求</td><td>以人工標註樣本驗證，列出分類準確度</td></tr>
<tr><td>小樣本</td><td>250 則留言中的結果，不能保證在全部客戶也成立</td><td>報告樣本數、選樣方式，避免過度推論</td></tr></tbody></table>
<h4>範例</h4>
<p>人工抽查 20 則，模型全對（20/20＝100%），這只代表「這 20 則都對」，不代表模型在所有客戶留言上的準確率就是 100%。樣本越少，結論越不穩定。</p>
<h4>報告時要提供的資訊</h4>
<ul><li>樣本數與抽樣方式（隨機？還是挑選過？）。</li><li>分類的限制與已知錯誤類型（例如 C2 與 C3 常混淆）。</li><li>必要的人工查核比例。</li></ul>
<p>Lab 3 會把「流失預測」與「客戶抱怨」一起當成策略的依據，所以資料正確性與驗證更重要。</p>
<p><b>英文對照：</b>Synthetic data 合成資料、Generalization 推廣、Sample size 樣本數、Limitation 限制。</p>`,{mark:'作業明列｜合成資料、LLM 分類結果的分析限制（第17頁）'}) ]},
'8-1':{lead:'Predict 與 Explain 已產生預測及抱怨資料。Decide 要用 LLM 提出可執行、可檢查的挽留策略，第一步是設計清楚的任務指令。',steps:[
 topic('從 Prompt Design 到 Prompt Engineering','must',`<p><b>重點：</b>Prompt Design 是「把指令寫出來」；Prompt Engineering 是「<b>用測試與評估，一輪一輪把指令改好</b>」。差別在於有沒有迭代與評估。</p>
<p>Prompt Design 需要角色、任務、背景、範例及格式。Prompt Engineering 進一步透過測試、評估、修正改善輸出品質。</p>
<div class="flow"><div>Design<br>定義需求</div><b>→</b><div>Test<br>取得輸出</div><b>→</b><div>Evaluate<br>依準則比較</div><b>→</b><div>Refine<br>修正再測</div></div>
<h4>四個步驟在做什麼</h4>
<ol><li><b>Design：</b>先寫出目標、對象、限制與成果規格。</li><li><b>Test：</b>用 Prompt 實際跑出一份輸出。</li><li><b>Evaluate：</b>依事先訂好的準則檢查，例如有沒有針對客群、有沒有具體做法、數字是否正確。</li><li><b>Refine：</b>針對不合格的地方修改 Prompt，再回到 Test。</li></ol>
<h4>三個設計原則</h4>
<table><thead><tr><th>原則</th><th>意思</th><th>範例</th></tr></thead><tbody>
<tr><td>Clarity 清晰</td><td>避免模糊字詞</td><td>「寫好一點」改成「用三個條列、每點不超過 30 字」</td></tr>
<tr><td>Specificity 具體</td><td>交代對象、限制、成果</td><td>「針對月租且光纖、年資 12 個月內的客戶提出挽留方案」</td></tr>
<tr><td>Structure 結構</td><td>指定欄位、標題或 JSON 結構，降低遺漏</td><td>要求輸出「客群／問題／行動／KPI」四個欄位</td></tr></tbody></table>
<p><b>為什麼需要迭代：</b>第一版 Prompt 很少剛好寫對，只有把輸出拿來和準則對照，才知道 Prompt 少交代了什麼，下一版才有改進方向。</p>
<p><b>英文對照：</b>Prompt Design 提示詞設計、Prompt Engineering 提示詞工程、Iterate 迭代、Evaluate 評估、Refine 修正。</p>`,{mark:'紅色箭頭｜Lab3 Prompt Engineering 迭代流程（第3頁）'}),
 topic('三種 Prompt 技巧與 Lab3 的重點','must',`<p><b>重點：</b>三種技巧差別在「<b>有沒有給範例</b>」與「<b>有沒有要求逐步推理</b>」。Lab 3 的重點是在最基本的 Zero-shot 上，補強背景、限制條件與輸出要求。</p>
<table><thead><tr><th>技巧</th><th>做法</th><th>適合情境</th></tr></thead><tbody><tr><td>Zero-shot</td><td>不給範例，直接描述任務</td><td>一般問答、摘要、內容生成</td></tr><tr><td>Few-shot</td><td>提供少量輸入輸出示例</td><td>分類、固定格式、規則示範</td></tr><tr><td>Chain-of-Thought</td><td>引導多步推理並給出判斷依據</td><td>多條件推理、方案比較、複雜決策</td></tr></tbody></table>
<h4>用同一個任務比較三種寫法（示意）</h4>
<ul><li><b>Zero-shot：</b>「請針對月租客戶提出三個挽留方案。」模型只靠指令本身與自己的知識回答。</li>
<li><b>Few-shot：</b>先給 1–2 個「客群 → 方案」的範例，例如「兩年約客戶 → 提供續約禮」，再要求模型照這個格式回答新客群。範例決定了輸出的樣子，所以適合固定格式或分類。</li>
<li><b>Chain-of-Thought（CoT）：</b>在指令中加入「請先列出判斷依據，再比較方案，最後給出建議」，要求模型把推理步驟寫出來，適合需要比較多個條件的決策。</li></ul>
<h4>Lab 3 在做什麼</h4>
<p>Lab 3 著重在 Zero-shot 基礎上改善三件事：<b>背景（Context）</b>——提供客群與統計資料、<b>限制條件（Constraints）</b>——例如預算與不可編造數字、<b>輸出要求（Output）</b>——指定欄位與格式，然後觀察輸出品質是否提升。</p>
<p><b>英文對照：</b>Zero-shot 零範例、Few-shot 少量範例、Chain-of-Thought 思維鏈（逐步推理）。</p>`,{mark:'深藍色 LAB 3 FOCUS（第4頁）'}),
 topic('對照練習：從模糊指令到可查核企劃','understand',`<p>原指令「幫我規劃校園活動」，缺少對象、時程、場地、預算與成果規格。改良指令指定角色，為80位學生規劃半日迎新、教室及戶外廣場、預算20,000元，以繁體中文列流程、分工、物資估價、風險備案、出席與滿意度 KPI。</p><p>更完整的回答可提供時程、10組等可檢查安排及費用加總，仍需人工確認場地及估價。題目的重點是辨認情境、限制、任務拆解與評估方式，範例數字僅是案例。</p>`,{mark:'Before／After 並列與成果比較（第5–6頁）'}) ]},
'8-2':{lead:'提示詞清楚後，還要把跨任務固定的規則與當次分析資料分開管理。這樣每次問題可以不同，系統的限制仍然適用。',steps:[
 topic('System Prompt 的四個設計要素','must',`<p><b>重點：</b>System Prompt 放的是「<b>每一次對話都要遵守的固定規則</b>」。公式：<b>System Prompt＝角色＋回答規範＋輸出結構＋行為限制</b>。</p>
<table><thead><tr><th>要素</th><th>定義</th><th>例子</th></tr></thead><tbody>
<tr><td>Role</td><td>共用角色定位</td><td>你是客戶留存分析師</td></tr>
<tr><td>Response Rules</td><td>回答規範</td><td>繁中、具體可執行</td></tr>
<tr><td>Output Structure</td><td>輸出結構</td><td>已知條件、待確認、建議</td></tr>
<tr><td>Constraints</td><td>行為限制</td><td>不編造數據，假設需標示</td></tr></tbody></table>
<h4>四個要素各自負責什麼</h4>
<ul><li><b>Role：</b>決定回答的立場與專業角度（留存分析師會從客群與風險分析，而不是寫行銷文案）。</li>
<li><b>Response Rules：</b>規定語言、語氣與詳細程度，例如繁體中文、做法要能執行。</li>
<li><b>Output Structure：</b>規定每次回答的段落或欄位，讓輸出一致，方便比較不同版本。</li>
<li><b>Constraints：</b>規定「不可以做什麼」，例如不能編造數據、做假設時必須明確標示。這一項能降低 LLM 幻覺（Hallucination）造成的風險。</li></ul>
<h4>合併成一份 System Prompt（示意）</h4>
<pre>你是客戶留存分析師。
請使用繁體中文，建議必須具體、可執行。
輸出分成三段：已知條件、待確認事項、建議行動。
不得編造數據；若需要假設，請標示為「假設」。</pre>
<p><b>為什麼要和 User 訊息分開：</b>這些規則在不同問題之間不變，放在 System 裡只需寫一次；每次要分析的客群與問題，才放在 User 訊息中。</p>
<p><b>英文對照：</b>System Prompt 系統提示、Constraint 限制、Hallucination 幻覺（模型生成沒有依據的內容）。</p>`,{mark:'深藍公式條｜System Prompt＝角色＋回答規範＋輸出結構＋行為限制（Lab3 第7頁）'}),
 topic('Message Roles：模型如何接收對話','must',`<p><b>重點：</b>送給語言模型的對話，是一個由多則訊息組成的清單，<b>每則訊息都有 role（誰說的）與 content（說了什麼）</b>。三種 role 負責的事不一樣。</p>
<table><thead><tr><th>role</th><th>訊息功能</th><th>例子</th></tr></thead><tbody>
<tr><td>system</td><td>共用角色、規格與限制</td><td>你是客戶留存分析師，不得編造數據</td></tr>
<tr><td>user</td><td>當次問題、資料及具體要求</td><td>客群統計摘要＋「請提出三個挽留策略」</td></tr>
<tr><td>assistant</td><td>模型歷史回覆、後續追問的脈絡</td><td>模型上一輪給出的策略</td></tr></tbody></table>
<pre>messages = [
 {"role":"system", "content": SYSTEM_PROMPT},
 {"role":"user", "content": data_text + prompt_text}
]</pre>
<h4>程式逐行解釋</h4>
<ul><li><code>messages</code> 是一個清單（list），裡面每個元素是一個字典（dict）。</li>
<li>第一則 role＝system，內容是 <code>SYSTEM_PROMPT</code>（固定規則）。</li>
<li>第二則 role＝user，內容是 <code>data_text + prompt_text</code>：把整理好的統計資料（Context）與這次的問題接在一起。</li></ul>
<h4>多輪對話怎麼運作</h4>
<p>模型本身不會記得上一輪。若要追問，必須把先前的 assistant 回覆和新的 user 問題一起放進 messages：</p>
<pre>messages = [
 {"role":"system",    "content": SYSTEM_PROMPT},
 {"role":"user",      "content": "客群摘要…請提出策略"},
 {"role":"assistant", "content": "（上一輪模型的策略）"},
 {"role":"user",      "content": "請把成本估算寫得更具體"}
]</pre>
<p>這樣模型才知道「更具體」是指上一輪那份策略。</p>
<p><b>英文對照：</b>role 角色、content 內容、messages 訊息清單、multi-turn 多輪對話。</p>`,{mark:'第9頁 Message Roles 及底部提示'}),
 topic('指令衝突與回應完整性','must',`<p><b>重點：</b>當 system 與 user 的指示互相衝突，<b>通常應優先遵守 system 的規範</b>；另外要檢查回答有沒有被截斷（<code>finish_reason</code>）。</p>
<h4>指令衝突的例子</h4>
<table><thead><tr><th>訊息</th><th>內容</th></tr></thead><tbody>
<tr><td>system</td><td>不得編造數字；使用繁體中文</td></tr>
<tr><td>user</td><td>請改用英文，並寫出一份完整、精確的預算表（但沒有提供任何數據）</td></tr></tbody></table>
<p>符合預期的回答：維持繁體中文，並指出「目前沒有預算數據，無法提供精確預算，需要補充資料；以下僅提供框架，假設會標示為假設」。不符合的回答：照 user 要求改英文、憑空編出各項金額。</p>
<p><b>注意：</b>指令優先級不保證模型一定遵守，模型仍可能出錯，所以仍需用<b>證據檢核（Evidence Check）</b>確認輸出。</p>
<h4>finish_reason：回答有沒有完整</h4>
<table><thead><tr><th>finish_reason</th><th>意思</th><th>該怎麼處理</th></tr></thead><tbody>
<tr><td>stop</td><td>模型自然結束</td><td>可正常使用，仍需檢核內容</td></tr>
<tr><td>length</td><td>達到詞元（token）上限而被截斷</td><td>回答可能只寫到一半，不能當成完整策略；需提高上限或縮短輸入再重跑</td></tr></tbody></table>
<p>例如策略要求寫「目標、做法、成本、KPI」四段，結果只有前兩段，且 finish_reason 是 length，就不應直接採用。</p>
<p><b>英文對照：</b>Conflict 衝突、Priority 優先級、finish_reason 結束原因、Truncate 截斷、Token 詞元。</p>`,{mark:'第8頁兩欄對照不符合／符合 System 指引'}),
 topic('如何分配實際挽留任務內容？','understand',`<p>System 放固定分析角色、回答規範、輸出欄位、事實限制；User 放每次的客群摘要與分析指令。若不同批次要共享規則，只換 user 資料即可。下一小節會先生成可驗證的客群摘要，再把它投入訊息。</p>`) ]},
'8-3':{lead:'有清楚規範還不夠，正確的 Context 是可信分析的前提。Python 負責精確資料整理，LLM 負責解讀並提出決策建議。',steps:[
 topic('Data → Context → LLM 的完整流程','must',`<p><b>重點：</b>可信的分析要分工：<b>Python 負責精確計算，Context 負責提供依據，LLM 負責解讀並提出建議</b>。不要直接把原始資料丟給 LLM 要它算。</p>
<h4>流程五步</h4>
<ol><li><b>取得原始資料：</b>從 CSV 或紀錄讀入。</li>
<li><b>整理：</b>用 Python 依 customerID 對齊、去重及清理。</li>
<li><b>計算：</b>算出數量、比例、交叉群組等統計。</li>
<li><b>寫成 Context：</b>整理成有定義與限制的統計摘要。</li>
<li><b>交給 LLM：</b>讓它解釋結果並提出建議。</li></ol>
<h4>為什麼不讓 LLM 自己算</h4>
<p>LLM 擅長語言，不保證精確計數與計算。數字若由 LLM 自己得出，可能算錯或被捏造；先由 Python 算好，LLM 只做「解讀」，錯誤的機會就少很多。後面的 Evidence Check 就是要確認 LLM 引用的數字確實來自資料。</p>
<h4>三種容易混淆的資料</h4>
<table><thead><tr><th>資料</th><th>意思</th><th>管理用途</th></tr></thead><tbody>
<tr><td>歷史 Churn</td><td>真實已發生的流失</td><td>分析過去哪些客群流失率高</td></tr>
<tr><td>predicted_churn／churn_probability</td><td>模型預測未來的流失風險</td><td>決定未來要優先聯繫誰</td></tr>
<tr><td>客戶的抱怨及需求</td><td>Lab 2 整理出的問題與需求</td><td>決定挽留策略的內容</td></tr></tbody></table>
<p><b>特別注意：</b>歷史 Churn＝Yes 的客戶已經離開了，不能把他們當成「現在還能接觸的挽留名單」；挽留對象應該是預測風險高、但目前仍在網的客戶。</p>
<p><b>英文對照：</b>Context 脈絡（提供給模型的背景資料）、Hallucination 幻覺、Pipeline 流程管線。</p>`,{mark:'深藍色重點｜Python 整理統計、Context 提供依據、LLM 解讀（第14頁）',figure:true}),
 topic('例一：人次與人數、先去重才計算','must',`<p><b>重點：</b><b>人次</b>是「報名／參加的筆數」，<b>人數</b>是「實際有幾個人」。同一個人參加兩場，人次算 2、人數只算 1。<b>沒有去重就直接計算，結果會錯。</b></p>
<h4>題目數字</h4>
<p>75 人報名活動。上午場 30 筆、下午場 50 筆，兩場共 <b>80 人次</b>；其中 12 名學生兩場都參加。</p>
<table><thead><tr><th>項目</th><th>算式</th><th>結果</th></tr></thead><tbody>
<tr><td>實際出席人數</td><td>80 人次 − 12 位重複＝</td><td><b>68 位</b></td></tr>
<tr><td>未出席人數</td><td>75 − 68＝</td><td><b>7 位</b></td></tr>
<tr><td>出席率</td><td>68 ÷ 75≈</td><td><b>90.7%</b></td></tr>
<tr><td>只參加上午</td><td>30 − 12＝</td><td>18 位</td></tr>
<tr><td>只參加下午</td><td>50 − 12＝</td><td>38 位</td></tr>
<tr><td>兩場都參加</td><td></td><td>12 位</td></tr></tbody></table>
<p>驗算：18＋38＋12＝68，與實際出席人數相符。</p>
<h4>沒有去重會發生什麼</h4>
<p>若把 80 筆當成 80 位，出席率變成 80÷75≈<b>106.7%</b>，超過 100% 顯然不合理；不僅數字錯，後續解讀也會錯，例如誤以為「全部人都來了還有多出來的人」，進而錯誤建議增加預算。正確的摘要應告訴模型：68 位出席、7 位未出席，再依此提改善方案。</p>
<h4>Pandas 做法</h4>
<pre>df["student_id"].nunique()                 # 不重複的人數
df.drop_duplicates(subset="student_id")    # 一人只留一列</pre>
<p><b>英文對照：</b>Deduplicate 去重、Unique 不重複、nunique 不重複值個數、drop_duplicates 刪除重複列。</p>`,{mark:'深紅錯誤數字｜80位、106.7%、錯誤分群（第15頁）'}),
 topic('例二：電信客群先做單一條件統計','understand',`<p>課堂資料200位，歷史流失56位（28.0%），月費平均65.38、中位數71.82。分組可以找到相對高風險客群：</p><table><thead><tr><th>特徵</th><th>組別：人數／流失人數</th><th>流失率</th></tr></thead><tbody><tr><td>合約</td><td>月租110/51；一年37/4；兩年53/1</td><td>46.4%、10.8%、1.9%</td></tr><tr><td>網路</td><td>DSL 58/7；光纖96/46；無網路46/3</td><td>12.1%、47.9%、6.5%</td></tr><tr><td>年資</td><td>0–12:55/30；13–36:54/19；37+:91/7</td><td>54.5%、35.2%、7.7%</td></tr></tbody></table><p><code>pd.cut()</code> 將連續年資分箱；<code>idxmax()</code> 回傳最大值所在索引，方便找出最高流失率群組。</p>`),
 topic('交叉客群必須用逐筆資料計算','must',`<p><b>重點：</b>要知道「<b>同時符合兩個以上條件</b>」的客戶有幾位，必須<b>逐筆資料用條件遮罩（mask）篩選</b>；只靠各條件的單獨人數無法算出交集。</p>
<h4>為什麼單獨人數算不出交集</h4>
<p>課堂樣本共 200 位，其中月租客戶有 110 位、光纖客戶有 96 位。「月租且光纖」可能有幾位？最少 110＋96−200＝6 位，最多 96 位，範圍太大，只有逐筆檢查才知道確切人數。</p>
<h4>條件遮罩的寫法</h4>
<ul><li><b>AND（且）：</b>用 <code>&amp;</code>；<b>OR（或）：</b>用 <code>|</code>。</li>
<li>每個條件<b>一定要加括號</b>，否則運算順序會出錯。</li>
<li><code>between(0, 12, inclusive='both')</code> 表示 0 到 12 都包含。</li></ul>
<pre>mask = (df['Contract'].eq('Month-to-month')
        &amp; df['InternetService'].eq('Fiber optic')
        &amp; df['tenure'].between(0, 12, inclusive='both'))
segment = df[mask]</pre>
<h4>程式解釋與結果</h4>
<p>mask 是一欄 True／False，每位客戶只要三個條件都成立就是 True；<code>df[mask]</code> 只留下 True 的客戶，就是目標客群。</p>
<p>在課堂樣本中，「月租且光纖且 tenure 0–12 個月」的客戶有 <b>31 人</b>，其中 <b>22 人流失</b>，流失率＝22÷31≈<b>71.0%</b>，遠高於整體的 28.0%（56÷200），是很明確的高風險客群。</p>
<p>把這類<b>可重現、定義清楚</b>的單一條件與交叉統計提供給 LLM，策略才有證據依據。</p>
<p><b>英文對照：</b>Mask 遮罩（布林條件篩選）、Boolean 布林值（True／False）、Intersection 交集、Segment 客群。</p>`) ]},
'8-4':{lead:'整理好 Context 後，可以讓管理者透過網頁使用同一個 Python 分析功能，不必每次改程式。Gradio 負責介面及事件連接。',steps:[
 topic('Python 函式與互動介面的分工','must',`<p><b>重點：</b>Gradio 是<b>做網頁操作介面的 Python 套件</b>。它只負責「輸入與顯示」，真正的計算仍是你寫的 Python 函式，兩者各司其職。</p>
<h4>流程</h4>
<ol><li>使用者在網頁上輸入文字或選擇選項，並按下按鈕。</li>
<li><b>Gradio</b> 把輸入的資料傳給指定的 Python 函式。</li>
<li><b>Python 函式</b>處理資料，並用 <code>return</code> 回傳結果。</li>
<li><b>Gradio</b> 把回傳值顯示在網頁的輸出元件上。</li></ol>
<h4>範例：to_upper</h4>
<p>範例函式 <code>to_upper</code> 把輸入文字轉成大寫：</p>
<pre>def to_upper(text):
    return text.upper()

to_upper("churn")     # 直接呼叫 → "CHURN"
# 用 Gradio 時，網頁上輸入 churn，按下按鈕，也會顯示 CHURN</pre>
<p>無論用 Python 直接呼叫，或透過網頁呼叫，背後<b>都是同一個函式</b>。Gradio 只是讓不會寫程式的人（例如管理者）也能操作。</p>
<h4>為什麼要做介面</h4>
<p>在 Lab 3，管理者可以在介面上選擇比較條件（A、B、C 階段），不必每次改程式碼；介面把使用者的選擇交給 Python 處理，再把 LLM 的策略輸出顯示出來。</p>
<p><b>英文對照：</b>Gradio 介面工具、function 函式、return 回傳、input／output 輸入／輸出、UI 使用者介面。</p>`,{mark:'流程圖｜Python 直接呼叫 vs Gradio 網頁（Lab3 第10頁）'}),
 topic('六種元件與用途','must',`<p><b>重點：</b>Gradio 的介面是由元件（Component）組合而成。要記得<b>每個元件的用途</b>，以及<b>Button 必須連結事件才會有作用</b>。</p>
<table><thead><tr><th>Component</th><th>用途／常見參數</th><th>使用時機</th></tr></thead><tbody>
<tr><td>Textbox</td><td>文字輸入／輸出；label、placeholder</td><td>讓使用者輸入問題，或顯示結果文字</td></tr>
<tr><td>Dropdown</td><td>固定選項；choices、value</td><td>選客群、選策略階段 A／B／C</td></tr>
<tr><td>Button</td><td>按鈕，須連結事件才具功能；variant</td><td>按下後才執行分析</td></tr>
<tr><td>Markdown</td><td>格式化文字、標題、顯示AI回答</td><td>顯示帶標題與條列的 LLM 策略</td></tr>
<tr><td>Dataframe</td><td>顯示、編輯表格；headers</td><td>顯示統計表或客戶清單</td></tr>
<tr><td>Slider</td><td>調整數字；minimum、maximum、value、step</td><td>調整預算、天數等數值</td></tr></tbody></table>
<h4>參數怎麼看</h4>
<ul><li><b>label：</b>元件上方的名稱。<b>placeholder：</b>尚未輸入時顯示的提示文字。</li>
<li><b>choices：</b>Dropdown 的選項清單；<b>value：</b>預設值。</li>
<li><b>minimum／maximum／step：</b>Slider 的最小值、最大值與每次調整的間隔。</li>
<li><b>headers：</b>Dataframe 的欄位名稱。</li></ul>
<h4>簡單範例</h4>
<pre>import gradio as gr
name   = gr.Textbox(label="客群名稱", placeholder="例如：月租光纖")
budget = gr.Slider(minimum=0, maximum=100000, value=20000, step=1000)
stage  = gr.Dropdown(choices=["A","B","C"], value="A")
btn    = gr.Button("產生策略")</pre>
<p>只放 Button 而不連結事件，按下去沒有任何反應，下一小節說明如何連結。</p>
<p><b>英文對照：</b>Component 元件、Textbox 文字框、Dropdown 下拉選單、Slider 滑桿、Dataframe 資料表。</p>`,{mark:'第11頁 Gradio 六種元件卡'}),
 topic('事件 click()：設定與實際執行的區別','must',`<p><b>重點：</b><code>click()</code> 只是「<b>先登記</b>：按下按鈕時要執行哪個函式」，真正執行發生在使用者按下按鈕的那一刻。<code>fn=函式名稱</code> 與 <code>fn=函式名稱()</code> 差別很大。</p>
<pre>def to_upper(text): return text.upper()
with gr.Blocks() as app:
    input_text = gr.Textbox()
    run_btn = gr.Button("Run")
    output_text = gr.Textbox()
    run_btn.click(fn=to_upper, inputs=input_text,
                  outputs=output_text)
app.launch()</pre>
<h4>兩個階段</h4>
<table><thead><tr><th>階段</th><th>發生什麼事</th></tr></thead><tbody>
<tr><td>設定階段（程式啟動時）</td><td><code>run_btn.click(...)</code> 只是註冊事件：告訴 Gradio「當按鈕被按下，請拿 input_text 的內容，丟給 to_upper，結果放到 output_text」。此時函式並未執行。</td></tr>
<tr><td>點擊階段（使用者按下按鈕）</td><td>依序進行：由 <b>inputs</b> 取得元件的值 → <b>fn</b> 執行 Python 函式 → 函式 <b>return</b> 回傳 → 由 <b>outputs</b> 更新介面。</td></tr></tbody></table>
<h4>最容易考的錯誤：fn=to_upper 與 fn=to_upper()</h4>
<ul><li><code>fn=to_upper</code>：傳入「函式本身」，讓 Gradio 之後在點擊時呼叫。<b>正確。</b></li>
<li><code>fn=to_upper()</code>：<b>在設定階段就立即執行</b>函式，而且沒有給參數會出錯，傳進去的也是執行後的結果而不是函式。<b>錯誤。</b></li></ul>
<h4>inputs 與 outputs 的對應</h4>
<p>inputs 的元件順序要對應函式的參數順序；函式 return 的值的數量要對應 outputs 元件的數量。例如函式 <code>return a, b</code> 回傳兩個值，outputs 就要有兩個元件。</p>
<p><b>英文對照：</b>Event 事件、callback 回呼函式、inputs 輸入元件、outputs 輸出元件、launch 啟動服務。</p>`,{mark:'淺藍重點｜fn=函式 vs fn=函式()；點擊→inputs→fn→return→outputs（第12頁）',widget:'gradio'}),
 topic('完整互動工具與資料保護','understand',`<p>Text Converter 可用 Textbox 收文字、Dropdown 選大小寫、Button 觸發、Markdown 顯示結果。可用相同原理建立 A/B/C 模式的策略展示介面。Blocks 定義版面，launch 啟動服務。課堂 share=True 可產生暫時公開連結，請避免公開金鑰或個人資料。</p>`,{mark:'深藍提示｜多個元件以 .click() 連結 Python（第13頁）'})]},
'8-5':{lead:'介面讓比較不同策略輸出變容易，但要用對照設計，才能分清「新增資料」和「修改 Prompt」哪個因素帶來變化。',steps:[
 topic('A／B／C 三階段共同的資料基礎','must',`<p><b>重點：</b>HW3 比較 A、B、C 三種條件，<b>三階段使用同一批 250 位客戶、同一個模型與設定</b>，只改要研究的那一項，這樣結果的差異才能歸因。</p>
<h4>資料從哪裡來</h4>
<p>HW3 依 customerID 整合：自己 HW1 的<b>預測機率與客戶特徵</b>，以及自己 HW2 的<b>抱怨分類與需求</b>。課堂的 200 位資料只是示範，作業不能用示範資料取代自己的資料，也不能重新抽樣或使用其他同學的成果。</p>
<table><thead><tr><th>階段</th><th>使用資訊</th><th>提示</th></tr></thead><tbody><tr><td>A</td><td>HW1 客戶特徵及流失預測</td><td>P1 基本版</td></tr><tr><td>B</td><td>A 的資料＋HW2 抱怨分類、需求</td><td>相同 P1</td></tr><tr><td>C</td><td>與 B 完全相同</td><td>P2 改良版</td></tr></tbody></table>
<h4>設計邏輯</h4>
<ul><li><b>A：</b>只有客戶特徵與流失預測，是最基本的 Context。</li>
<li><b>B：</b>在 A 上多加「客戶抱怨與需求」，其他不動，用來看<b>新增資料</b>帶來什麼改善。</li>
<li><b>C：</b>資料與 B 完全相同，只把 Prompt 從 P1 改成更完整的 P2，用來看<b>提示詞</b>帶來什麼改善。</li></ul>
<p>固定樣本、模型與其他設定（例如溫度參數）才有辦法比較；若每個階段使用不同的客戶，結果差異可能只是客戶不同。</p>
<p><b>英文對照：</b>Baseline 基準、Context 脈絡資料、P1／P2 提示詞版本一與二、Reproducibility 可重現性。</p>`,{mark:'紅字｜不可重新抽樣、使用其他同學成果或代以課堂示範資料（Lab3 第18頁）'}),
 topic('控制變因：A→B 與 B→C 各比較什麼？','must',`<p><b>重點：</b>實驗要<b>一次只改一個條件</b>，才能知道結果變化是哪個條件造成的。這叫控制變因（Controlled variable）。</p>
<table><thead><tr><th>比較</th><th>唯一變動</th><th>觀察目的</th></tr></thead><tbody><tr><td>A → B</td><td>增加抱怨資料，P1 固定</td><td>資料 Context 的影響</td></tr><tr><td>B → C</td><td>僅改善 P2，資料固定</td><td>Prompt 的影響</td></tr><tr><td>A → C</td><td>同時改變資料與 Prompt</td><td>可比較整體變化，不能分離個別因素</td></tr></tbody></table>
<h4>為什麼這樣設計</h4>
<ul><li><b>A→B：</b>兩者都用 P1，只差在 B 多了抱怨資料。若 B 的策略更貼近客戶問題，原因就是「新增的資料」。</li>
<li><b>B→C：</b>兩者資料相同，只差在 C 用了改良的 P2。若 C 的策略更具體、可執行，原因就是「Prompt 改善」。</li>
<li><b>A→C：</b>資料與 Prompt 兩樣都改，只能說「整體變好了」，<b>無法分辨是哪一個因素的貢獻</b>。</li></ul>
<h4>混淆變因（Confounding variable）</h4>
<p>若同時改變模型、提示詞、資料或溫度，就不知道輸出變好是哪一個改動的功勞，這些同時變動的因素稱為混淆變因。例如 B→C 時順便換了另一個模型，就無法判斷改善是來自 P2 還是新模型。</p>
<p><b>英文對照：</b>Controlled variable 控制變因、Confounding variable 混淆變因、Attribution 歸因。</p>`,{mark:'作業對照設計｜第18–19頁'}),
 topic('如何比較實際策略品質？','understand',`<p>P2 需將策略寫得具體、可核對。例如目標客群及證據、執行內容、成本與人力、試辦及對照方式、KPI（Key Performance Indicator，關鍵績效指標）。未知數字標記需查核，改善目標標為建議目標。</p><p>比較內容是否利用抱怨資料、是否有可執行方案、是否符合管理目標。較長的回答不等於正確，必須使用下一步 Evidence Check 核對。</p>`) ]},
'8-6':{lead:'有了 A／B／C 的策略比較，最後要確認 AI 引用的數字和主張都能由原始資料支持，才交由人做最終決策。',steps:[
 topic('Evidence Check：生成前與生成後的分工','must',`<p><b>重點：</b>Evidence Check（證據檢核）是「<b>把 LLM 實際寫出來的主張，拿回原始資料核對</b>」。資料準備得再好，LLM 仍可能引用錯誤，所以生成後一定要查。</p>
<h4>生成前與生成後各做什麼</h4>
<table><thead><tr><th>階段</th><th>工具</th><th>做什麼</th></tr></thead><tbody>
<tr><td>生成前</td><td>Python</td><td>整理並計算可信的 Context（正確的統計摘要），降低出錯機會</td></tr>
<tr><td>生成後</td><td>Pandas</td><td>逐項確認模型引用的統計、條件、推論是否與資料一致</td></tr></tbody></table>
<h4>為什麼生成前做好還不夠</h4>
<p>因為 LLM 可能發生<b>幻覺（Hallucination）</b>：即使給了正確資料，仍可能把數字抄錯、把單一條件套用到交叉條件、或寫出資料中沒有的結論。</p>
<h4>HW3 的要求與查核步驟</h4>
<p>要以自己的資料和<b>實際生成的回應</b>，進行<b>至少 3 項</b>證據查核，再提出最終策略、執行方式及 KPI。每一項查核要記錄：</p>
<ol><li>LLM 的原主張（例如「光纖且年資 13–36 個月有 54 人」）。</li>
<li>用 Pandas 重新計算的方式（條件遮罩）。</li>
<li>實際算出的數字。</li>
<li>差異與判定（PASS／FAIL）。</li>
<li>如果錯誤，修正後的內容。</li></ol>
<pre>n = ((df['InternetService'].eq('Fiber optic'))
     &amp; (df['tenure'].between(13, 36))).sum()   # 實際人數</pre>
<p>講義要求明列檢查結果與證據；查核結果也是最終策略可信度的依據。</p>
<p><b>英文對照：</b>Evidence Check 證據檢核、Hallucination 幻覺、PASS／FAIL 通過／未通過、Verify 驗證。</p>`,{mark:'紅字｜AI Hallucinations、驗證結果（AI 2第30、38頁）；Lab3第16、18–19頁查核規格'}),
 topic('逐項查核：看清楚單一條件與交叉客群','understand',`<table><thead><tr><th>AI 生成的主張</th><th>Pandas 查核</th><th>結果</th></tr></thead><tbody><tr><td>光纖且年資13–36有54人</td><td>28人（差26）</td><td>FAIL</td></tr><tr><td>月租且年資0–12有55人</td><td>51人（差4）</td><td>FAIL</td></tr></tbody></table><p>54及55恰是單一的年資群組人數。模型把單一條件套到交叉條件，需像 8-3 用 AND 遮罩逐筆篩選，重新計算交集。紀錄原主張、計算依據、實際數字、差異及修正結果。</p>`,{mark:'錯誤結果對照｜Lab3 第15頁以紅字列出錯誤數據'}),
 topic('從查核走向可信的管理決策','must',`<p><b>重點：</b>查核完還要分清楚<b>相關性（Correlation）與因果性（Causation）</b>：兩件事一起出現，不代表其中一件造成另一件。可信的決策要用<b>試辦、對照、追蹤 KPI</b>來證明。</p>
<h4>相關 vs 因果</h4>
<table><thead><tr><th>概念</th><th>意思</th><th>Telco 例子</th></tr></thead><tbody>
<tr><td>相關性</td><td>兩個變數一起變動</td><td>有網路抱怨的客戶，流失率較高</td></tr>
<tr><td>因果性</td><td>A 的改變確實導致 B 改變，需要額外證據</td><td>「改善網路」是否真的能降低流失，資料本身尚無法保證</td></tr></tbody></table>
<p>為什麼不能直接推因果：可能有第三個因素同時影響兩者。例如「光纖客戶」可能同時比較容易抱怨網路、也比較容易流失，原因也許是價格或競爭方案，而不是網路本身。</p>
<h4>從「發現」變成「有證據的建議」</h4>
<ol><li><b>鎖定高風險客群：</b>如月租且光纖、年資 12 個月內（課堂樣本流失率 71.0%）。</li>
<li><b>試辦方案：</b>只對部分客戶實施改善措施，例如加強夜間網路穩定或專人回覆。</li>
<li><b>設對照組：</b>另外保留一組相似客戶不實施措施，用來比較。</li>
<li><b>追蹤 KPI：</b>比較兩組的留存率、客戶滿意度等關鍵績效指標（Key Performance Indicator）。</li>
<li><b>由管理者決策：</b>AI 提供分析與建議，取捨與責任仍由人承擔。</li></ol>
<h4>完整流程回顧</h4>
<p><b>Predict（預測風險，Lab 1）→ Explain（解釋問題，Lab 2）→ Decide（以證據決策，Lab 3）</b>。三個 Lab 共用同一個 Telco 客戶流失案例，從「誰會流失」走到「為什麼」，再到「怎麼做」。</p>
<p><b>英文對照：</b>Correlation 相關性、Causation 因果性、Control group 對照組、KPI 關鍵績效指標、Pilot 試辦。</p>`) ]}
};
window.COURSE_FRAMES=frames;
window.COURSE_LESSONS=lessons;
})();
