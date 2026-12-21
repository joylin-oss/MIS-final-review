UNITS.push({id:6,title:'Lab 1 預測',en:'Predict: Python Machine Learning (Telco Churn)',
map:`<h3>本單元脈絡（三個 Lab 共用 Telco 客戶流失案例）</h3><div class="flow"><div><b>Lab 1 預測</b><br>誰可能流失？</div><b>→</b><div>Lab 2 解釋<br>他們在抱怨什麼？</div><b>→</b><div>Lab 3 決策<br>公司該做什麼？</div></div><div class="flow"><div>讀資料</div><b>→</b><div>前處理</div><b>→</b><div>切割</div><b>→</b><div>處理不平衡</div><b>→</b><div>建模調參</div><b>→</b><div>評估</div><b>→</b><div>匯出</div></div>`,
sections:[
{id:'6-1',t:'套件與資料觀察',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>Lab 1 的任務是：用電信公司的 <b>Telco 客戶資料</b>（7,043 位客戶、21 個欄位），預測<b>哪些客戶會流失（Churn）</b>。要做這件事，先認識四個常用的 Python 套件（可以想成四個工具箱）：</p>
<ul><li><b>numpy：</b>做數值運算，核心是多維陣列 ndarray。</li>
<li><b>pandas：</b>處理表格資料。Series 是一欄（一維），DataFrame 是一整張表（二維）。</li>
<li><b>matplotlib、seaborn：</b>畫圖，seaborn 建在 matplotlib 上，預設更好看。</li>
<li><b>sklearn（scikit-learn）：</b>機器學習：前處理、各種模型、評估指標都在這裡。</li></ul></div>
<div class="need"><p>拿到資料後不要急著建模，先花一分鐘「看資料」。下面五個指令就是看資料的標準動作（<b>df</b> 是你讀進來的那張表）：</p>
<table><tr><th>指令</th><th>會告訴你</th></tr>
<tr><td>df.head(10)</td><td>前 10 筆長什麼樣子</td></tr><tr><td>df.info()</td><td>每一欄的資料型態、有幾筆不是缺失</td></tr>
<tr><td>df.describe()</td><td>數值欄位的統計：平均、標準差、最小、最大、四分位數</td></tr><tr><td>df.nunique()</td><td>每一欄有幾種不同的值</td></tr><tr><td>df.isnull().sum()</td><td>每一欄有幾個缺失值</td></tr></table></div>
<div class="walk"><p>看資料時，依序問自己四個問題：</p><ol>
<li>有幾筆、幾欄？（7,043 筆、21 欄）</li>
<li>每欄是什麼型態？數字欄位有沒有被誤判成文字？</li>
<li>有沒有缺失值？</li>
<li><b>想預測的欄位（目標，Churn）分布如何？</b>Churn＝No 有 5,174 位（73.46%）、Yes 有 1,869 位（26.54%）。</li></ol>
<p>第 4 點非常重要：流失客戶只占約四分之一，這叫<b>類別不平衡</b>。如果模型什麼都不學，直接全猜「不流失」，準確率就有約 73%。所以之後<b>不能只看 Accuracy</b>。</p></div>
<div class="trap"><p><b>「基準線（Baseline）」思維：</b>一個模型的分數好不好，要先和「最笨的猜法」比。73% 聽起來不低，但和全猜不流失一樣，等於沒學到東西。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>DataFrame / Series</td><td>資料表／單一欄</td><td>pandas 的兩種基本結構</td></tr><tr><td>Churn</td><td>客戶流失</td><td>本 Lab 的預測目標</td></tr><tr><td>Class Imbalance</td><td>類別不平衡</td><td>某一類遠少於另一類</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>套件</th><th>用途</th></tr><tr><td>numpy</td><td>ndarray 數值運算</td></tr><tr><td>pandas</td><td>Series（一維）、DataFrame（二維表格）</td></tr><tr><td>matplotlib、seaborn</td><td>繪圖</td></tr><tr><td>sklearn（scikit-learn）</td><td>前處理、模型、評估</td></tr></table>
<pre>df = pd.read_csv(csv_path)
df.head(10)          # 前 10 筆
df.info()            # 欄位型態與非缺失數
df.describe()        # 數值欄位統計
df.nunique()         # 每欄不同值的個數
df.isnull().sum()    # 每欄缺失數</pre>
<div class="ex">Telco 資料 7,043 筆、21 欄。Churn：No 5,174（73.46%）、Yes 1,869（26.54%）。全部猜「不流失」就有約 73% 準確率，所以不能只看 Accuracy。</div>`},
{id:'6-2',t:'缺失值與型態轉換',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>缺失值</b>就是表格裡某一格沒有資料（NaN）。處理的基本想法：</p>
<ul><li>缺太多 → 補值可能失真，考慮刪掉那個欄位或那些列。</li><li>數值欄位 → 用平均數、中位數、眾數或插值補。</li><li>類別欄位 → 用眾數、KNN 等方式補。</li></ul>
<p>另外，<b>customerID</b> 每筆都不同，只是識別碼，沒有可以推廣到新客戶的規律，所以<b>不放進特徵</b>。但要另外保存，因為最後匯出預測結果時要靠它對應回每位客戶。</p></div>
<div class="need"><p>這一節最重要的是一個「陷阱故事」：<b>df.isnull().sum() 顯示 TotalCharges 缺失 0 筆，不代表真的沒有缺漏。</b>因為這一欄的型態是 object（文字），裡面有些格子其實是「空白字串」。空白字串不是 NaN，所以 isnull() 看不出來。</p></div>
<div class="walk"><p>HW1 實際的處理順序：</p><ol>
<li><b>df.info()</b> 發現 TotalCharges 是 object，但它明明該是數字，起疑。</li>
<li><b>df.isnull().sum()</b> 顯示 0 筆缺失，但這個結果在型態不對時不可信。</li>
<li>用 <b>pd.to_numeric(df["TotalCharges"], errors="coerce")</b> 轉成數字。「coerce」的意思是：轉不了的（例如空白字串）一律變成 NaN。</li>
<li>再看一次 isnull().sum()，現在出現 <b>11 筆</b> NaN。</li>
<li>檢查這 11 筆，發現 <b>tenure（年資）全是 0</b>：他們剛加入、還沒累積任何費用。</li>
<li>所以用 <b>fillna(0)</b> 補 0，比補平均數合理。補平均數會讓新客戶看起來累積了很多費用，嚴重高估。</li></ol></div>
<div class="trap"><p><b>補 0 不是「所有缺失值的標準做法」。</b>這裡補 0 是因為我們查明了原因（剛加入、費用確實是 0）。補值方式要看缺失的原因。<br>型態是 object 不代表要當類別欄位編碼，也不代表要刪掉；要先確認它「本來應該是什麼」。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>NaN / Missing value</td><td>缺失值</td><td>沒有資料的格子</td></tr><tr><td>Imputation</td><td>補值</td><td>用平均數等方式填補</td></tr><tr><td>object</td><td>物件（文字）型態</td><td>pandas 對文字欄位的型態</td></tr><tr><td>tenure</td><td>年資（在網月數）</td><td>客戶用了幾個月</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>情況</th><th>處理</th></tr><tr><td>缺失太多</td><td>考慮刪除欄位或資料列</td></tr><tr><td>數值欄位</td><td>平均數、中位數、眾數、插值</td></tr><tr><td>類別欄位</td><td>眾數、KNN 等</td></tr></table>
<pre>df["TotalCharges"] = pd.to_numeric(df["TotalCharges"], errors="coerce")
df["TotalCharges"] = df["TotalCharges"].fillna(0)</pre>
<p>TotalCharges 原本是 <code>object</code> 型態，內含空白字串，所以 <code>isnull()</code> 一開始顯示 0 缺失。轉成數值後出現 11 筆 NaN，它們的 <code>tenure</code> 都是 0（剛加入、尚未累積費用），因此補 0 比補平均數合理。</p>
<p><code>customerID</code> 每筆都不同，只是識別碼，不作為特徵（但要另外保存，匯出時用）。</p>
<div class="trap"><code>isnull()</code> 顯示 0 不代表資料沒有缺漏；空白字串不算 NaN。</div>`},
{id:'6-3',t:'編碼、縮放與特徵選取',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>模型只吃數字，所以要處理三件事：<b>編碼</b>（把文字類別變數字）、<b>縮放</b>（讓數字大小可比較）、<b>特徵選取</b>（挑出有用的欄位）。</p>
<h3>1. 編碼：三種把文字變數字的方法</h3>
<ul><li><b>Label Encoding：</b>每個類別換成一個整數（No→0、Yes→1）。數字大小沒有意義，只是代號。</li>
<li><b>Frequency Encoding：</b>用這個類別出現的頻率取代。</li>
<li><b>One-hot Encoding：</b>每個類別各開一欄，是該類就填 1，不是就填 0（pandas 用 pd.get_dummies）。</li></ul>
<h3>2. 縮放：讓不同欄位的數字大小可比較</h3>
<p>年資是 0–72、月費是 18–120、總費用可到好幾千。數字太大的欄位會壓過別人（對邏輯迴歸這類模型有影響）。兩種常見做法：</p>
<ul><li><b>標準化（StandardScaler，Z-score）：</b>轉成平均 0、標準差 1。</li><li><b>正規化（MinMaxScaler）：</b>壓縮到 0～1 之間。</li></ul></div>
<div class="need"><p>決策樹是依「門檻值」切分（例如年資是否大於 12），所以<b>不受尺度影響，不需要縮放</b>；邏輯迴歸則會受尺度影響，HW1 用標準化後的數值欄位。<br>
<b>特徵選取</b>是在特徵很多時，挑出真正有幫助的，避免雜訊。三大類方法：Filter（先用統計挑，快但較不精準）、Wrapper（用模型反覆試組合，慢但準）、Embedded（訓練時順便選）。</p></div>
<div class="walk"><p>兩個小計算，幫你記住縮放：</p><ol>
<li>一組數字 20, 50, 70, 100。平均＝60，標準差約 29.15。<br>Z-score：20 → (20−60)/29.15 ≈ <b>−1.37</b>；100 → (100−60)/29.15 ≈ <b>1.37</b>。</li>
<li>同一組做 Min-Max：最小 20、最大 100，範圍 80。<br>20 → 0；50 → (50−20)/80＝<b>0.375</b>；70 → <b>0.625</b>；100 → <b>1</b>。</li></ol>
<p>下方互動小工具可以輸入任意數字試試。</p>
<p><b>編碼選擇的情境：</b>付款方式有四種、沒有順序。如果用 Label Encoding 變成 0、1、2、3，模型會誤以為「3 比 0 大」，這是假順序，應改用 One-hot。但「郵遞區號」有 900 種值，若全部 One-hot，會長出 900 個欄位，維度爆炸、資料變得稀疏。</p></div>
<div class="trap"><p><b>縮放器只能在「訓練集」上 fit，再 transform 測試集。</b>如果切割前就用全部資料 fit，測試集的平均與標準差會洩漏進訓練流程（資料洩漏）。<br>講義把 Lasso、Ridge、Elastic Net 都列為 Embedded。嚴格來說，Ridge（L2）只把係數縮小、不會變成 0，Lasso（L1）與 Elastic Net 才能讓係數歸零、真正剔除特徵；但考試若問講義的分類，三者都列在 Embedded。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Standardization (Z-score)</td><td>標準化</td><td>平均 0、標準差 1</td></tr><tr><td>Normalization (Min-Max)</td><td>正規化</td><td>壓到 0–1</td></tr><tr><td>One-hot Encoding</td><td>獨熱編碼</td><td>每個類別一欄 0/1</td></tr><tr><td>Filter / Wrapper / Embedded</td><td>過濾／包裝／嵌入式</td><td>三類特徵選取方法</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>編碼</th><th>做法</th><th>注意</th></tr><tr><td>Label Encoding</td><td>No→0、Yes→1</td><td>用在無順序的多類別會引入假順序</td></tr><tr><td>Frequency Encoding</td><td>用出現頻率取代類別</td><td>頻率相同的類別分不開</td></tr><tr><td>One-hot Encoding</td><td>每類一欄 0/1（<code>pd.get_dummies</code>）</td><td>類別太多會維度爆炸</td></tr></table>
<table><tr><th>縮放</th><th>結果</th></tr><tr><td>StandardScaler</td><td>平均 0、標準差 1</td></tr><tr><td>MinMaxScaler</td><td>壓到 0–1</td></tr></table><div data-w="scale"></div>
<p>決策樹依門檻值切分，<b>不受尺度影響</b>；邏輯迴歸會受影響。縮放器只在訓練集 <code>fit</code>，再 <code>transform</code> 測試集。</p>
<table><tr><th>特徵選取</th><th>方法</th><th>特性</th></tr><tr><td>Filter</td><td>相關係數、卡方檢定</td><td>快，但較不精準</td></tr><tr><td>Wrapper</td><td>前向、後向、遞迴特徵消除（RFE）</td><td>反覆訓練模型，較慢</td></tr><tr><td>Embedded</td><td>Lasso、Ridge、Elastic Net</td><td>在訓練過程中完成</td></tr></table>
<div class="sup">嚴格說，Ridge（L2）只把係數縮小、不會變成 0；Lasso（L1）與 Elastic Net 才能讓係數歸零、真正剔除特徵。考試若問講義分類，三者都列在 Embedded。</div>`},
{id:'6-4',t:'資料切割與不平衡處理',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>資料切割</b>就是把資料分成「用來學習」和「用來考試」兩部分。常見比例：只分兩份時 80/20 或 70/30；加上驗證集時 80/10/10 或 60/20/20。程式長這樣：</p>
<pre>X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)</pre>
<ul><li><b>X 與 y：</b>X 是特徵（輸入），y 是答案（流失與否）。</li><li><b>test_size=0.2：</b>20% 拿去當測試集。</li>
<li><b>stratify=y：</b>切出來的訓練集與測試集，流失比例都和原資料差不多（不會剛好某邊流失者特別多）。</li>
<li><b>random_state=42：</b>固定亂數種子，讓每次切出來的結果相同、可重現。</li></ul>
<p>HW1 切成訓練集 5,634 筆、測試集 1,409 筆。</p></div>
<div class="need"><p>流失只有約 26.5%，模型容易偏向多數類（猜「不流失」就好）。所以要<b>處理不平衡</b>。三種做法：</p>
<table><tr><th>方法</th><th>做法</th><th>風險</th></tr><tr><td>隨機過抽樣 Oversampling</td><td>複製少數類的資料</td><td>容易過擬合</td></tr>
<tr><td>SMOTE</td><td>在少數類之間合成新的樣本</td><td>可能引入雜訊</td></tr><tr><td>欠抽樣 Undersampling（含 ENN）</td><td>刪減多數類</td><td>丟失資訊</td></tr></table></div>
<div class="walk"><p>HW1 訓練集原本：No 有 4,139、Yes 有 1,495。</p><ol>
<li>過抽樣後：兩類各 <b>4,139</b>（把 Yes 補到跟 No 一樣多）。</li>
<li>欠抽樣後：兩類各 <b>1,495</b>（把 No 砍到跟 Yes 一樣少）。</li></ol>
<p><b>順序一定是：先切割，再只對訓練集重抽樣。</b>測試集要保持原始比例，因為它代表真實世界。</p></div>
<div class="trap"><p><b>為什麼不能先對全部資料做 SMOTE 再切割？</b>合成出來的樣本，和它的「來源樣本」可能分到訓練集和測試集兩邊，測試集裡就等於藏有訓練資料的分身，測試分數會漂亮得不真實，這叫<b>資料洩漏</b>。<br><b>stratify=y 不會增加少數類的筆數</b>，只是讓兩邊比例一致；<b>random_state</b> 與標準化無關，只是讓結果可重現。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Oversampling / Undersampling</td><td>過抽樣／欠抽樣</td><td>增加少數類／減少多數類</td></tr><tr><td>SMOTE</td><td>合成少數類過抽樣</td><td>合成新樣本</td></tr><tr><td>stratify</td><td>分層抽樣</td><td>維持類別比例</td></tr><tr><td>Data Leakage</td><td>資料洩漏</td><td>測試資訊跑進訓練</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><pre>X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)</pre>
<p><code>stratify=y</code> 讓訓練與測試集的流失比例一致；<code>random_state</code> 讓結果可重現。常見比例 80/20、70/30；含驗證集時 80/10/10 或 60/20/20。HW1 切成 5,634／1,409 筆。</p>
<table><tr><th>方法</th><th>做法</th><th>風險</th></tr><tr><td>隨機過抽樣 Oversampling</td><td>複製少數類</td><td>可能過擬合</td></tr><tr><td>SMOTE</td><td>合成新的少數類樣本</td><td>可能引入雜訊</td></tr><tr><td>欠抽樣 Undersampling（含 ENN）</td><td>刪減多數類</td><td>丟失資訊</td></tr></table>
<div class="key">先切割，再<b>只對訓練集</b>重抽樣；測試集維持原始比例。</div>
<div class="ex">HW1 訓練集原本 No 4,139、Yes 1,495。Oversampling 後各 4,139；Undersampling 後各 1,495。</div>`},
{id:'6-5',t:'建模、調參與評估',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>Lab 1 建立的是<b>決策樹</b>：它像一連串「是非題」，例如「是月繳嗎？」→「年資超過 12 個月嗎？」一路問下去，最後得到「會流失／不會流失」。其他常見模型：隨機森林（很多棵樹投票）、KNN（看最近的 K 個鄰居）、SVM、神經網路、邏輯迴歸。以下是實作的四行程式：</p>
<pre>tree = DecisionTreeClassifier(max_depth=3, random_state=42)
tree.fit(X_train_over, y_train_over)
y_pred = tree.predict(X_test)               # 0/1 類別
y_prob = tree.predict_proba(X_test)[:, 1]   # 流失機率</pre>
<ol><li>建立一棵最深只有 3 層的樹（<b>max_depth=3</b>）。預設 <code>max_depth=None</code> 代表<b>不限制深度</b>，樹會一直往下分裂，直到每個葉節點都是純的（只剩一種類別），或節點樣本數少於 <code>min_samples_split</code>（預設 2）才停，因此容易過擬合。</li><li><b>fit</b>：用訓練資料「學習」。</li><li><b>predict</b>：對測試資料預測「類別」（0 或 1）。</li><li><b>predict_proba</b>：預測「機率」，[:, 1] 表示取「流失」那一欄的機率。</li></ol></div>
<div class="need"><p><b>超參數（Hyperparameter）</b>是訓練前由人設定的旋鈕（例如 max_depth），不是模型自己學出來的。調整它的目的：提高預測準確、避免過擬合或欠擬合、提高泛化能力。兩種常見方法：</p>
<ul><li><b>Grid Search：</b>把候選值的所有組合都試一遍。</li><li><b>Random Search：</b>從所有組合中隨機抽一部分來試。</li></ul>
<p>搭配<b>交叉驗證</b>，而且只用訓練集；測試集只留到最後評估。</p></div>
<div class="walk"><p>HW1 的調參做法：</p><ol>
<li>用 imblearn 的 <b>Pipeline</b> 把「過抽樣 ＋ 決策樹」包成一條流程，放進 GridSearchCV。</li>
<li>好處：每一折交叉驗證時，只對<b>那一折的訓練部分</b>做過抽樣，驗證部分保持原始比例，這樣驗證分數才可信。</li>
<li>結果最佳為 max_depth=3、criterion＝gini（gini 是樹用來衡量切分好壞的方式之一）。</li></ol>
<p><b>評估指標依任務選：</b>分類（預測類別）用 Accuracy、Precision、Recall、F1、ROC-AUC；迴歸（預測數字）用 MAE、MAPE、MSE、RMSE、R²。例如預測「客戶下個月的消費金額」是迴歸，要用 MAE、RMSE、R²，不能用 Precision、Recall。</p></div>
<div class="trap"><p><b>參數 vs 超參數：</b>參數是模型學出來的（樹的切分門檻、神經網路的權重）；超參數是人事先設的（max_depth）。<br><b>Grid vs Random：</b>前者窮舉指定組合，後者隨機抽部分組合。<br>關聯規則（mlxtend 的 apriori）屬於非監督式學習。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Decision Tree</td><td>決策樹</td><td>一連串是非題的模型</td></tr><tr><td>Hyperparameter</td><td>超參數</td><td>訓練前由人設定</td></tr><tr><td>Grid Search / Random Search</td><td>網格搜尋／隨機搜尋</td><td>窮舉／隨機抽組合</td></tr><tr><td>Pipeline</td><td>管線</td><td>把多個步驟串成一條流程</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>監督式：決策樹、隨機森林（多棵樹投票）、KNN、SVM、神經網路、邏輯迴歸。非監督式：分群、關聯規則（<code>mlxtend</code> 的 apriori）。</p>
<pre>tree = DecisionTreeClassifier(max_depth=3, random_state=42)
tree.fit(X_train_over, y_train_over)
y_pred = tree.predict(X_test)               # 0/1 類別
y_prob = tree.predict_proba(X_test)[:, 1]   # 流失機率</pre>
<p><b>Grid Search</b> 試完所有組合；<b>Random Search</b> 隨機抽組合。搭配交叉驗證，只用訓練集；HW1 用 Pipeline 讓每一折只對訓練部分過抽樣，最佳為 <code>max_depth=3</code>、<code>gini</code>。預設 <code>max_depth=None</code> 代表<b>不限制深度</b>，樹會一直往下分裂，直到每個葉節點都是純的（只剩一種類別），或節點樣本數少於 <code>min_samples_split</code>（預設 2）才停，因此容易過擬合。</p>
<table><tr><th>任務</th><th>指標</th></tr><tr><td>分類</td><td>Accuracy、Precision、Recall、F1、ROC-AUC</td></tr><tr><td>迴歸</td><td>MAE、MAPE、MSE、RMSE、R²</td></tr></table>`},
{id:'6-6',t:'結果解讀與商業決策',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>這一節要把模型數字「翻譯成商業語言」。HW1 比較了三個決策樹：</p>
<ul><li><b>Baseline 樹</b>（沒處理不平衡）：Accuracy 0.782 最高，但 Recall 只有 0.353，也就是只抓到約 35% 的流失客戶。</li>
<li><b>Oversampling 樹（正式模型）：</b>Recall 約 0.78。</li>
<li><b>Undersampling 樹：</b>Recall 約 0.82，但 Precision 與 F1 較低。</li></ul></div>
<div class="need"><p>為什麼挑 Oversampling 當正式模型？因為公司的目的是「找出會流失的客戶來挽留」，所以<b>漏掉流失客戶（FN）的代價最高</b>，要重視 Recall。FN 的成本是流失客戶沒被發現、失去未來營收；FP 的成本是多送優惠與關懷。但 Precision 也不能太低，否則預算會被浪費。選正式模型是依<b>交叉驗證結果與可解釋性</b>，不是依測試集成績。</p></div>
<div class="walk"><p>用正式模型的混淆矩陣自己算一遍：TN＝758、FP＝277、FN＝81、TP＝293（合計 1,409）。</p><ol>
<li><b>Recall</b>＝293／(293＋81)＝293／374≈<b>0.78</b>：抓到約 78% 的流失者。</li>
<li><b>Precision</b>＝293／(293＋277)＝293／570≈<b>0.51</b>：被標為流失的人，約 51% 真的流失。</li>
<li><b>Accuracy</b>＝(293＋758)／1,409≈<b>0.75</b>。</li></ol>
<p><b>情境：</b>主管看到 Baseline 的 Accuracy 0.78 高於正式模型 0.75，要求改用 Baseline。好的回應是：「Baseline 只抓到約 35% 的流失者，不符合挽留目標。」</p>
<p>樹的特徵重要度以 <b>Contract_Month-to-month 最高（約 0.68）</b>，其次是光纖與年資。最後匯出的 CSV 欄位是 customerID、predicted_churn、churn_probability，會成為 Lab 2、Lab 3 的輸入。</p></div>
<div class="trap"><p><b>特徵重要度不等於因果。</b>「月租客戶改簽年約，就一定能讓他們不流失」超出資料所能支持，這個模型只說明「月租」在預測流失時很重要。可以支持的說法，例如：月租且使用光纖的客群值得優先做進一步分析與試辦。<br>Accuracy 高不代表模型符合商業目標，要回到「錯誤的代價」。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Baseline</td><td>基準模型</td><td>比較用的最簡單模型</td></tr><tr><td>Feature Importance</td><td>特徵重要度</td><td>各欄位對預測的貢獻</td></tr><tr><td>FN / FP cost</td><td>漏抓／誤報成本</td><td>兩種錯誤的商業代價</td></tr><tr><td>churn_probability</td><td>流失機率</td><td>匯出給 Lab 2、3 的欄位</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>模型</th><th>特徵</th></tr><tr><td>Baseline 樹</td><td>Accuracy 0.782 最高，但 Recall 僅 0.353</td></tr><tr><td>Oversampling 樹（正式模型）</td><td>Recall 約 0.78</td></tr><tr><td>Undersampling 樹</td><td>Recall 約 0.82，Precision 與 F1 較低</td></tr></table>
<p>正式模型混淆矩陣：TN 758、FP 277、FN 81、TP 293。</p><div data-w="cm"></div>
<p><b>FN 成本</b>：流失客戶沒被發現，失去未來營收；<b>FP 成本</b>：多送優惠與關懷。流失預測通常重視 Recall，但 Precision 太低會浪費預算。</p>
<p>樹的重要度以 <code>Contract_Month-to-month</code> 最高（約 0.68），其次光纖、年資。<b>特徵重要度不代表因果。</b></p>
<p>匯出欄位：<code>customerID</code>、<code>predicted_churn</code>、<code>churn_probability</code>。</p>
<div class="key">選正式模型依<b>交叉驗證</b>結果與可解釋性，不依測試集成績挑。</div>
<h3>HW1 的 F1 表現如何？</h3><p>正式模型的 F1＝2×293／(2×293＋277＋81)≈<b>0.621</b>。在同一份測試集上，一律預測流失的 F1 約為 0.420，一律預測不流失則為 0。正式模型優於這兩個簡易基準，Recall 達 0.783，是否符合實際需求仍取決於候選模型表現、優惠預算和漏判成本。</p><p>參考 <a href="#u3/3-5">3-5 混淆矩陣與評估指標</a> 的 F1 分數判讀方法。</p>`}],
quiz:[
["6-2","df.isnull().sum() shows 0 missing values for TotalCharges, but the column's type is object. What is the most reasonable next step?","Convert it with pd.to_numeric(errors=\"coerce\") and then check for missing values again","空白字串會變 NaN 而現形。","Zero missing values means it passed the check; go straight to One-hot encoding and modeling","空白字串不算缺失。","Because the type is object, treat it as a categorical column and apply Label Encoding","那是目標變數。","Object columns cannot be used, so delete the whole column to avoid affecting the model","金額是數值，不應當類別。"],
["6-2","After the conversion there are 11 missing values, and all of those customers have tenure = 0. Why is filling with 0 more reasonable than filling with the mean?","They have just joined and have not accumulated any charges yet, so filling with the mean would badly overstate them","依欄位的業務意義決定。","Filling with 0 is the standard practice for numeric columns and works for any missing value","需視情境。","A decision tree splits on thresholds, so filling with the mean would stop the tree from working","錯誤。","Filling with 0 keeps the column's mean and standard deviation unchanged","會改變平均。"],
["6-1","The churn rate is 26.54%. A model has an Accuracy of 73%. Which judgment is the most rigorous?","That is close to the baseline of guessing \"no churn\" for everyone, so Recall, Precision, etc. must be checked","基準線約 73.46%。","It means the model correctly identifies about 73% of the customers who actually churn","那是 Recall 的意思。","It is far above the 50% of random guessing, so the model can go live directly","不平衡資料下不足。","A score below 80% means under-fitting, so the decision tree should be grown deeper","單一測試分數無法判斷。"],
["6-3","A payment-method column (four values, no order) is Label Encoded as 0, 1, 2, 3 and fed into logistic regression. What is the main problem?","The model will wrongly assume the categories have a size order and distances between them","應考慮 One-hot。","It makes the number of records four times larger","筆數不變。","It makes the target variable disappear","與目標無關。","Label Encoding can only be used on numeric columns","它用於類別。"],
["6-3","A \"postal code\" column has 900 distinct values and all of them are One-hot encoded. What is the most direct risk?","Dimension explosion, making the data sparse","每類一欄。","Training time shrinks but categories get merged","相反。","The proportion of missing values rises with the number of columns","不會。","The categories acquire a false size order","目標型態不變。"],
["6-3","A StandardScaler is fitted on the entire dataset before it is split into training and test sets. What is the problem?","Information about the test set's mean and standard deviation leaks into the training process","應只在訓練集 fit。","After standardizing, the training set's mean will no longer be exactly 0, which affects how coefficients are read","全資料上會是 0。","The decision tree's split thresholds change, so the model cannot train properly","仍可訓練。","There is no real problem, because standardization does not use the target variable y","嚴格評估下有影響。"],
["6-3","Features are first screened out using only correlation coefficients and chi-square tests, and then a model is trained. This belongs to:","The Filter method: fast, but does not consider the performance of a specific model","以統計量篩選。","The Wrapper method: choosing a subset by model performance","需反覆訓練模型評估子集。","The Embedded method: selecting features automatically during training","在模型訓練中完成。","Dimensionality reduction: combining features into new variables","處理不平衡。"],
["6-4","A classmate applies SMOTE to the full dataset first and then runs train_test_split, and the test score looks wonderful. What is the most likely reason?","Synthetic samples and their source samples end up on both sides of the split, causing data leakage","應先切割，只重抽訓練集。","SMOTE corrected wrong labels, so the data quality improved greatly","它合成樣本。","Oversampling before the split makes the test set smaller, so the score is naturally higher","過抽樣後反而更大。","After oversampling the classes are balanced, so the model really is that strong","非主因。"],
["6-4","In train_test_split, what does stratify=y do?","It makes the class proportions of the training and test sets similar to those of the original data","分層抽樣。","It raises the minority class in the training set to the same number of records as the majority class","那是過抽樣。","It fixes the random seed so that every split produces exactly the same data","那是 random_state。","It standardizes the feature means of the training and test sets so they are the same","那是 scaler。"],
["6-5","In HW1, an imblearn Pipeline wraps the oversampler and the decision tree inside GridSearchCV. What is the main benefit?","In each fold, only that fold's training data are oversampled, and the validation data keep the original proportions","避免洩漏。","The validation fold and the test set are oversampled together so that class proportions are the same in every fold","不應如此。","Oversample the whole training set once, so the repeated work in each fold can be skipped","仍在做交叉驗證。","It automatically decides the best hyperparameter range, so param_grid does not need to be specified","正是在調超參數。"],
["6-6","For the official model, TP = 293, FN = 81, FP = 277. Which interpretation is correct?","It catches about 78% of the churners; about 51% of the people flagged as churn really churn","Recall=293/374，Precision=293/570。","It catches about 51% of the churners; about 78% of the people flagged as churn really churn","兩者顛倒。","It catches about 78% of the churners; about 75% of the people flagged as churn really churn","277 是誤報。","It catches about 75% of the churners; the 277 false alarms are exactly the people it missed","Accuracy 約 75%。"],
["6-6","A manager sees that the Baseline's Accuracy of 0.78 is higher than the official model's 0.75 and asks to switch to the Baseline. What is the best response?","The Baseline catches only about 35% of the churners, which does not meet the retention goal","任務目標決定指標。","Agree to switch; Accuracy is the overall correct rate and the most objective metric","不平衡下會誤導。","The two Accuracies differ by only about 3%, so in practice there is no difference","Recall 差很大。","First tune the threshold repeatedly on the test set until both metrics are higher, then decide","在測試集調參會過度樂觀。"],
["6-6","The tree's root node is Contract_Month-to-month, and it has the highest importance. Which inference goes BEYOND what the data can support?","Switching month-to-month customers to annual contracts will certainly stop them from churning","重要度不代表因果。","In this model, whether a customer is month-to-month matters far more for the churn classification than a column like gender","可由重要度支持。","Non-month-to-month (one-year, two-year) customers are mostly predicted as not churning in this tree","樹的結構支持。","The segment that is month-to-month and uses fiber is worth prioritizing for further analysis and a pilot","合理的下一步。"],
["6-5","You want to predict \"a customer's spending next month.\" Which set of metrics is appropriate?","MAE, RMSE, R²","迴歸指標。","Precision, Recall, F1","分類指標。","ROC-AUC and the confusion matrix","用於分類。","Accuracy only","連續值不適用。"],
["6-3","Which statement about feature scaling in HW1 is correct?","A decision tree does not need it; logistic regression uses standardized numeric columns","樹按門檻切分。","Both models must be standardized first, otherwise they cannot be compared","不需要。","A decision tree needs standardized numeric columns; logistic regression is not affected by scale","邏輯迴歸受影響。","Scaling is mainly used to balance the proportion of churned and non-churned samples","無關。"]
]});
