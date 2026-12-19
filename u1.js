UNITS.push({id:1,title:'AI 與管理決策',en:'AI in Management Decision Making',
map:`<h3>本單元脈絡</h3><div class="flow"><div>管理科學在解什麼問題</div><b>→</b><div>決策方式從模型驅動走向資料驅動</div><b>→</b><div>資料如何升級成智慧</div><b>→</b><div>工作與能力如何改變</div></div>`,
sections:[
{id:'1-1',t:'管理科學與 AI 的關係',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>管理科學</b>就是「用數字和數學方法，幫公司做更好的決定」。例如：該進多少貨、客服人員怎麼排班、哪些客人值得優先挽留。這些決定都有「限制」（預算、人力）和「目標」（賺最多、成本最低），管理科學的工作就是在限制內找出最好的做法，這件事叫<b>最佳化（Optimization）</b>。</p>
<p>過去的做法是「人先想好公式或規則，再讓電腦計算」，叫<b>模型驅動</b>。現在多了 AI：讓電腦從大量資料裡自己找出規律，叫<b>資料驅動</b>。所以這門課的主軸是：<b>決策工具從「人寫規則」變成「從資料學規則」</b>。</p></div>
<div class="need"><p>現實世界的資料大多不是整齊的表格。客服錄音、顧客留言、商品照片都是<b>非結構化資料（Unstructured Data）</b>，傳統公式放不進去。AI 的好處之一，就是能把文字、圖片、影音變成可分析的資料，讓管理決策可以參考的資訊多很多。</p>
<p>另外，講義強調：只懂管理、不懂 AI，或只懂 AI、不懂管理，都做不好決策，兩邊都要懂。</p></div>
<div class="walk"><p>以「預測下個月要進多少貨」為例，講義的三步驟會這樣走：</p><ol>
<li><b>從資料學習知識：</b>把過去三年每天的銷量、天氣、節日資料交給模型，讓它學出「什麼情況下賣得多」。</li>
<li><b>用 AI 演算法部署應用：</b>把學好的模型接進補貨系統，每天自動給出建議進貨量。</li>
<li><b>評估對管理決策的效果：</b>觀察缺貨有沒有變少、庫存成本有沒有下降。注意是看「決策有沒有變好」，不是只看模型預測得準不準。</li></ol></div>
<div class="trap"><p><b>結構化 vs 非結構化：</b>結構化＝整齊的表格欄位（月費、年資）；非結構化＝文字、圖片、影音。<br><b>模型驅動不是「沒有用數學模型」：</b>它的意思是「規則或公式由人事先決定」。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Management Science</td><td>管理科學</td><td>用數學與科學方法解決決策問題</td></tr>
<tr><td>Optimization</td><td>最佳化</td><td>在限制下找出最好的資源配置</td></tr>
<tr><td>Model-driven / Rule-based</td><td>模型驅動／規則基礎</td><td>規則由人事先設計</td></tr>
<tr><td>Data-driven</td><td>資料驅動</td><td>規則由資料中學出來</td></tr>
<tr><td>Unstructured Data</td><td>非結構化資料</td><td>文字、圖片、影音</td></tr>
<tr><td>Big Data</td><td>大數據</td><td>量大、種類多的資料</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p><b>管理科學（Management Science）</b>：用數學與科學方法解決企業與組織的決策問題，透過定量分析最佳化（Optimization）資源配置、提升效率、改善績效。</p>
<table><tr><th></th><th>過去</th><th>現代</th></tr><tr><td>工具</td><td>傳統數學模型、統計學、計算工具</td><td>人工智慧（AI）、大數據（Big Data）、智慧資料分析</td></tr><tr><td>驅動方式</td><td>模型驅動、規則基礎（Model-driven, Rule-based）</td><td>資料驅動、智慧基礎（Data-driven, Intelligence-based）</td></tr></table>
<p>AI 能處理<b>非結構化資料（Unstructured Data）</b>：文字、圖片、影音，讓管理模型可用的資料變多。</p>
<h3>AI 管理科學模型開發三步驟</h3><div class="flow"><div>從資料學習知識<br><small>Learning Knowledge from Data</small></div><b>→</b><div>用 AI 演算法部署應用<br><small>Deploying Application</small></div><b>→</b><div>評估對管理決策的效果<br><small>Evaluating Effectiveness</small></div></div>
<div class="ex">需求預測、資源分配最佳化、風險管理，都是機器學習的管理應用場景。</div>`},
{id:'1-2',t:'模型驅動與資料驅動',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>先看<b>傳統程式</b>：人把規則寫成程式，電腦拿「資料」套上「程式」，得到「輸出」。就像照著食譜做菜：食譜（程式）是人寫好的。</p>
<p>再看<b>機器學習</b>：人給電腦「資料」和「正確的輸出」，電腦自己整理出「程式」，這個學出來的程式就叫<b>模型</b>。就像給廚師吃很多道菜並告訴他每道的評分，讓他自己悟出食譜。</p>
<p>兩者的差別只有一個：<b>規則是誰產生的</b>。人寫的是模型驅動；從資料學出來的是資料驅動。</p></div>
<div class="need"><p>有些規則人根本寫不完。例如「這張照片是不是貓」，你很難用 if-then 描述貓長什麼樣；但你可以給電腦一萬張貓和非貓的照片讓它自己學。講義用一句話概括這個轉變：</p>
<ul><li>以前：給我更快的電腦，我能<b>想出（come up）</b>答案。</li><li>現在：給我更多資料，我能<b>找出（find）</b>答案。</li></ul></div>
<div class="walk"><p>以信用卡盜刷偵測比較兩種做法：</p><ol>
<li><b>模型驅動：</b>風控人員寫下「單筆超過十萬且在海外就阻擋」。系統照規則比對每一筆交易。規則由人決定。</li>
<li><b>資料驅動：</b>蒐集十萬筆過去的交易，每筆都標註「是否盜刷」，交給電腦訓練。電腦學出自己的判斷標準，可能包含人沒想到的組合（例如深夜、小額、連續多筆）。</li>
<li>新交易進來時，由學好的模型直接判斷。</li></ol>
<p>資料驅動的風險：模型學到的是「過去的規律」，如果環境改變（詐騙手法變了），規則可能失準。</p></div>
<div class="trap"><p><b>不要被「有沒有用到資料」騙到。</b>傳統程式也吃資料（例如用資料算公式）。判斷關鍵是「規則由誰產生」。<br>專家系統（把專家經驗整理成 if-then 規則庫）規則仍由人提供，所以<b>不是</b>資料驅動。線性規劃的限制式與目標函數也是人建立的，屬於模型驅動。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Traditional Programming</td><td>傳統程式</td><td>資料＋程式 → 輸出</td></tr>
<tr><td>Machine Learning</td><td>機器學習</td><td>資料＋輸出 → 程式（模型）</td></tr>
<tr><td>Expert System</td><td>專家系統</td><td>人把經驗寫成規則庫</td></tr>
<tr><td>Decision Tree</td><td>決策樹</td><td>一種從資料學出分支規則的模型</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><div class="cards"><div><b>傳統程式（Model-driven）</b><p>資料 Data ＋ 程式 Program → 電腦 → 輸出 Output</p><p>人先寫出規則。</p></div><div><b>機器學習（Data-driven）</b><p>資料 Data ＋ 輸出 Output → 電腦 → 程式 Program</p><p>電腦從例子中找出規則。</p></div></div>
<p>解題思維的轉變：以前是「給我更快的電腦，我能<b>想出</b>答案（come up）」；現在是「給我更多資料，我能<b>找出</b>答案（find）」。</p>
<div class="ex">模型驅動：客服主管寫規則「月繳且抱怨 3 次以上 → 標記高風險」。<br>資料驅動：把 7,043 位客戶的特徵與是否流失交給決策樹（Decision Tree），讓它自己學出分支規則。</div>
<div class="trap">判斷關鍵是「規則由誰產生」，不是「有沒有用到資料」。傳統程式也吃資料。</div>`},
{id:'1-3',t:'從訊號到智慧',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>「從訊號到智慧」是把一堆原始東西一步步加工成可以做決策的過程，共五層，由低到高：</p>
<ul><li><b>訊號（Signal）：</b>最原始、還沒被記錄的東西。例如通話的聲波。</li>
<li><b>資料（Data）：</b>把訊號記錄下來的單筆紀錄。例如一則轉成文字的留言與時間。</li>
<li><b>資訊（Information）：</b>把資料整理、統計後有意義的數字。例如「本月網路品質抱怨占 16%」。</li>
<li><b>知識（Knowledge）：</b>從資訊中看出的規律或因果關係。例如「月繳且光纖的新客戶流失率特別高」。</li>
<li><b>智慧（Wisdom）：</b>用知識做出帶有取捨的決策。例如「資源先投哪一群，並兼顧公平與成本」。</li></ul></div>
<div class="need"><p>這一節幾乎只會考「某句話屬於哪一層」。判斷方法很簡單，問自己四個問題：這是單筆原始紀錄嗎（資料）？是整理過的統計數字嗎（資訊）？是在說「什麼條件下會怎樣」的規律嗎（知識）？是在權衡之後下決定嗎（智慧）？</p></div>
<div class="walk"><p>用連鎖咖啡店的外送當例子，一層一層往上：</p><ol>
<li><b>訊號：</b>收銀系統與雨量感測器收到的電子訊號。</li>
<li><b>資料：</b>記成一筆筆紀錄：「3/5 14:20，某門市，外送訂單 1 筆」。</li>
<li><b>資訊：</b>統計出「3 月雨天午後平均每店 120 單，晴天 92 單」。</li>
<li><b>知識：</b>發現規律「雨天午後外送訂單比晴天多三成」。</li>
<li><b>智慧：</b>權衡外送抽成、人力與顧客體驗，決定哪些門市雨天加開外送人力。</li></ol></div>
<div class="trap"><p><b>資訊 vs 知識：</b>資訊是「某個數字是多少」（描述），知識是「什麼條件下會怎麼樣」（規律）。<br><b>智慧一定有判斷與取捨。</b>只是把資料畫成圖、或只是讓預測更即時，都還沒到智慧。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Signal</td><td>訊號</td><td>原始、未記錄</td></tr><tr><td>Data</td><td>資料</td><td>單筆紀錄</td></tr><tr><td>Information</td><td>資訊</td><td>整理後的統計與摘要</td></tr><tr><td>Knowledge</td><td>知識</td><td>規律、因果</td></tr><tr><td>Wisdom</td><td>智慧</td><td>有取捨的決策</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><div class="pyr"><div style="width:30%;background:#96604f">智慧 Wisdom</div><div style="width:45%;background:#6f8f55">知識 Knowledge</div><div style="width:60%;background:#5f878d">資訊 Information</div><div style="width:75%;background:#7f7396">資料 Data</div><div style="width:90%;background:#8a8080">訊號 Signal</div></div>
<div class="sup"><table><tr><th>層次</th><th>客服中心的例子</th></tr><tr><td>訊號</td><td>電話通話的聲波</td></tr><tr><td>資料</td><td>轉錄出的一則留言文字與時間</td></tr><tr><td>資訊</td><td>本月網路品質抱怨占 16%</td></tr><tr><td>知識</td><td>月繳且光纖的新客戶流失率特別高</td></tr><tr><td>智慧</td><td>判斷資源應先投在哪一群，並兼顧公平與成本</td></tr></table></div>`},
{id:'1-4',t:'AI 對就業市場的影響',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>這一節在回答：<b>AI 到底改變了哪些工作？</b>講義用了一個指標叫<b>觀測暴露度（Observed Exposure）</b>。它的重點是「看真實發生了什麼」：結合 Claude 的實際使用資料，衡量哪些職業的任務，真的已經在職場被 AI 自動化執行。</p>
<p>它和「理論上 AI 做得到什麼」不同。理論暴露度是推測，觀測暴露度是看實際使用。講義舉的暴露度高的職業有電腦程式設計師、客服代表、資料輸入員。</p></div>
<div class="need"><p>結論是：AI 最容易接手<b>規律、標準化、重複性</b>的任務，所以<b>初階工作</b>（資料輸入、基礎客服、初階分析）受到的衝擊最大；<b>中高階工作</b>多半是 AI 輔助而不是被取代，因為策略判斷、決策倫理、團隊管理還是需要人。</p>
<p>講義的核心句子：AI 不會取代人類，但<b>與 AI 合作的人會取代不會用 AI 的人</b>。學會和 AI 協作，而不是和 AI 競爭。</p></div>
<div class="walk"><p>兩種人的因應方向，可以這樣記：</p><ol>
<li><b>初階工作者：</b>先補「跨領域能力」（商業＋資料分析＋AI 工具，成為懂技術又懂應用的人），再強化創造力與溝通表達，學會用 AI 當工作助理，並持續學習。</li>
<li><b>中高階工作者：</b>要會把 AI 放進決策流程（AI 策略應用）、看得懂 AI 輸出的偏誤與限制（資料素養與 AI 決策思維）、帶領團隊適應導入（領導與變革管理）、負責任地使用 AI（Responsible AI）。</li></ol>
<p>例子：一位資料輸入員不該只把輸入速度練到極致，而是要學會用 AI 工具、再加上商業與資料分析能力。一位行銷經理讓 AI 模擬降價情境時，最該有的能力是能判斷這份輸出有什麼偏誤與限制，而不是直接採用第一個結果。</p></div>
<div class="trap"><p><b>觀測暴露度 vs 理論暴露度：</b>前者看實際使用，後者看理論上能做什麼。<br><b>不要把結論讀成「AI 會取代所有人」。</b>講義的說法是初階職位會減少、高階的 AI 策略與整合職能需求會上升，且企業可以用一個人的成本獲得一個團隊的效率。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Observed Exposure</td><td>觀測暴露度</td><td>真實職場中被 AI 自動化的任務程度</td></tr>
<tr><td>Lifelong Learning</td><td>持續學習</td><td>不斷更新技能</td></tr>
<tr><td>Data Literacy</td><td>資料素養</td><td>看懂資料與 AI 輸出的意義與限制</td></tr>
<tr><td>Responsible AI</td><td>負責任的 AI</td><td>注意倫理與責任地使用 AI</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p><b>觀測暴露度（Observed Exposure）</b>：結合 Claude 的實際使用資料，衡量哪些職業任務<b>真正在職場中</b>被 AI 自動化執行。它和「理論上 AI 做得到」不同。暴露度高的例子：電腦程式設計師、客服代表、資料輸入員。</p>
<table><tr><th></th><th>初階工作者（被取代風險高）</th><th>中高階工作者（AI 輔助而非取代）</th></tr><tr><td>挑戰</td><td>規律、標準化、重複性任務被自動化</td><td>AI 協助分析與報告，但策略判斷、決策倫理、團隊管理仍需人</td></tr><tr><td>因應</td><td>跨領域能力、創造力與溝通表達、學習 AI 工具、持續學習（Lifelong Learning）</td><td>AI 策略應用、資料素養（Data Literacy）與 AI 決策思維、領導與變革管理、負責任的 AI（Responsible AI）</td></tr></table>
<div class="key">初階職位減少，AI 策略思考與整合職能需求上升；企業可用一個人的成本獲得一個團隊的效率；AI 不會取代人類，但會用 AI 的人會取代不會用的人。</div>
<p>講義同時以科技公司大規模裁員與自願離職方案的新聞，說明這個趨勢已在發生。</p>`}],
quiz:[
["1-1","A supermarket used to restock with a fixed \"safety stock formula.\" It now trains a model on three years of sales, weather, and social media posts to forecast demand. Which statement best describes this change?","A shift from model-driven to data-driven decision making, now including unstructured data","公式代表人先定規則；用資料訓練代表資料驅動，社群貼文是非結構化資料。","A shift from data-driven to model-driven, because the final output is a model","名稱裡有「模型」不代表模型驅動，關鍵是規則從何而來。","Only the calculation tool changed; the way decisions are made is the same","規則來源與可用資料型態都改變了。","A shift from quantitative analysis to qualitative analysis","仍然是定量預測，文字也會先轉成數值處理。"],
["1-2","Which scenario is a Data-driven approach?","Giving the computer many historical cases of \"transaction record + whether it was fraud\" so it learns the decision rules by itself","輸入資料與輸出，產出程式，正是機器學習。","A risk analyst writes the rule \"block any single transaction over 100,000 made overseas,\" and the system checks a large number of transactions against it","處理大量資料但規則由人寫，仍是模型驅動。","Using linear programming to find the best staff schedule under known constraints","限制式與目標函數由人建立，是模型驅動。","Turning expert experience into an if-then rule base that the system uses for inference","這是專家系統（Expert Systems），規則由人提供。"],
["1-2","Which statement about the inputs and outputs of \"traditional programming\" versus \"machine learning\" is correct?","Machine learning takes data and outputs as input and produces a program (the model)","講義的對照圖：Data＋Output → Program。","Machine learning takes data and a human-written program as input and produces predicted outputs","這是傳統程式設計。","Traditional programming takes data and outputs as input and works backward to get the program (model)","兩者說反了。","The inputs and outputs of the two are the same; they differ only in computing speed","差別在於誰產生規則。"],
["1-2","A manager says, \"If we just buy faster servers, we can come up with the best pricing.\" According to the course, what is the most appropriate reply?","The modern approach emphasizes getting more relevant data and letting a model find the answer from it","對應「give me MORE data, I can find the answer」。","Agree; computing speed is still the main bottleneck of data-driven methods","課程的重點是資料，不只是速度。","No need to collect more data; have senior managers write the pricing rules from experience","回到過去的規則基礎思維。","Agree that more data helps; with enough data the best pricing is guaranteed","資料品質與相關性仍需檢驗，沒有保證。"],
["1-1","According to the lecture's steps for developing an AI management-science model, a team has already learned patterns from data and put the system online. What should it do next?","Evaluate whether the model actually improves management decisions","第三步 Evaluating the Effectiveness for Management Decisions。","Stop collecting data so the model's performance stays fixed","模型需持續監控與更新。","Switch to a more complex deep learning model to look more impressive","複雜度不是目標。","Treat model accuracy directly as revenue results","模型指標不等於決策效益。"],
["1-3","\"Network problems account for 16% of this quarter's complaints and service problems for 19%.\" Which level of the signal-to-wisdom hierarchy is this closest to?","Information","原始資料經彙整後有了脈絡與意義。","Data (a single record)","單筆留言才是資料，統計比例已加工。","Wisdom (decision judgment)","尚未涉及判斷與取捨。","Knowledge (a causal regularity)","訊號是最底層的原始波形或感測值。"],
["1-3","Which ordering from lowest to highest level is correct?","Signal → Data → Information → Knowledge → Wisdom","講義金字塔由下而上。","Data → Signal → Information → Wisdom → Knowledge","訊號在最底層，智慧在最頂層。","Signal → Information → Data → Knowledge → Wisdom","資料應在資訊之下。","Signal → Data → Knowledge → Information → Wisdom","資訊應在知識之下。"],
["1-4","A researcher wants to know which tasks AI has actually automated in real workplaces, not what it can do in theory. Which concept should be used?","Observed Exposure","它結合實際使用資料衡量真正被自動化的任務。","Number of model parameters","與職場任務無關。","Theoretical exposure: listing tasks an LLM could do in principle","理論可行不代表實際發生。","Unemployment rate","失業率受多種因素影響，不能指出哪些任務被自動化。"],
["1-4","A recent graduate works in data entry and entry-level reporting. Which response best matches the lecture's advice?","Combine business and data-analysis knowledge and master AI tools, becoming someone who understands both the technology and its application","對應初階工作者的跨領域能力與 AI 工具學習。","Perfect the existing entry and cleanup skills and win on speed and accuracy","重複性任務正是被取代的部分。","Avoid AI tools for now and focus on existing processes to lower the risk of being replaced","與「學會與 AI 協作」相反。","Jump straight to leadership and change management, leaving basic hands-on work to AI","那是中高階的重點，初階仍需實作能力。"],
["1-4","A marketing manager has generative AI simulate three price-cut scenarios and uses the first result directly. According to the lecture, which ability is she most lacking?","Understanding the biases and limits of AI output so that decisions are correct and explainable","屬於資料素養與 AI 決策思維。","Mastering more AI tools so scenario simulation runs faster","與決策品質無關。","Asking AI for a longer, more complete report to be more persuasive","長度不代表正確。","Going back to fully manual calculation to avoid using any AI in decisions","講義主張協作並監督，而非拒用。"],
["1-4","What is the most reasonable management implication of \"AI will not replace people, but people who work with AI will replace those who do not\"?","Companies should redesign jobs and training so employees can collaborate with and verify AI","重點是能力與分工的重塑。","Keep job design unchanged because the number of positions at every level will not change","講義指出初階職位將減少。","Buy AI licenses company-wide first; productivity will rise naturally with use","工具需要搭配流程與能力。","Focus training on entry-level staff only; mid- and senior-level managers do not need to touch AI","中高階需具備 AI 策略應用能力。"],
["1-1","Which is the best example of AI letting management science use more diverse data?","Turning call-center recordings into text, identifying complaint types, and feeding them into churn analysis","影音與文字是非結構化資料，AI 讓它可被分析。","Reordering the monthly-fee column in an existing Excel file before running churn analysis","本來就是結構化資料。","Keeping more decimal places in churn-model coefficients to make the data finer","沒有新增資料類型。","Scanning paper complaint forms into image files for later manual lookup","沒有轉成可分析的資料。"],
["1-2","A system draws revenue trend charts for each branch from historical data, but restocking still follows fixed rules written by the store manager. In terms of the \"decision rules,\" it is:","Model-driven / rule-based, because the decision logic is still preset by people","看規則來源，不是看有沒有畫圖。","Data-driven, because the system uses historical revenue data to support decisions","使用資料不等於從資料學出規則。","Reinforcement learning, because the fixed rules run every day and produce results","沒有由回饋中學習。","Generative AI, because the system automatically generated a trend chart for reference","繪圖不是生成式模型。"],
["1-4","After a company adopts AI, which combination best matches the lecture's view of the work that mid- and senior-level managers still need to handle themselves?","Strategic judgment, decision ethics, and team management","講義中高階挑戰的明列項目。","Data entry, routine customer service, and formatting","這些是高風險重複任務。","Every numerical step of a prediction model","可由 AI 協助。","Report layout and translation","屬可自動化的任務。"],
["1-3","A coffee chain already knows that \"delivery orders rise by 30% on rainy afternoons.\" To reach the \"Wisdom\" level, what is most appropriate?","Weigh delivery commissions, staffing, and customer experience, then decide which stores add delivery staff on rainy days","智慧是運用知識做出有取捨的判斷。","Collect weather data every minute so that order forecasts become more real-time","增加的是資料。","Plot each store's rainy-day orders as a line chart to show the size of the increase","屬於整理成資訊。","Compare rainfall with order-system records to confirm the 30% increase was not miscalculated","屬訊號層次。"]
]});
