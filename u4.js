UNITS.push({id:4,title:'電腦視覺、語言與生成式 AI',en:'CV, NLP and Generative AI',
map:`<h3>本單元脈絡</h3><div class="flow"><div>讓機器「看」</div><b>→</b><div>讓機器「讀」</div><b>→</b><div>從判別到生成</div><b>→</b><div>大型語言模型</div><b>→</b><div>Prompt → Context → Harness</div></div>`,
sections:[
{id:'4-1',t:'電腦視覺任務',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>電腦視覺（Computer Vision）</b>就是讓電腦擁有人類視覺的能力。同一張照片，可以問由粗到細的不同問題，每個問題對應一種任務：</p>
<ol><li>整張圖是什麼？ → <b>影像分類</b>（這是一隻貓）。</li>
<li>主要物件是什麼、在哪裡？ → <b>分類＋定位</b>（畫一個框框住那隻貓）。</li>
<li>有哪些物件、各在哪裡？ → <b>物件偵測</b>（貓、狗、鴨各一個框）。</li>
<li>每個物件的精確輪廓？ → <b>實例分割</b>（每個像素屬於哪個物件）。</li>
<li>能不能憑空畫出新圖？ → <b>影像生成</b>。</li></ol></div>
<div class="need"><p>選哪個任務，取決於你<b>需要知道多細</b>。越往下需要越多運算與標註，所以不需要就不要用。YOLO（You Only Look Once，講義舉 YOLOv12）是即時物件偵測的代表，一次掃描整張圖就找出所有物件。</p></div>
<div class="walk"><p>用三個情境練習：</p><ol>
<li>工廠只要判斷一張產品照是「良品」或「瑕疵」→ <b>分類</b>。</li>
<li>要知道三個刮痕各在哪個位置 → <b>偵測</b>（畫框）。</li>
<li>要量測刮痕的面積 → <b>分割</b>（框會包含背景，只有輪廓才能算準面積）。</li></ol>
<p>同樣地：自駕車要同時知道每個行人與車輛是什麼、在哪裡 → 偵測；皮膚科 App 要算病灶占皮膚的面積比例 → 分割。</p></div>
<div class="trap"><p><b>偵測 vs 分割：</b>偵測給的是「矩形框」，分割給的是「像素輪廓」。要算面積用分割。<br><b>分類 vs 偵測：</b>分類只回答整張圖是什麼，不告訴你位置，也不處理多個物件。<br><b>影像生成不是辨識</b>，是產生新影像（例如文字生圖）。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Classification</td><td>影像分類</td><td>整張圖是什麼</td></tr><tr><td>Localization</td><td>定位</td><td>主要物件在哪</td></tr><tr><td>Object Detection</td><td>物件偵測</td><td>多個物件＋各自的框</td></tr>
<tr><td>Instance Segmentation</td><td>實例分割</td><td>每個物件的像素輪廓</td></tr><tr><td>Image Generation</td><td>影像生成</td><td>產生新影像</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>任務</th><th>回答的問題</th><th>例子</th></tr><tr><td>影像分類 Classification</td><td>整張圖是什麼？</td><td>這是一隻貓</td></tr><tr><td>分類＋定位 Localization</td><td>主要物件是什麼、在哪？（單一物件框）</td><td>框出那隻貓</td></tr><tr><td>物件偵測 Object Detection</td><td>有哪些物件、各在哪？（多個框）</td><td>貓、狗、鴨各一框</td></tr><tr><td>實例分割 Instance Segmentation</td><td>每個物件的像素輪廓</td><td>逐一描出每隻動物外形</td></tr><tr><td>影像生成 Image Generation</td><td>產生新影像</td><td>文字生圖</td></tr></table>
<p>YOLO（講義舉例 YOLOv12）是即時物件偵測的代表。</p><div class="ex">工廠只需判斷整張照片良品／瑕疵 → 分類；要知道三個刮痕各在哪 → 偵測；要量測刮痕面積 → 分割。</div>`},
{id:'4-2',t:'自然語言處理與詞向量',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>自然語言處理（NLP）</b>就是讓電腦擁有理解人類語言的能力。常見應用：垃圾郵件偵測、情感分析（判斷文字是正面還是負面）、機器翻譯、摘要、搜尋與拼字修正，還有：</p>
<ul><li><b>命名實體辨識（NER）：</b>從文字中抓出人名、地名、店名、日期等「實體」。</li>
<li><b>詞性標註（POS Tagging）：</b>標出每個字是名詞、動詞還是形容詞。</li></ul></div>
<div class="need"><p>語言對電腦很難，因為人類語言充滿模糊。講義舉的難點有：</p>
<ul><li><b>文字組織鬆散：</b>「我頭有一點痛」與「我有一點頭痛」，哪句頭比較痛？</li>
<li><b>斷句不清：</b>「汽水不如果汁好喝」是「不如／果汁」還是「不／如果／汁」？</li>
<li><b>語意模糊：</b>同一句話可以有多種意思。</li></ul>
<p>電腦只看得懂數字，所以要先把每個詞轉成一串數字，叫<b>詞向量（Word Embedding）</b>。意思相近的詞，向量也會比較接近。</p></div>
<div class="walk"><p>詞向量的三階段發展，可以用「一個詞的表示方式」來記：</p><ol>
<li data-study-priority="要背核心"><b>第一階段 詞向量：</b>Word2Vec、GloVe。<b>每個詞只有一組固定的向量</b>。</li>
<li data-study-priority="理解即可 · Attention 優先"><b>第二階段 RNN 改良：</b>LSTM／GRU、Seq2Seq、Attention，讓模型能處理序列與較長距離的關係。</li>
<li data-study-priority="要背核心"><b>第三階段 語境向量（Contextual）：</b>ELMo、BERT、GPT。<b>同一個詞會依上下文得到不同的表示</b>。</li></ol>
<p>例子：「蘋果很甜」和「蘋果發表新機」。固定詞向量會給「蘋果」同一組數字；語境向量會給不同的表示。同理，英文的 bank 在 bank interest rate 與 blood bank 中意思不同，要靠 BERT 這類語境化表示才分得開。</p></div>
<div class="trap"><p><b>NER vs 情感分析 vs 詞性標註：</b>抓人名／店名／日期是 NER；判斷好壞情緒是情感分析；標名詞動詞是詞性標註。<br>「同一詞永遠用同一向量」是 Word2Vec 的限制，把詞彙表加大並不能解決，要改用<b>語境化</b>的表示。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>NLP</td><td>自然語言處理</td><td>讓電腦理解語言</td></tr><tr><td>Word Embedding</td><td>詞向量</td><td>把詞變成一串數字</td></tr><tr><td>NER</td><td>命名實體辨識</td><td>抓人名、地名、日期</td></tr>
<tr><td>Sentiment Analysis</td><td>情感分析</td><td>判斷正負面</td></tr><tr><td>Contextual Embedding</td><td>語境向量</td><td>同詞依上下文有不同表示</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>常見應用：垃圾郵件偵測、情感分析、搜尋與拼字修正、詞性標註（POS Tagging）、機器翻譯、語音辨識、命名實體辨識（NER）、摘要、句法分析。</p>
<p><b>NLP 的難點</b>：詞序鬆散、中文斷詞歧義、語意歧義（同一句話可有多種意思）。</p>
<div class="flow"><div><b>① 詞向量 Word Embedding</b><br>Word2Vec、GloVe<br><small>每個詞一個固定向量</small></div><b>→</b><div><b>② RNN 改良</b><br>LSTM／GRU、Seq2Seq、Attention<br><small>處理序列與長距離</small></div><b>→</b><div><b>③ 語境向量 Contextual</b><br>ELMo、BERT、GPT<br><small>同一詞依上下文改變表示</small></div></div>
<div class="ex">「蘋果很甜」和「蘋果發表新機」：固定詞向量給「蘋果」同一組數字；語境向量會給不同表示。</div>
<h3>考前優先順序：哪些要背、哪些理解即可？</h3>
<p>依《人工智慧應用 2》PDF 第 25 頁的三階段發展圖整理。簡報以黃色星形特別凸顯 <b>Attention、Transformer</b>。以下是依投影片重點整理的複習建議。</p>
<table><tr><th>複習項目</th><th>掌握程度</th><th>你需要會什麼</th></tr>
<tr><td>Word Embedding：Word2Vec、GloVe</td><td><b>要背</b></td><td>第一階段是固定詞向量。同一個詞通常使用同一組向量，辨認兩個代表方法。</td></tr>
<tr><td>RNN 改良：LSTM／GRU、Seq2Seq</td><td><b>理解即可</b></td><td>知道這些技術屬於第二階段，可處理序列或建立序列到序列的模型；理解用途即可，內部運算公式為進階細節。</td></tr>
<tr><td>Contextual Word Embedding：ELMo、BERT、GPT</td><td><b>要背</b></td><td>第三階段的特徵是根據上下文調整詞的表示。認得這些代表模型，尤其要能區分 Word2Vec 與 BERT。</td></tr>
<tr><td><b>Attention／Self-Attention、Transformer</b></td><td><b>優先理解＋記憶</b></td><td>簡報特別標示。要能解釋 Attention 是注意力機制、Transformer 是以注意力為核心的模型架構，以及兩者的關係。</td></tr></table>
<div class="key">三階段順序必須熟悉：固定詞向量 → RNN 改良與擴展 → 語境詞向量。英文單字與模型名稱以看題目時能認出、分類與配對為目標。</div>
<h3>Attention 與 Transformer 的差異</h3>
<table><tr><th>比較項目</th><th>Attention（注意力機制）</th><th>Transformer（模型架構）</th></tr>
<tr><td>定義</td><td>計算資訊之間的關聯程度，依權重彙整相關資訊的一種機制。</td><td>以 Attention 為核心，搭配其他網路層來處理序列的完整模型架構。</td></tr>
<tr><td>解決的問題</td><td>模型可以從相關詞取得更多資訊，減少只依賴鄰近詞或單一狀態的限制。</td><td>利用 Self-Attention 建立序列中各位置的關係，並以位置資訊與其他網路層進一步學習語境。</td></tr>
<tr><td>兩者的關係</td><td>可以搭配 RNN、Seq2Seq 等架構使用。</td><td>使用 Attention 作為核心機制，通常搭配前饋網路、位置資訊等組件。</td></tr>
<tr><td>常見例子</td><td>翻譯時，模型對與目前翻譯詞相關的輸入詞分配注意力權重。</td><td>BERT、GPT 都使用以 Transformer 為基礎的架構。</td></tr></table>
<p><b>Self-Attention（自注意力）</b> 是 Attention 的一種。它讓同一個序列內的不同位置彼此建立關聯，例如讓句子中的詞參考其他上下文詞，學習語境資訊。GPT 的遮罩機制會限制它只能參考當前及較早的位置。</p>
<div class="ex"><p>以英文 <b>bank</b> 為例：</p><p>「She deposited money at the bank.」中，deposited、money 提供金融語境；「They sat on the river bank.」中，river 提供河岸語境。</p><div class="flow"><div><b>Attention</b><br>建立詞之間的關聯，依權重彙整相關資訊</div><b>→</b><div><b>Transformer</b><br>以注意力及其他網路層，逐步形成有語境的表示</div></div><p>所以同一個 bank 可以在兩句得到不同的語境表示。</p></div>
<div class="key"><b>考試口訣：</b>Attention 是「如何注意相關資訊」的機制；Transformer 是「以注意力為核心」建起來的模型架構。記住兩者的層級差異即可，內部矩陣運算和 Q／K／V 公式可作進階理解。</div>`},
{id:'4-3',t:'判別式、生成式、代理式 AI',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>講義把 AI 的發展分成三個階段，主題是「<b>從告訴我答案，進化到幫我完成任務</b>」：</p>
<ul><li><b>判別式 AI（Discriminative）：</b>擅長分析數據、分類與預測。例如 Netflix 推薦、垃圾信過濾。</li>
<li><b>生成式 AI（Generative）：</b>擅長創造內容、總結與對話。例如 ChatGPT 寫信、Midjourney 繪圖。</li>
<li><b>代理式 AI（Agentic）：</b>具備「手腳」，會使用工具、規劃並完成任務。例如自動規劃訂票、寫程式並部署。</li></ul></div>
<div class="need"><p><b>GAN（生成對抗網路，Ian Goodfellow, 2014）</b>是生成式影像模型的重要里程碑。可以想成「造假鈔的人」與「驗鈔員」：</p>
<ul><li><b>生成器（Generator）</b>負責造假資料，想騙過驗鈔員。</li><li><b>判別器（Discriminator）</b>負責分辨真假。</li></ul>
<p>兩者互相對抗、一起進步，理想狀態是勢均力敵，最後生成的樣本讓判別器也難以分辨。</p></div>
<div class="walk"><p>用「輸出是什麼」來分辨三種 AI：</p><ol>
<li>輸出的是一個<b>判斷結果</b>（這封是垃圾信、推薦這部片）→ 判別式。</li>
<li>輸出的是一份<b>全新內容</b>（一段文字、一張圖）→ 生成式。</li>
<li>會自己<b>拆解目標、呼叫工具、多步驟完成任務並回報</b>（查班機、比價、訂房、寫進行事曆）→ 代理式。</li></ol>
<p>技術路線與代表：GAN → StyleGAN；Transformer → BERT、GPT；大型語言模型 LLM → GPT-3／4、LLaMA；擴散模型 → Stable Diffusion、Imagen；視覺語言模型與代理 → GPT-5、Gemini、Sora。</p></div>
<div class="trap"><p><b>推薦系統是判別式，不是生成式。</b>它是在既有選項中排序，不是創造新內容。<br><b>GAN 的判別器分辨率 100% 並不是理想</b>，那代表生成器完全沒進步。<br>配對常見錯誤：BERT 不是 GAN；Word2Vec 不是擴散模型；StyleGAN 不是 Transformer。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Discriminative AI</td><td>判別式 AI</td><td>判斷、分類、預測</td></tr><tr><td>Generative AI</td><td>生成式 AI</td><td>創造新內容</td></tr><tr><td>Agentic AI</td><td>代理式 AI</td><td>自主行動完成任務</td></tr>
<tr><td>Generator / Discriminator</td><td>生成器／判別器</td><td>造假／辨真假</td></tr><tr><td>Diffusion Model</td><td>擴散模型</td><td>高品質影像生成</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>階段</th><th>做什麼</th><th>例子</th></tr><tr><td>判別式 Discriminative</td><td>判斷、分類、推薦</td><td>Netflix 推薦、垃圾信過濾</td></tr><tr><td>生成式 Generative</td><td>創造文字、圖像、程式</td><td>ChatGPT、Midjourney</td></tr><tr><td>代理式 Agentic</td><td>為目標採取行動、完成多步驟任務</td><td>代訂行程、寫程式並部署</td></tr></table>
<p><b>GAN</b>（Ian Goodfellow, 2014）：<b>生成器（Generator）</b>造假資料想騙過<b>判別器（Discriminator）</b>；判別器分辨真假；兩者對抗中一起進步。</p>
<table><tr><th>起始</th><th>技術路線</th><th>代表</th></tr><tr><td>2014–2020</td><td>GAN</td><td>DCGAN、StyleGAN</td></tr><tr><td>2017–</td><td>Transformer</td><td>BERT、GPT</td></tr><tr><td>2020–</td><td>大型語言模型 LLM</td><td>GPT-3、GPT-4、LLaMA</td></tr><tr><td>2021–</td><td>擴散模型 Diffusion</td><td>Stable Diffusion、Imagen</td></tr><tr><td>2023–</td><td>視覺語言模型／代理 VLM, Agent</td><td>GPT-5、Gemini、Sora</td></tr></table>`},
{id:'4-4',t:'大型語言模型',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>大型語言模型（LLM, Large Language Model）</b>的核心是「<b>文字接龍</b>」：看前面已經有的文字，預測下一個最可能出現的詞元（token），一個一個接下去，最後拼成一整段回答。模型先用巨量的文字與巨量的參數做預訓練，再拿來使用（GPT 就是代表）。</p></div>
<div class="need"><p>因為本質是「依機率接龍」，有兩個重要結果：</p>
<ul><li><b>同一個問題，每次生成的內容不一定相同。</b></li>
<li><b>可能一本正經地胡說八道</b>，這叫<b>幻覺（Hallucination）</b>：生成流暢、語氣肯定，但內容不正確或沒有根據。</li></ul>
<p>所以重要資訊必須用可查證的資料驗證。「語氣肯定」不等於「正確」。</p></div>
<div class="walk"><p>三個常被混淆的詞，用情境分辨：</p><ol>
<li><b>ICL 語境學習（In-Context Learning）：</b>你在提示裡放三組「留言→類別」的示範，模型就照格式分類。<b>沒有更新任何權重</b>，也不需要重新訓練。</li>
<li><b>RLHF（Reinforcement Learning from Human Feedback）：</b>讓人類對模型的回答評分，再用這些回饋做強化學習，讓回答更符合人類期待。這是模型<b>訓練階段</b>的事。</li>
<li><b>微調（Fine-tuning）：</b>用額外資料更新模型的權重。和 ICL 的差別就是有沒有改權重。</li></ol>
<p>幻覺的例子：助理以肯定語氣引用了一篇不存在的法院判決。對策：要求提供可查證的來源，並由人覆核。</p></div>
<div class="trap"><p><b>LLM 不是在資料庫裡查答案</b>，它是依機率產生看起來合理的文字，所以需要另外查證事實。<br><b>ICL ≠ 微調 ≠ RLHF。</b>在提示中放範例就是 ICL。<br>版本年代（GPT-3.5→4→4o→5→6、Gemini 1.0→1.5→3.0 等）屬於背景資訊，趨勢是多模態、長上下文、代理能力。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>LLM</td><td>大型語言模型</td><td>文字接龍的大模型</td></tr><tr><td>Token</td><td>詞元</td><td>模型處理文字的最小單位</td></tr><tr><td>In-Context Learning</td><td>語境學習</td><td>在提示中給範例，不改權重</td></tr>
<tr><td>RLHF</td><td>人類回饋強化學習</td><td>用人的評分改善回答</td></tr><tr><td>Hallucination</td><td>幻覺</td><td>流暢但錯誤的內容</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>LLM（Large Language Model）的核心是<b>文字接龍</b>：依前文預測下一個詞元的機率。</p>
<div class="cards"><div><b>ICL 語境學習</b><br>In-Context Learning：在提示中給範例或資訊就能照做，不需重新訓練。</div><div><b>RLHF</b><br>用人類回饋做強化學習，讓回答更符合期待。</div><div><b>幻覺 Hallucination</b><br>生成流暢但不正確或沒有根據的內容。</div></div>
<p><b>版本演進重點</b>：ChatGPT 由 GPT-3.5（2022）→ GPT-4（2023）→ 4o（2024）→ GPT-5（2025）→ GPT-6（2026）。Gemini 1.0 是首個原生多模態版本（2023/12）；2024 年 Bard 改名 Gemini；1.5 Pro 支援百萬詞元；3.0 Pro 搭配 Antigravity、Nano Banana Pro、NotebookLM。趨勢：<b>多模態、長上下文、代理能力</b>。</p>
<div class="trap">回答流暢、語氣肯定，不代表正確。要用可查證的資料驗證。</div>`},
{id:'4-5',t:'Prompt、Context、Harness 與人的角色',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>AI 的表現不只看模型本身，還看<b>你怎麼用它、給它什麼環境</b>。講義把這件事分成三個層次，由小到大：</p>
<ul><li><b>Prompt Engineering（我怎麼問？）：</b>把任務說清楚。常見要素：角色、任務、背景、格式、評估標準。本質是「指令設計」。</li>
<li><b>Context Engineering（AI 需要知道什麼？）：</b>在正確的時間給 AI 正確的資訊：對話歷史、使用者偏好、文件與資料庫（RAG）、工具回傳的結果、任務狀態與限制。本質是「資訊環境設計」。不是把問題問得更長。</li>
<li><b>Harness Engineering（AI 如何可靠完成任務？）：</b>建立工具、流程（Plan → Act → Check → Revise）、規則（不能做什麼、何時要問人）、評估與監控。本質是「AI 工作制度設計」。講義的說法是 <b>Agent = Model + Harness</b>。</li></ul></div>
<div class="need"><p>講義的重點是：未來競爭力不只是「會問 AI」，而是<b>會提供背景、設計流程、驗證結果、管理 AI 員工</b>。人和 AI 的關係是協作，而不是競爭。</p></div>
<div class="walk"><p>三個情境，各對應一層：</p><ol>
<li>在指令中寫明「你是採購分析師，比較三家供應商，用表格，依總成本排序」→ <b>Prompt</b>。</li>
<li>同一句指令，另外附上公司退貨政策與該客戶的訂單紀錄，回覆變得明顯更正確 → <b>Context</b>。</li>
<li>讓 AI 自動改程式、跑測試、失敗就修正、超過三次就通知人 → <b>Harness</b>。</li></ol></div>
<div class="trap"><p><b>光是「附上文件、資料」是 Context，不是 Prompt。</b>指令措辭沒變、只是給的資訊變多了。<br><b>自動迴圈、規則、評估、監控屬於 Harness。</b>它們讓 AI 的工作變得可管理。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Prompt Engineering</td><td>提示工程</td><td>指令設計，怎麼問</td></tr><tr><td>Context Engineering</td><td>（課程用英文原名）</td><td>資訊環境設計，給什麼資訊</td></tr><tr><td>Harness Engineering</td><td>（課程用英文原名）</td><td>工作制度設計，流程、規則、驗證</td></tr><tr><td>RAG</td><td>檢索增強生成</td><td>讓 AI 先查文件再回答</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>工程</th><th>處理的問題</th><th>內容</th><th>本質</th></tr><tr><td>Prompt Engineering</td><td>怎麼<b>問</b></td><td>角色、任務、背景、格式、評估標準</td><td>指令設計</td></tr><tr><td>Context Engineering</td><td>讓模型<b>看到什麼</b></td><td>對話歷史、使用者偏好、文件／RAG、工具結果、任務狀態</td><td>資訊環境設計</td></tr><tr><td>Harness Engineering</td><td>怎麼讓它<b>做事</b></td><td>工具、Plan→Act→Check→Revise 迴圈、規則、評估、監控</td><td>AI 工作系統設計</td></tr></table>
<p>人與 AI 競爭的重點轉為：提供脈絡、設計流程、驗證結果、管理 AI 員工。講義以 <b>80/20</b> 提醒把大部分例行工作交給 AI，人專注在關鍵的判斷。</p>`}],
quiz:[
["4-1","A self-driving car must know what every pedestrian and vehicle in the frame is and where each one is. Which task fits best?","Object detection","多物件的類別與位置框。","Image classification","只給整張圖一個類別。","Classification plus localization","以單一主要物件為主。","Image generation","不是在辨識。"],
["4-1","A dermatology app needs to calculate what share of the skin area is covered by a lesion. Which task is most suitable?","Instance segmentation","需要像素級輪廓才能量面積。","Image classification","無法得到面積。","Object detection, where the bounding-box area is taken as the lesion area","框包含非病灶區域，誤差大。","Named entity recognition","那是文字任務。"],
["4-2","A customer-service system must pull personal names, store names, and dates out of messages. This is:","Named Entity Recognition (NER)","辨識文字中的實體類別。","Sentiment analysis","判斷正負面情緒。","Part-of-speech (POS) tagging","語言轉換。","Syntactic parsing","標名詞動詞，不是實體類別。"],
["4-2","A sentence such as \"I saw the man with the telescope\" can be understood by a system in more than one way. Which NLP difficulty does this reflect?","Semantic ambiguity","同一字串可有多種解讀。","Insufficient image resolution","與文字無關。","A training set that is too balanced","與歧義無關。","The model has no GPU","硬體不解決語意問題。"],
["4-2","A system cannot tell the \"bank\" in \"bank interest rate\" from the \"bank\" in \"blood bank,\" because the same word always gets the same vector. What is the most direct improvement?","Switch to a contextual representation such as BERT","依上下文產生不同向量。","Switch to a larger Word2Vec vocabulary","仍是一詞一向量。","Convert the text to uppercase","不影響語意。","Switch to K-means","不解決詞義表示。"],
["4-3","Which system best represents agentic AI?","Given \"arrange a business trip,\" it looks up flights, compares prices, books a hotel, writes to the calendar, and reports back by itself","為目標規劃多步驟並採取行動。","It keeps automatically updating a recommended watch list based on viewing history and similar users' behavior","判別式。","From a one-line description it generates a poster, copy, and three color versions","生成式，單次產出。","It automatically sorts incoming email into spam, promotions, and important","判別式。"],
["4-3","In GAN training, the discriminator can already identify generated images 100% of the time and the generator makes no progress. According to GAN principles, what is the ideal state?","The two improve together on roughly equal terms until the generated samples are hard to tell from real data","對抗讓雙方提升。","The discriminator keeps identifying 100% correctly, which means the whole model has finished training","生成器拿不到有效學習訊號。","Remove the discriminator and train only the generator so it is no longer disturbed by rejection","那就不是 GAN。","The generator copies training images one by one so that the discriminator cannot tell them apart at all","目標是學分佈而非複製。"],
["4-3","Which pairing of technique and representative example is correct?","Diffusion model — Stable Diffusion","擴散模型代表作。","GAN — BERT","BERT 屬 Transformer。","Transformer — StyleGAN","StyleGAN 屬 GAN。","Diffusion model — Word2Vec","Word2Vec 是詞向量。"],
["4-4","An assistant confidently cites a court ruling that does not exist. What is the most appropriate explanation and countermeasure?","Hallucination; require verifiable sources and have a person review it","流暢不等於有根據。","Over-fitting to the test set; delete the test set","與此情境無關。","A trait of discriminative AI; use a classifier to write rulings instead","問題是生成無根據內容。","A prompt that was too short caused a hardware error","不是硬體問題。"],
["4-4","A user puts three \"message → category\" examples in the prompt, and the model classifies in that format without updating any weights. This is:","In-Context Learning (ICL)","靠提示中的範例。","Fine-tuning","沒有更新參數。","RLHF (reinforcement learning from human feedback)","那是訓練階段用人類回饋調整。","Knowledge distillation","知識蒸餾透過教師模型訓練學生模型，並非僅在提示內放入範例。"],
["4-4","Understanding an LLM as \"text continuation,\" which inference is the most reasonable?","It produces plausible next text by probability, so facts need to be verified separately","生成機制本身不保證正確。","It looks answers up in a database memorized during training, so its facts can usually be used as they are","不是查表。","As long as the tone is confident and the content specific, the model is sure of the fact","取樣會有變化。","It can only recombine complete sentences it has seen, so it never produces new wrong statements","可以組合出新句子。"],
["4-5","With the same instruction, Group A also attaches the company's return policy and the customer's order history, and its replies are clearly more accurate. The improvement mainly comes from:","Context Engineering","改變模型看到的資訊。","Prompt Engineering, because the wording of the instruction changed","指令沒有變。","Harness Engineering, because an automatic loop was added","沒有工具與檢查迴圈。","Retraining the model","沒有訓練。"],
["4-5","You want an AI to edit code, run tests, fix itself when a test fails, and notify a human after more than three failures. This is mainly:","Harness Engineering","設計工具、迴圈、規則與監控。","Prompt Engineering only","一句指令無法保證流程。","Context Engineering only","提供資料不等於執行控制。","Word Embedding","詞向量表示。"],
["4-5","Writing in the instruction \"You are a procurement analyst; compare three suppliers; use a table; sort by total cost\" is mainly:","Prompt Engineering","角色、任務、格式、評估標準。","Harness Engineering","沒有建立工作系統。","Unsupervised learning","不是模型訓練。","Deployment and monitoring","與指令撰寫無關。"],
["4-3","A streaming platform \"ranks a recommendation list based on the videos you have watched\" and \"automatically writes brand-new trailer narration.\" These are, respectively:","Discriminative AI; generative AI","前者判斷排序，後者創造內容。","Generative AI; discriminative AI","順序顛倒。","Both are agentic AI","都不涉及自主多步行動。","Both are discriminative AI","旁白是生成內容。"]
]});
