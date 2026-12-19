UNITS.push({id:2,title:'AI、機器學習與深度學習',en:'AI / Machine Learning / Deep Learning',
map:`<h3>本單元脈絡</h3><div class="flow"><div>三者的包含關係與歷史</div><b>→</b><div>機器學習怎麼學</div><b>→</b><div>學習類型怎麼選</div><b>→</b><div>深度學習架構</div><b>→</b><div>完整分析流程</div></div>`,
sections:[
{id:'2-1',t:'AI、ML、DL 與三波浪潮',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>AI、機器學習（ML）、深度學習（DL）</b>像三層俄羅斯娃娃，由大到小：</p>
<ul><li><b>AI：</b>讓機器表現出「像有智慧」的行為，範圍最大。1956 年 Dartmouth Workshop 是這個領域的起點。</li>
<li><b>機器學習：</b>AI 裡「讓機器從資料學習」的那一部分。</li>
<li><b>深度學習：</b>機器學習裡「用很多層神經網路」的做法，2010 年代開始大突破。</li></ul>
<p>重點：<b>不是所有 AI 都在學習。</b>例如專家系統只是人寫好的規則，它是 AI，但不是機器學習。</p></div>
<div class="need"><p>AI 的歷史有三波浪潮，每一波的差別是「<b>人把什麼東西放進電腦</b>」。看懂這個，就不用死背年代：</p>
<ul><li>第一波：把人的<b>思考邏輯</b>放進去（用 Prolog 這類語言寫決策邏輯）。</li>
<li>第二波：把人的<b>知識</b>放進去（專家把經驗寫成規則，做成專家系統）。</li>
<li>第三波：把人<b>看過的一切</b>放進去（專家提供歷史資料，讓機器學習／深度學習自己找規律）。</li></ul></div>
<div class="walk"><p>用「銀行放款審核」三個時代來理解：</p><ol>
<li><b>第一波（1950–1970）：</b>工程師寫邏輯推導，例如「若條件 A 成立且條件 B 成立，則結論 C」。</li>
<li><b>第二波（1980–1990）：</b>授信專員把二十年經驗寫成幾百條「若…則核貸／拒絕」規則，電腦照規則判斷。</li>
<li><b>第三波（2010 起）：</b>給系統十萬筆過去的放款紀錄與「後來有沒有違約」，讓它自己學出判斷標準。</li></ol>
<p>為什麼第三波現在才爆發？因為資料變多了，而且運算硬體跟上了：1999 年 NVIDIA GeForce 256 被稱為第一張 GPU；2006 年 Geoffrey Hinton 的研究開啟了深度學習熱潮。</p></div>
<div class="trap"><p><b>AI ≠ ML ≠ DL：</b>是「包含」關係，不是同義詞，也不是互不相交。<br><b>第二波的專家系統不是機器學習</b>，因為規則是人寫的。<br>波與波之間出現過兩次 <b>AI 寒冬（AI Winter）</b>，指的是期待落空、資金與興趣大幅降溫的時期。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Logic Reasoning</td><td>邏輯推理</td><td>第一波，人寫思考邏輯</td></tr>
<tr><td>Knowledge Representation / Expert Systems</td><td>知識表示／專家系統</td><td>第二波，人寫經驗規則</td></tr>
<tr><td>Machine Learning / Deep Learning</td><td>機器學習／深度學習</td><td>第三波，從歷史資料學</td></tr>
<tr><td>AI Winter</td><td>AI 寒冬</td><td>熱潮退去的低潮期</td></tr>
<tr><td>GPU</td><td>圖形處理器</td><td>讓深度學習算得動的硬體</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><div style="border:2px solid #8db255;border-radius:10px;padding:10px"><b>人工智慧 AI</b>（1950s 起）：由人製造的機器表現出的智慧<div style="border:2px solid #6f9a2a;border-radius:8px;padding:10px;margin-top:8px"><b>機器學習 Machine Learning</b>（1980s 起興盛）<div style="border:2px solid #4c7310;border-radius:8px;padding:10px;margin-top:8px"><b>深度學習 Deep Learning</b>（2010s 突破）</div></div></div>
<p>1956 年 Dartmouth Workshop 是 AI 領域的起點。</p>
<table><tr><th>浪潮</th><th>做法</th><th>代表</th><th>人提供什麼</th></tr><tr><td>第一波 1950–1970</td><td>邏輯推理（Logic Reasoning）</td><td>Prolog</td><td>思考邏輯：專家寫決策邏輯</td></tr><tr><td>第二波 1980–1990</td><td>知識表示（Knowledge Representation）</td><td>專家系統 Expert Systems</td><td>知識：專家寫經驗規則</td></tr><tr><td>第三波 2010–</td><td>機器學習／深度學習</td><td>ML／DL</td><td>看見的一切：提供歷史資料</td></tr></table>
<p>波與波之間出現兩次 <b>AI 寒冬（AI Winter）</b>。硬體面：1999 年 NVIDIA GeForce 256 被稱為第一張 GPU；2006 年 Geoffrey Hinton 的研究開啟深度學習熱潮。</p>`},
{id:'2-2',t:'機器學習框架',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>機器學習可以濃縮成一個式子：<b>y = f(x)</b>。</p>
<ul><li><b>x：特徵（Feature）</b>，用來描述一個對象的各項數字。例如一間房子的坪數、屋齡。</li>
<li><b>y：輸出／答案</b>，想預測的東西。例如房價。有正確答案的 y 又叫<b>標籤（Label）</b>。</li>
<li><b>f：預測函數</b>，也就是模型，負責把 x 轉成 y。</li></ul>
<p><b>訓練（Training）</b>：拿一堆「x 配上正確 y」的例子（有標籤的訓練集），調整 f，讓預測誤差越小越好。<b>測試（Testing）</b>：拿學好的 f，去預測一筆「從沒見過」的新 x，看它準不準。</p></div>
<div class="need"><p>講義把「找出好的 f」拆成三個步驟，之後的各種演算法都是在這三步上做變化：</p>
<ol><li><b>定義一組函數：</b>先決定候選模型長什麼樣（例如「所有直線」）。</li><li><b>衡量函數好壞：</b>用誤差當分數，例如預測與正確答案差多少。</li><li><b>挑出最好的函數：</b>從候選中找分數最好的那個。</li></ol></div>
<div class="walk"><p>用房價預測走一遍：</p><ol>
<li>候選模型：「價格 = a × 坪數 + b × 屋齡 + c」。a、b、c 取不同的數字，就是不同的函數。</li>
<li>對每一組 a、b、c，算出預測價和真實成交價的差距（例如均方誤差）。這一步是「衡量好壞」。</li>
<li>挑出誤差最小的那組 a、b、c，當作學好的 f。這一步是「挑出最好」。</li>
<li>上線後輸入新房子的坪數與屋齡，得到估價。這是測試／推論，這時不會再更新 f。</li></ol>
<p>影像辨識的流程也一樣：訓練影像抽出特徵、搭配標籤訓練出模型；新影像用同樣方式抽特徵，丟進模型得到預測（例如角色名稱）。</p></div>
<div class="trap"><p><b>特徵（x）不是答案，標籤（y）才是答案。</b><br>「用均方誤差比較不同參數」是第 2 步（衡量好壞），不是第 1 步或第 3 步。<br>測試時用的是「沒看過」的資料，這樣才能檢查模型是不是真的學會，而不是背答案。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Feature</td><td>特徵</td><td>輸入 x，描述對象的數字</td></tr><tr><td>Label</td><td>標籤</td><td>正確答案 y</td></tr>
<tr><td>Training / Testing</td><td>訓練／測試</td><td>學 f／用 f 預測新資料</td></tr>
<tr><td>Goodness of function</td><td>函數好壞</td><td>用誤差衡量模型</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p style="text-align:center;font-size:22px"><code>y = f(x)</code>　y 輸出、f 預測函數、x 特徵（Features）</p>
<p><b>訓練（Training）</b>：用有標籤（Labeled）的訓練集估計 f，使訓練誤差最小。<br><b>測試（Testing）</b>：把 f 用在沒看過的 x，輸出預測值。</p>
<div class="flow"><div>Step 1<br>定義一組函數（模型）</div><b>→</b><div>Step 2<br>衡量函數好壞</div><b>→</b><div>Step 3<br>挑出最好的函數</div></div>
<div class="ex">影像辨識：訓練影像 → 抽取特徵 → 搭配標籤訓練 → 得到模型；新影像走同樣的特徵抽取，再由模型預測角色名稱。</div>`},
{id:'2-3',t:'學習類型',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>分辨學習類型，只要先問一個問題：<b>資料裡有沒有「正確答案（標籤）」？</b></p>
<ul><li><b>監督式（Supervised）：</b>每筆資料都有答案，像老師批改過的習題。</li>
<li><b>非監督式（Unsupervised）：</b>完全沒有答案，讓電腦自己找規律。</li>
<li><b>半監督式（Semi-supervised）：</b>只有一小部分有答案，大部分沒有。</li>
<li><b>強化學習（Reinforcement）：</b>沒有標準答案，但每做一個行動會得到獎勵或懲罰，像玩遊戲拿分數。</li></ul></div>
<div class="need"><p>監督式又分兩種，判斷口訣是看<b>答案長什麼樣</b>：答案是「哪一類」（離散）→ <b>分類</b>；答案是「多少」（連續數字）→ <b>迴歸</b>。非監督式常見任務有分群、關聯規則（買 A 的人也會買 B）、降維（把很多特徵壓縮成少數幾個）。</p></div>
<div class="walk"><p>同一份顧客資料，可以有五種完全不同的問法：</p><ol>
<li>預測某客戶會不會流失（答案是「會／不會」）→ 監督式<b>分類</b>。</li>
<li>預測某客戶下個月的帳單金額（答案是數字）→ 監督式<b>迴歸</b>。</li>
<li>沒有任何標籤，只想把顧客依消費頻率與金額分成幾個族群 → 非監督式<b>分群</b>。</li>
<li>工廠有 10 萬張照片，只有 800 張被品管員標了良品／瑕疵，想把全部照片都用上 → <b>半監督式</b>。</li>
<li>倉儲機器人每次試走路徑，依耗時與碰撞得分，慢慢學出走法 → <b>強化學習</b>。</li></ol></div>
<div class="trap"><p><b>邏輯迴歸（Logistic Regression）名字有「迴歸」，但在課程中用來做分類。</b><br><b>分群 vs 分類：</b>分類事先有類別標籤；分群沒有，是事後替每一群命名。<br>線性模型只能畫直線或平面的邊界；非線性模型（神經網路、SVM、決策樹、KNN）能描述曲折的邊界。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Classification</td><td>分類</td><td>預測離散類別</td></tr><tr><td>Regression</td><td>迴歸</td><td>預測連續數值</td></tr>
<tr><td>Clustering</td><td>分群</td><td>把相似的資料自動歸成一群</td></tr><tr><td>Association Rule</td><td>關聯規則</td><td>找出常一起出現的項目</td></tr>
<tr><td>Dimension Reduction</td><td>降維</td><td>減少特徵數量</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>類型</th><th>資料</th><th>任務與例子</th></tr><tr><td><b>監督式 Supervised</b></td><td>有 x 也有 y</td><td>分類（Classification，離散標籤，如是否流失）、迴歸（Regression，實數值，如下月營收）</td></tr><tr><td><b>非監督式 Unsupervised</b></td><td>只有 x</td><td>分群（Clustering，K-means）、關聯規則（Association Rule）、降維（Dimension Reduction）、word2vec</td></tr><tr><td><b>半監督式 Semi-supervised</b></td><td>少量有標籤＋大量無標籤</td><td>只人工標了一小部分影像</td></tr><tr><td><b>強化學習 Reinforcement</b></td><td>由行動後的回饋學習</td><td>序列決策：機器人、下棋</td></tr></table>
<p>常見方法：決策樹、隨機森林、SVM、KNN、基因演算法（GA）、貝氏網路、類神經網路、線性迴歸、邏輯迴歸、Naive Bayes。</p>
<p>模型形狀：<b>線性模型（Linear）</b>用直線或平面；<b>非線性模型</b>（神經網路、SVM、決策樹、KNN）能描述曲折的邊界。</p>
<div class="trap">邏輯迴歸（Logistic Regression）名稱有「迴歸」，但 Lab 中用來做<b>分類</b>。</div>`},
{id:'2-4',t:'深度學習與常見架構',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>傳統機器學習有兩段：先由人<b>設計特徵</b>（例如從照片人工算出邊緣、顏色），再交給分類器判斷。<b>深度學習</b>把這兩段合在一起：輸入直接進入多層神經網路，網路<b>同時學特徵和分類</b>。這樣人不用手工設計特徵，但需要更多資料與運算，也比較像<b>黑盒子（Black Box）</b>，難以說明它為什麼這樣判斷。</p></div>
<div class="need"><p>深度學習有很多架構，選擇的關鍵是<b>「資料長什麼樣子」</b>：</p>
<ul><li>表格資料 → <b>MLP</b>（多層感知器）。</li><li>影像 → <b>CNN</b>：用小小的濾鏡在圖上滑動，先找邊緣、紋理等局部特徵，再一層層組合成更大的形狀。</li>
<li>文字、時間序列 → <b>RNN／LSTM</b>，或更新的 <b>Transformer</b>。Transformer 的注意力機制讓模型讀每個字時，衡量句子中其他字的重要性。</li>
<li>要生成逼真的假資料 → <b>GAN</b>（生成器造假、判別器抓假，互相對抗）。</li>
<li>沒有標籤、想學壓縮表示或找異常 → <b>AE 自編碼器</b>：把輸入壓縮再還原，只看正常資料學出「正常的樣子」，還原不好的就是異常。</li></ul></div>
<div class="walk"><p>用情境練習選架構：</p><ol>
<li>X 光片要找出病灶位置 → 影像 → <b>CNN</b>。</li>
<li>預測股價走勢（時間序列）→ <b>RNN／LSTM</b>。</li>
<li>翻譯、摘要、聊天 → <b>Transformer</b>（BERT、GPT 都是這一系）。</li>
<li>信用卡幾乎沒有盜刷樣本，只用正常交易學「正常樣貌」再抓偏離者 → <b>自編碼器</b>。</li>
<li>生成逼真圖片或做資料擴增 → <b>GAN</b>。</li></ol>
<p>三大應用領域：電腦視覺（Computer Vision）、自然語言處理（NLP）、語音辨識（Speech Recognition）。</p></div>
<div class="trap"><p><b>MLP 是表格資料用的，不代表「最通用所以什麼都選它」。</b><br><b>Transformer 不是 RNN：</b>它靠注意力機制，不是一個字一個字依序處理。<br>K-means 是分群，不會直接給出「盜刷」這種標籤。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Black Box</td><td>黑盒子</td><td>難以解釋內部判斷原因</td></tr><tr><td>CNN</td><td>卷積神經網路</td><td>影像</td></tr><tr><td>RNN / LSTM</td><td>循環神經網路</td><td>序列資料</td></tr>
<tr><td>Transformer / Attention</td><td>轉換器／注意力</td><td>文字，BERT、GPT 的基礎</td></tr><tr><td>GAN</td><td>生成對抗網路</td><td>生成器與判別器對抗</td></tr><tr><td>AE (AutoEncoder)</td><td>自編碼器</td><td>壓縮再還原，找異常</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><div class="cards"><div><b>傳統機器學習</b><p>輸入 → <u>人工</u>特徵抽取 → 分類器 → 輸出</p></div><div><b>深度學習</b><p>輸入 → 神經網路<u>同時</u>學特徵與分類 → 輸出</p><p>常被視為黑盒子（Black Box）</p></div></div>
<table><tr><th>架構</th><th>適合資料／用途</th></tr><tr><td>MLP 多層感知器</td><td>表格資料的分類與迴歸</td></tr><tr><td>AE 自編碼器（含 VAE）</td><td>自監督學習：特徵擷取、降維、異常偵測</td></tr><tr><td>CNN 卷積神經網路</td><td>影像：圖像分類、物件偵測</td></tr><tr><td>GAN 生成對抗網路</td><td>影像影音生成、資料擴增</td></tr><tr><td>RNN／LSTM</td><td>文字與序列資料：情感分析、股價預測</td></tr><tr><td>Transformer</td><td>注意力機制（Attention）：翻譯、摘要；BERT、GPT</td></tr></table>
<p>三大應用：電腦視覺（Computer Vision）、自然語言處理（NLP）、語音辨識（Speech Recognition）。</p>
<div class="sup">CNN 用小型濾鏡掃描影像找邊緣、紋理等局部特徵，再層層組合。Transformer 的注意力機制讓模型處理每個字時，衡量句中其他字的重要性。</div>`},
{id:'2-5',t:'AI 資料分析九步驟',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>九步驟是一個資料分析專案從頭到尾的順序。可以想成蓋房子：先決定要蓋什麼（問題定義）→ 備料（資料蒐集）→ 檢查材料（EDA）→ 整理材料（前處理）→ 挑選與加工（特徵工程）→ 施工（建模）→ 驗收（評估）→ 解釋為什麼這樣蓋（結果解釋）→ 入住後維護（部署與監控）。</p></div>
<div class="need"><p>順序題最常見的陷阱是「跳過第一步」：還沒說清楚要預測什麼、怎樣算成功，就先去調模型。沒有問題定義，後面的每一步都沒有方向。</p></div>
<div class="walk"><p>用「預測客戶流失」走一遍：</p><ol>
<li><b>問題定義：</b>預測下一期哪些客戶會流失；成功指標是能抓到多少真正會流失的人。</li>
<li><b>資料蒐集：</b>取得 Telco 客戶資料（7,043 筆）。</li>
<li><b>EDA：</b>畫各合約類型的流失率長條圖，看分布與關聯，<u>還沒有改動資料</u>。</li>
<li><b>資料前處理：</b>把 TotalCharges 轉成數值、補缺失值、做編碼。</li>
<li><b>特徵工程：</b>決定用哪些欄位、是否降維。</li>
<li><b>模型建立：</b>訓練決策樹。</li>
<li><b>模型評估：</b>看 Accuracy、Recall、F1、AUC，並用交叉驗證。</li>
<li><b>結果解釋：</b>用 SHAP、LIME 等可解釋 AI 方法，說明為什麼模型判斷這位客戶會流失。</li>
<li><b>部署與監控：</b>系統上線、持續監控效能，必要時更新模型。</li></ol></div>
<div class="trap"><p><b>EDA vs 前處理：</b>EDA 只是「看」資料（畫圖、算描述統計），前處理才是「改」資料（補缺失、標準化）。<br><b>評估 vs 解釋：</b>評估回答「模型好不好」，解釋回答「模型為什麼這樣判斷」。經理問「為什麼判定這位客戶會流失」屬於第 8 步結果解釋。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>EDA</td><td>探索性資料分析</td><td>先看資料長什麼樣</td></tr><tr><td>Preprocessing</td><td>資料前處理</td><td>清理與轉換資料</td></tr><tr><td>Feature Engineering</td><td>特徵工程</td><td>選擇、擷取、降維</td></tr>
<tr><td>XAI / SHAP / LIME</td><td>可解釋 AI</td><td>說明模型為何這樣判斷</td></tr><tr><td>Deployment</td><td>部署</td><td>把模型放進實際系統</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>步驟</th><th>做什麼</th></tr><tr><td>1 問題定義</td><td>研究目的、預測目標、成功指標</td></tr><tr><td>2 資料蒐集</td><td>資料庫、問卷、API、文字、影像、爬蟲</td></tr><tr><td>3 探索性分析 EDA</td><td>描述統計、視覺化、分布與關聯</td></tr><tr><td>4 資料前處理</td><td>缺失值、異常值、編碼、標準化</td></tr><tr><td>5 特徵工程</td><td>特徵選擇、擷取、降維</td></tr><tr><td>6 模型建立</td><td>分類、迴歸、分群、深度學習、LLM</td></tr><tr><td>7 模型評估</td><td>Accuracy、F1、AUC、RMSE、交叉驗證</td></tr><tr><td>8 結果解釋</td><td>SHAP、LIME、可解釋 AI（XAI）、決策建議</td></tr><tr><td>9 部署與監控</td><td>系統整合、效能監控、模型更新</td></tr></table>
<div data-w="order" data-steps="問題定義|資料蒐集|探索性分析|資料前處理|特徵工程|模型建立|模型評估|結果解釋|部署與監控"></div>
<p>課程建議的學習路線：Python → 機器學習 → 深度學習 → Kaggle 實作（反覆循環）。</p>`}],
quiz:[
["2-1","In the 1980s a bank's system consisted of hundreds of \"if ... then approve the loan\" rules written by credit officers. Which wave of AI does it best fit?","Second wave: knowledge representation and expert systems","把專家的經驗規則放進電腦。","First wave: the early period of logical reasoning with Prolog","年代與「專家經驗知識」較符合第二波。","Third wave: machine learning","第三波是從歷史資料學習。","Generative AI","系統不生成新內容。"],
["2-1","Which statement about AI, ML, and DL is correct?","Some AI systems contain no machine learning, such as a purely rule-based expert system","ML 是 AI 的子集合，AI 範圍更大。","Any machine learning that learns from data counts as deep learning","方向反了，DL 是 ML 子集合。","Now that deep learning is mature, all AI systems today are equivalent to deep learning systems","AI 仍包含其他方法。","Machine learning is about statistics and AI is about reasoning, so the two are disjoint fields","ML 屬於 AI。"],
["2-2","A function f is trained on historical housing data; then the floor area and age of a new house are entered to get a price estimate. Which mapping is correct?","x is floor area and age, f is the learned model, y is the estimated price; applying it to the new house is the testing (inference) stage","y = f(x) 的標準對應。","x is the estimated price and y is floor area and age; applying it to the new house is the training stage","輸入與輸出顛倒。","f is the historical housing data itself; applying it to the new house means looking up the closest record","f 是從資料估計出的函數。","x is floor area and age and y is the estimated price; applying it to the new house updates f at the same time","推論時沒有該屋的答案。"],
["2-3","An online store has only customers' purchase frequency and amount, with no predefined categories, and wants to find naturally forming customer segments. What should it choose?","Clustering","沒有標籤，屬非監督式。","Classification","分類需要已知類別標籤。","Regression","迴歸預測連續值，也需要 y。","Reinforcement learning","沒有行動與回饋的循環。"],
["2-3","A factory has 100,000 product photos, but only 800 were labeled good or defective by quality inspectors. To make use of all the photos, what is most appropriate?","Semi-supervised learning","少量標籤＋大量未標籤。","Supervised learning (using only the 800 labeled photos)","浪費大量可用資料。","Unsupervised learning (cluster first, then assign good/defective to the clusters)","分群結果不保證對應瑕疵。","Reinforcement learning (using inspector feedback as the reward)","這不是序列決策問題。"],
["2-3","Which task is regression rather than classification?","Predicting the amount of a customer's bill next month","輸出是實數值。","Predicting whether a customer will cancel next month","是／否為離散類別。","Sorting a message into categories C1–C5","五個離散類別。","Using logistic regression to decide whether an email is spam","名稱有迴歸但在做分類。"],
["2-4","Compared with traditional machine learning, what is the main difference in the deep learning workflow?","Feature extraction and classification are learned together by the neural network","講義對照圖的重點。","It can classify without any labeled training data","深度學習通常需要更多資料。","Hand-designed features make the results easier to explain","常被視為黑盒子。","It suits tabular data, while images still rely on traditional methods","擅長影像、語音、文字。"],
["2-4","A hospital wants to locate lesions in X-ray images. Which architecture is most suitable?","CNN","用於影像分類與物件偵測。","RNN / LSTM","主要處理序列資料。","MLP, because it was designed for tabular data and is therefore the most general","表格用途不適合直接處理影像空間結構。","Word2Vec","用於詞向量。"],
["2-4","A credit card company has almost no fraud samples. It wants to learn what \"normal\" looks like from the large volume of normal transactions only, then flag transactions that deviate. Which architecture fits best?","AutoEncoder","自監督學習，常用於異常偵測。","The generator of a GAN, directly outputting whether a transaction is fraud","生成器負責產生假資料，不做判斷輸出。","BERT","語言模型，不適合此任務。","K-means, which always gives a fraud label directly","分群不會自動給標籤。"],
["2-5","A team started tuning hyperparameters as soon as it got the data, and later found it had never stated whether the goal was to \"predict churn\" or to \"predict revenue.\" Which step should it have done first?","Problem definition: research purpose, prediction target, success metrics","第一步決定後面所有選擇。","Deployment and monitoring: launch first and correct from feedback","那是最後一步。","Interpretation: first see which features the model relies on","沒有清楚目標就無法解釋。","Feature engineering: first pick the most useful columns","特徵要依目標而定。"],
["2-5","An analyst draws bar charts of churn rate by contract type and a distribution plot of monthly charges, without changing the data yet. Which step is this?","Exploratory Data Analysis (EDA)","描述統計與視覺化。","Data preprocessing","前處理會修改資料。","Feature engineering","尚未建模。","Interpretation","尚未上線。"],
["2-5","A manager asks, \"Why did the model decide this customer will churn?\" Which step and tool correspond best?","Interpretation: explainable-AI methods such as SHAP and LIME","用來說明個別預測的依據。","Model evaluation: back up the decision with Accuracy and AUC","準確率無法說明單一個案原因。","Data collection: pull more data on this customer through an API","與解釋無關。","Data preprocessing: standardize this customer's features and recompute","只調整尺度。"],
["2-1","Which pairing of \"wave — what people put into the computer\" is correct?","First wave — thinking logic; second wave — knowledge; third wave — historical data","與講義圖示一致。","First wave — historical data; second wave — knowledge; third wave — logic","第一波與第三波顛倒。","First wave — knowledge; second wave — logic; third wave — data","前兩波顛倒。","All three waves are historical data; only the computer's speed differs","方法本質不同。"],
["2-2","In the three steps of machine learning, \"comparing lines with different parameters using mean squared error\" belongs to which step?","Measure how good a function is (Goodness of function)","誤差指標就是好壞的衡量。","Define a set of functions","決定「用直線」才是這一步。","Pick the best function","不在三步驟內。","Exploratory data analysis (EDA)","屬資料準備。"],
["2-3","A warehouse robot tries a path each time, receives a score based on time taken and collisions, and gradually learns how to move. This is:","Reinforcement learning","由行動的回饋學習決策。","Supervised classification","沒有逐筆正確答案。","Unsupervised clustering","目標不是分群。","Association rules","那是找項目共現關係。"]
]});
