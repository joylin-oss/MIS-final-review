UNITS.push({id:7,title:'Lab 2 解釋',en:'Explain: pandas, Visualization and Groq API',
map:`<h3>本單元脈絡</h3><div class="flow"><div>用 customerID 合併客戶資料與抱怨</div><b>→</b><div>分組統計</div><b>→</b><div>視覺化</div><b>→</b><div>呼叫 LLM API 分類留言</div><b>→</b><div>驗證與解讀限制</div></div>`,
sections:[
{id:'7-1',t:'合併與分組統計',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>Lab 2 的任務：拿到 Lab 1 預測出的「高流失風險客戶」，再結合他們的<b>客戶抱怨留言</b>，用 AI 把抱怨分類，幫客服團隊找出該優先處理的問題。第一步是學會兩個 pandas 工具：<b>分組統計（groupby）</b>與<b>合併（merge）</b>。</p>
<ul><li><b>value_counts()：</b>數一數每個類別有幾筆，例如各種合約各有多少客戶。</li>
<li><b>groupby("Contract")：</b>依「合約」把客戶分成幾堆，之後對每一堆分別算平均、加總、計數。</li>
<li><b>merge：</b>像 Excel 的 VLOOKUP，用共同的欄位（這裡是 customerID）把兩張表接在一起。</li></ul></div>
<div class="need"><p>為什麼需要 merge？因為「預測名單」和「抱怨留言」是兩份不同的檔案，只有接起來才知道「某位高風險客戶說了什麼」。接表時要小心兩件事：保留哪些列（how）、ID 是否重複（validate）。</p></div>
<div class="walk"><p>逐字讀這行指令：</p>
<pre>test_ids.merge(complaints, on="customerID", how="inner", validate="one_to_one")</pre>
<ol><li><b>on="customerID"</b>：用客戶編號對應。</li>
<li><b>how="inner"</b>：只留下<b>兩邊都有</b>的 ID（交集）。</li>
<li><b>validate="one_to_one"</b>：檢查兩邊的 ID 都沒有重複；一旦重複就直接報錯，避免悄悄多出資料。</li></ol>
<p>再看一個分組統計：<code>df.groupby("Contract")["MonthlyCharges"].mean().sort_values(ascending=False)</code>，意思是「依合約分組 → 取月費欄 → 算平均 → 由大到小排序」。結果月租客戶 3,875 位（55.0%），平均月費 66.40，是三種合約中最高的。</p></div>
<div class="trap"><p><b>inner 不等於 left。</b>inner 只留交集；left 會保留左表全部，沒配到的填 NaN。<br>groupby 本身只是「分堆」，後面要接 mean、sum、count 等聚合才會有數字。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>groupby</td><td>分組</td><td>依某欄分堆再統計</td></tr><tr><td>merge / join</td><td>合併</td><td>用共同欄位接兩張表</td></tr><tr><td>inner join</td><td>內部合併</td><td>只留兩邊都有的</td></tr><tr><td>one_to_one</td><td>一對一</td><td>兩邊 ID 都不重複</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><pre>df["Contract"].value_counts()               # 各類筆數
g = df.groupby("Contract")
g.get_group("Month-to-month")               # 取出某一組
df.groupby("Contract")["MonthlyCharges"].mean().sort_values(ascending=False)
test_ids.merge(complaints, on="customerID", how="inner", validate="one_to_one")</pre>
<p><code>how="inner"</code> 只保留兩邊都有的 ID；<code>validate="one_to_one"</code> 若 ID 重複會直接報錯。</p>
<table><tr><th>合約</th><th>客戶數</th><th>比例</th><th>平均月費</th></tr><tr><td>Month-to-month</td><td>3,875</td><td>55.0%</td><td>66.40</td></tr><tr><td>One year</td><td>1,473</td><td>20.9%</td><td>65.05</td></tr><tr><td>Two year</td><td>1,695</td><td>24.1%</td><td>60.77</td></tr></table>`},
{id:'7-2',t:'matplotlib 與 seaborn',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>統計出數字後，要<b>畫成圖</b>才容易看出規律。Python 有兩個畫圖套件：<b>matplotlib</b>（基礎、可高度客製）與 <b>seaborn</b>（建在 matplotlib 上，語法更簡短、預設更好看）。</p>
<p>選圖的原則是「問題決定圖形」：</p>
<ul><li>看<b>趨勢</b>（隨時間變化）→ 折線圖。</li><li><b>比較類別</b>（哪一類比較多）→ 長條圖。</li><li>看<b>兩個數字的關係</b> → 散佈圖。</li><li>看<b>一個數字的分布</b> → 直方圖。</li></ul></div>
<div class="need"><p>圖要「誠實」。這一節最重要的觀念是<b>用比例，而不是筆數</b>來比較組成。</p></div>
<div class="walk"><p>情境：比較三種合約的「抱怨類型組成」。月租客戶有 3,875 位，兩年約 1,695 位。</p><ol>
<li>若直接畫各類抱怨的筆數，月租客戶人數多，每類都會比較高，你會誤以為月租客戶「更不滿」。</li>
<li>解法：用 <b>100% 堆疊長條圖</b>，每一列除以該列總數，每根長條一樣高，比的是「占比」。</li>
<li>這樣才能公平回答「各合約的抱怨類型組成有何不同」。</li></ol>
<p>常用參數白話版：<b>plt.scatter</b> 的 s＝點的大小、c＝顏色、marker＝形狀、alpha＝透明度；<b>seaborn</b> 的 hue＝依類別上色、bins＝直方圖切成幾格、kde＝疊上平滑的密度曲線；<b>plt.subplot(2,1,1)</b>＝2 列 1 欄的第 1 格。</p></div>
<div class="trap"><p><b>人數不同的群組，不要直接比筆數</b>，要比比例。<br>seaborn 並不是取代 matplotlib，而是在它之上簡化語法。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Line / Bar / Scatter / Histogram</td><td>折線／長條／散佈／直方圖</td><td>趨勢／比較／關係／分布</td></tr><tr><td>hue</td><td>顏色分組</td><td>依類別上不同顏色</td></tr><tr><td>alpha</td><td>透明度</td><td>點重疊時比較看得清</td></tr><tr><td>100% stacked bar</td><td>百分比堆疊長條圖</td><td>比較組成比例</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>指令</th><th>圖</th><th>用途</th></tr><tr><td><code>plt.plot</code></td><td>折線</td><td>趨勢</td></tr><tr><td><code>Series.plot.bar</code></td><td>長條</td><td>類別比較</td></tr><tr><td><code>plt.subplot(2,1,1)</code></td><td>子圖</td><td>2 列 1 欄的第 1 格</td></tr><tr><td><code>plt.scatter(x,y,s,c,marker,alpha,label)</code></td><td>散佈</td><td>s 大小、c 顏色、marker 形狀、alpha 透明度</td></tr><tr><td><code>sns.scatterplot／lineplot</code></td><td>散佈／折線</td><td>hue 顏色分組、style 樣式、size 大小、errorbar 誤差帶</td></tr><tr><td><code>sns.histplot</code></td><td>直方</td><td>bins 組數、multiple 堆疊方式、kde 密度曲線</td></tr></table>
<div class="ex">比較不同合約的抱怨「組成」時用 100% 堆疊長條圖（每列除以該列總數），因為各合約人數差很多，直接比筆數會誤導。</div>`},
{id:'7-3',t:'API 與 Groq',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>API</b> 是程式之間溝通的介面。想像在餐廳點餐：你（程式）把訂單（request）交給服務生（API），廚房（AI 模型）做好後，服務生把餐點（response）送回來。你不需要知道廚房怎麼運作。</p>
<p>Lab 2 透過 <b>Groq API</b> 呼叫大型語言模型，把每則抱怨交給它分類。<b>API key</b> 是你的「通行證」，用來識別身分與計費額度。</p></div>
<div class="need"><p>API key 絕對不能直接寫在程式碼裡（貼到網路或交作業就外洩了）。正確做法是存在 Colab 的 <b>Secrets</b>（名稱 Groq），程式再用 userdata.get 取出。</p></div>
<div class="walk"><p>逐行讀程式：</p>
<pre>client = Groq(api_key=userdata.get("Groq"))
response = client.chat.completions.create(
    model=MODEL,
    messages=[{"role":"system","content":SYSTEM_PROMPT},
              {"role":"user","content":complaint_text}],
    response_format={"type":"json_object"},
    temperature=0.2)
result = json.loads(response.choices[0].message.content or "{}")</pre>
<ol><li>用 Secrets 裡的金鑰建立連線 client。</li><li>messages 放兩則訊息：system 規定規則，user 放這則抱怨。</li>
<li><b>response_format=json_object</b>：要求輸出 JSON 格式，程式才好解析。</li>
<li><b>temperature=0.2</b>：數字越低，輸出越穩定、越少隨機。分類任務希望穩定，所以設低。</li>
<li><b>json.loads</b>：把回傳的 JSON 文字轉成 Python 字典，之後才能取欄位。「or "{}"」是回傳空白時的保險。</li></ol>
<p>免費額度有限（每分鐘 30 次請求、每日 1,000 次），所以批次處理要<b>分批、每批存檔、失敗可續跑</b>，不要一次全跑到爆。</p></div>
<div class="trap"><p><b>課程大綱寫 Gemini API，但 Lab 2 實際使用的是 Groq API</b>，以實作內容為準。<br>API key 不能寫進程式、也不能貼進共用文件。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>API</td><td>應用程式介面</td><td>程式之間的溝通窗口</td></tr><tr><td>Request / Response</td><td>請求／回應</td><td>送出／收到</td></tr><tr><td>API key</td><td>金鑰</td><td>識別身分的通行證</td></tr><tr><td>temperature</td><td>溫度</td><td>越低越穩定</td></tr><tr><td>Rate limit</td><td>速率限制</td><td>每分鐘／每日額度</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p><b>API</b>：程式之間溝通的介面。送出 <b>request</b>、收到 <b>response</b>；<b>API key</b> 用來識別身分，應存在 Colab Secrets（名稱 <code>Groq</code>），不要寫在程式裡。</p>
<pre>from google.colab import userdata
from groq import Groq
client = Groq(api_key=userdata.get("Groq"))
MODEL = "openai/gpt-oss-20b"
response = client.chat.completions.create(
    model=MODEL,
    messages=[{"role":"system","content":SYSTEM_PROMPT},
              {"role":"user","content":complaint_text}],
    response_format={"type":"json_object"},
    reasoning_effort="low", temperature=0.2)
result = json.loads(response.choices[0].message.content or "{}")</pre>
<p>免費額度有限（每分鐘 30 次請求、每日 1,000 次、每分鐘 8,000 與每日 200,000 詞元），批次處理需分批存檔、失敗可續跑。</p>
<div class="trap">課程大綱寫 Gemini API，但 Lab 2 投影片與作業實際使用 Groq API，請以實作內容為準。</div>`},
{id:'7-4',t:'Prompt 與抱怨分類',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>Prompt</b> 就是你給 AI 的指令。寫得好不好，直接決定分類結果好不好。Prompt 五要素：<b>角色（Role）、任務（Task）、背景（Context）、範例（Examples）、輸出格式（Format）</b>。三個原則：清晰、具體、反覆實驗。</p>
<p>Lab 2 把抱怨分成五類（代碼固定，才能統計）：C1 價格與帳單、C2 網路品質、C3 客服服務、C4 合約與續約、C5 其他服務問題。</p></div>
<div class="need"><p>留言常常混著好幾件事，AI 需要有<b>判斷規則</b>：以「主要訴求」歸類。如果 prompt 沒講規則，每次判斷可能不同。</p></div>
<div class="walk"><p>範例留言：「網路已經修好，但聯繫客服三次都沒回覆」。</p><ol>
<li>提到了網路（C2）和客服（C3）。</li><li>但「網路已經修好」，問題已解決。</li>
<li>目前真正的不滿是「等不到回覆」，所以主要訴求歸 <b>C3 客服服務</b>。</li></ol>
<p><b>程式不能盲信 AI 的輸出，要檢查：</b></p><ul><li>predicted_issue 必須是 C1–C5 其中之一（不能 AI 自創 C6）。</li><li>customer_need（客戶需求）不能是空白。</li><li>需求只能根據留言內容寫，不可加料、不可編造客戶沒說的事。</li></ul>
<p>檢查失敗的資料要標記或重跑，而不是直接丟進統計。</p></div>
<div class="trap"><p><b>多個問題混在一則留言時</b>，歸類依據是「主要訴求」，不是「第一個出現的關鍵字」。<br>Prompt 好不等於輸出一定對，所以仍需要程式驗證。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Prompt</td><td>提示詞</td><td>給 AI 的指令</td></tr><tr><td>Role / Task / Context / Examples / Format</td><td>角色／任務／背景／範例／格式</td><td>五要素</td></tr><tr><td>Validation</td><td>驗證</td><td>檢查輸出是否合規</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>Prompt 五要素：<b>角色、任務、背景、範例、輸出格式</b>；原則：<b>清晰、具體、實驗</b>。</p>
<table><tr><th>代碼</th><th>類別</th><th>內容</th></tr><tr><td>C1</td><td>價格與帳單</td><td>月費、扣款、費用明細、升級加購費用</td></tr><tr><td>C2</td><td>網路品質</td><td>網速、延遲、訊號、斷線</td></tr><tr><td>C3</td><td>客服服務</td><td>態度、等待、案件進度、不知找誰</td></tr><tr><td>C4</td><td>合約與續約</td><td>綁約、解約、續約、變更條件</td></tr><tr><td>C5</td><td>其他服務問題</td><td>附加功能、設定、帳號操作</td></tr></table>
<div class="ex">「網路已經修好，但聯繫客服三次都沒回覆」→ 主要訴求是等待回覆，歸 C3。</div>
<p>程式要檢查回傳：<code>predicted_issue</code> 必須在 C1–C5、<code>customer_need</code> 非空白，且只能根據留言內容撰寫，不可加料。</p>`},
{id:'7-5',t:'評估與限制',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>AI 分完類之後，要問：<b>它分得準嗎？</b> 做法是拿一份<b>人工標註的正確答案</b>，與模型預測比對。常用指標：</p>
<ul><li><b>Accuracy：</b>整體答對比例。</li><li><b>各類別 Precision／Recall：</b>每一類各自的精確率與召回率。</li>
<li><b>Macro-F1：</b>把每一類的 F1 取平均，每一類權重一樣，不管那一類有多少筆。</li><li><b>混淆矩陣：</b>看哪一類最常被誤判成哪一類。</li></ul></div>
<div class="need"><p>多類別問題用 Macro-F1 的理由：小類別（例如 C5）如果只看 Accuracy，錯了也不太影響總分；Macro-F1 讓每一類同等重要，才能發現「弱類別」。</p></div>
<div class="walk"><p>假設 5 類 F1 分別為 0.9、0.8、0.7、0.6、0.5，Macro-F1 ＝ (0.9＋0.8＋0.7＋0.6＋0.5)／5 ＝ <b>0.70</b>。</p>
<p>如果混淆矩陣顯示 C2 常被判成 C3，就回頭檢查這兩類的定義與 prompt 規則是否重疊。</p></div>
<div class="trap"><p><b>限制要誠實說：</b>(1) 本課的抱怨是<b>合成資料</b>；(2) LLM 分類可能出錯，且受 prompt 影響；(3) 小樣本、類別很清楚的合成留言得到高分，<b>不代表真實客服文本也一樣</b>。<br>用幾筆示範資料畫出的類別比例，不能代表全體客戶。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Macro-F1</td><td>宏平均 F1</td><td>各類 F1 取平均</td></tr><tr><td>Confusion Matrix</td><td>混淆矩陣</td><td>真實 vs 預測對照表</td></tr><tr><td>Synthetic data</td><td>合成資料</td><td>人造的練習資料</td></tr><tr><td>Generalization</td><td>泛化</td><td>推廣到新資料的能力</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>拿人工標籤和模型預測比對：Accuracy、各類 Precision／Recall、Macro-F1（各類 F1 的平均）、混淆矩陣。</p>
<p>限制：本課抱怨是<b>合成資料</b>；LLM 分類可能出錯且受 Prompt 影響；小樣本、類別清楚的合成留言得到高分，不代表真實客服文本也一樣。</p>
<div class="trap">用幾筆示範資料畫出的類別比例，不能代表全體客戶。</div>`}],
quiz:[
["7-1","To compute \"the average monthly charge for each contract type,\" which code is correct?","df.groupby(\"Contract\")[\"MonthlyCharges\"].mean()","依合約分組後對月費取平均。","df.groupby(\"MonthlyCharges\")[\"Contract\"].mean()","分組與彙總欄位顛倒。","df[\"Contract\"].value_counts().mean()","算的是各組筆數的平均。","df[\"MonthlyCharges\"].mean(\"Contract\")","不是分組語法。"],
["7-1","A merge uses how=\"inner\" and validate=\"one_to_one\". What happens if one ID appears twice in the complaints file?","The validation fails and an error is raised","one_to_one 要求兩邊 ID 唯一。","Only the first record is kept automatically","不會自動去重。","The two pieces of text are merged automatically","不會。","validate is ignored and the merge proceeds as usual","validate 就是要擋下。"],
["7-1","According to the Lab 2 results, which statement is correct?","Month-to-month customers are the most numerous and also have the highest average monthly charge (about 66.40)","3,875 人、55%。","Two-year customers are the second most numerous and have the highest average monthly charge (about 66.40)","兩年約最低，約 60.77。","One-year customers are the fewest and have the lowest average monthly charge (about 60.77)","一年約最少。","Month-to-month customers are more than half, but their average monthly charge is the lowest of the three","月租超過一半。"],
["7-2","You want one scatter plot to use color to tell contract types apart. Which seaborn parameter should you use?","hue","依類別上色。","bins","直方圖組數。","alpha","透明度。","kde","密度曲線。"],
["7-2","What does plt.subplot(2,1,1) mean?","The 1st subplot in a layout of 2 rows and 1 column","列、欄、序號。","The 1st subplot in a layout of 1 row and 2 columns","參數順序不同。","The 1st subplot in a layout of 2 rows and 2 columns","不是。","The 2nd subplot in a layout of 1 row and 1 column","那是 figsize 類設定。"],
["7-2","There are 153 month-to-month records and 35 one-year records. To compare the complaint-type composition of the two groups fairly, what should you do?","Convert each row to percentages and then draw a stacked bar chart","消除樣本數差異。","Compare the counts of each type directly","月租自然較多。","Plot only the month-to-month group","無法比較。","Copy the one-year data until it reaches 153 records","扭曲資料。"],
["7-3","A classmate writes the API key directly in the notebook and shares it with the whole class. What are the main problem and the fix?","The key can be leaked and abused; store it in Colab Secrets and replace the key","金鑰代表身分與額度。","No problem, as long as the notebook is shared only with classmates","不是。","The main issue is shared request quota; classmates just need to agree on usage times","風險在盜用。","Delete that line and share again; the original key can still be used as usual","已外流就應更換。"],
["7-3","When classifying 250 messages in a batch, progress is saved every 10 records and already-finished IDs are skipped. What is the main purpose?","If a quota limit or an interruption occurs, the run can resume without repeating calls","節省額度並保留成果。","So that the model can see the messages already classified and keep its judgments consistent","每次呼叫獨立。","So that each message is classified several times to raise classification accuracy","與準確率無關。","So that several messages are merged into one request to avoid exceeding the token limit","仍需要。"],
["7-3","Even after setting response_format={\"type\":\"json_object\"}, you still check whether the issue is in C1–C5. Why?","A JSON format does not guarantee that the field values are valid or correct","仍需驗證。","JSON mode makes the model stop replying","不會。","The check automatically corrects the classification","只會拋錯。","Because C1–C5 are reserved words in JSON","不是。"],
["7-4","Message: \"I was overcharged 200 on my bill, I waited a long time on the customer service line, and what I most want is a refund.\" According to the rules, which category should it be assigned to?","C1 Pricing and billing","以客戶最希望改善的事項為準。","C3 Customer service","等待是背景，主要訴求是退費。","C2 Network quality","未提網路。","Output both C1 and C3","只能選一類。"],
["7-4","A message says only \"it often disconnects at night.\" Which customer_need best meets the requirements?","Improve the nighttime network disconnection problem","忠於原文。","Free upgrade to fiber and a refund of one month's fee","加了原文沒有的要求。","Customer service staff attitude needs to improve","與留言無關。","The customer intends to cancel the contract","推測。"],
["7-4","To make the classification results reliably readable by a program, what is the most direct and effective thing to put in the prompt?","Explicitly specify the JSON field names and the allowed values","輸出格式要素。","Ask the model to \"answer in more detail\"","更難解析。","Ask the model to \"feel free to improvise\"","不穩定。","Set the temperature to the maximum","增加變異。"],
["7-5","A model agrees 100% with the labels on 40 synthetic messages. What is the most rigorous conclusion?","It agrees on this sample; its performance on real messages still needs separate verification","樣本小且為合成。","100% accuracy means the prompt is already optimal and can be used for fully automatic classification","過度推論。","The sample does not overlap with the original 250, so real customer service will be equally accurate","仍需抽查。","A Macro-F1 of 1 means later manual review can be dropped","全對則為 1。"],
["7-5","Among the five categories C3 is very rare; the model's overall Accuracy is high, but C3 is almost entirely wrong. Which metric exposes the problem better?","Macro-F1 and per-class Recall","各類等權。","Overall Accuracy and the Precision of the majority class","多數類主導。","The count and share of messages in each category","與分類無關。","Weighted-F1 (weighted by the number of messages in each class)","加權 F1 會較受多數類表現影響，可能掩蓋少數類 C3 的問題。"],
["7-5","A demo takes only the first 6 messages to draw the category shares, and the slide says \"our customers complain most about price.\" What is the problem?","The sample is too small and not randomly drawn, so it cannot be generalized to all customers","代表性不足。","A bar chart is not suitable for showing category shares; a line chart should be used to generalize","可以。","The first 6 messages cover fewer than five categories; once all five are covered it can be generalized","不需要。","As long as the classification model is accurate enough, the shares from 6 messages can represent everyone","相反需謹慎。"]
]});
