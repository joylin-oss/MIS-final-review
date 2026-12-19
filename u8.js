UNITS.push({id:8,title:'Lab 3 決策',en:'Decide: Prompt Engineering, Gradio and Evidence Check',
map:`<h3>本單元脈絡</h3><div class="flow"><div>Prompt 設計原則</div><b>→</b><div>訊息角色</div><b>→</b><div>Pandas 先算好</div><b>→</b><div>LLM 產生策略</div><b>→</b><div>Gradio 比較 A/B/C</div><b>→</b><div>Evidence Check</div></div>`,
sections:[
{id:'8-1',t:'好的 Prompt 怎麼寫',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>Lab 3 的任務：把前兩個 Lab 的結果交給 LLM，請它提出<b>客戶挽留策略</b>。成敗的關鍵在於 <b>Prompt 寫得好不好</b>。</p>
<p>好 prompt 的三原則：<b>清晰（Clarity）</b>＝講清楚要什麼；<b>具體（Specificity）</b>＝給出數量、對象、限制；<b>結構（Structure）</b>＝規定輸出的格式。改進的流程是一個循環：<b>Design → Test → Evaluate → Refine</b>（設計→測試→評估→修正）。</p></div>
<div class="need"><p>常見技巧有三種：<b>Zero-shot</b>（不給範例直接問）、<b>Few-shot</b>（附幾個輸入輸出範例）、<b>Chain-of-Thought</b>（引導一步步推理）。本 Lab 聚焦在 zero-shot，靠改善指令內容來提升品質。</p></div>
<div class="walk"><p>對比兩個 prompt：</p><ol>
<li><b>改善前：</b>「幫我規劃一個活動。」→ AI 不知道人數、預算、形式，只能亂猜。</li>
<li><b>改善後：</b>「替 80 位學生規劃迎新活動，預算 20,000 元，請用表格列出時段、內容、負責人與費用，並附雨天備案。」→ 對象、限制、格式都明確。</li></ol>
<p>改善後的版本具備：具體的對象與數字（80 人、20,000 元）、明確的輸出結構（表格與欄位）、額外要求（雨天備案）。</p></div>
<div class="trap"><p><b>Prompt 不是越長越好</b>，而是資訊越明確越好。<br>Zero-shot 與 Few-shot 的差別只在「有沒有附範例」。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Zero-shot / Few-shot</td><td>零樣本／少樣本</td><td>不給範例／給幾個範例</td></tr><tr><td>Chain-of-Thought</td><td>思維鏈</td><td>引導逐步推理</td></tr><tr><td>Iteration</td><td>迭代</td><td>反覆修改測試</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>三原則：<b>清晰（Clarity）、具體（Specificity）、結構（Structure）</b>。迭代循環：<b>Design → Test → Evaluate → Refine</b>。</p>
<table><tr><th>技巧</th><th>做法</th></tr><tr><td>Zero-shot</td><td>不給範例直接要求</td></tr><tr><td>Few-shot</td><td>附幾個輸入輸出範例</td></tr><tr><td>Chain-of-Thought</td><td>引導逐步推理</td></tr></table>
<p>本 Lab 聚焦在從 zero-shot 出發，藉由改善指令內容提升品質。</p>
<div class="ex"><b>改善前</b>：「幫我規劃一個活動。」<br><b>改善後</b>：「替 80 位學生規劃迎新活動，預算 20,000 元，請用表格列出時段、內容、負責人與費用，並附雨天備案。」</div>`},
{id:'8-2',t:'訊息角色與 System Prompt',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>呼叫 LLM 時，訊息分成不同<b>角色（role）</b>：</p>
<ul><li><b>system：</b>整體身分與規則（你是誰、要遵守什麼）。</li><li><b>user：</b>使用者給的資料與指令。</li><li><b>assistant：</b>模型先前的回覆（多輪對話用）。</li></ul>
<p><b>System Prompt 四要素：</b>Role（角色）、Response Rules（回答規則）、Output Structure（輸出結構）、Constraints（限制）。</p></div>
<div class="need"><p>把「不變的規則」放 system、「每次不同的資料」放 user，這樣結構清楚也好重複使用。</p></div>
<div class="walk"><p>本 Lab 的 messages 結構：</p>
<pre>messages=[
 {'role':'system','content':SYSTEM_PROMPT},
 {'role':'user','content':f'【統計資料】\n{data_text}\n\n【分析指令】\n{prompt_text}'}]</pre>
<ol><li>system 放分析師的角色與規則。</li><li>user 把「統計資料」和「分析指令」分區標示，AI 才不會混淆哪些是資料、哪些是要求。</li></ol>
<p>回答後要看 <b>finish_reason</b>：若等於 'length'，代表<b>撞到詞元（token）上限而被截斷</b>，回答可能只講到一半，不能當完整結果使用。</p></div>
<div class="trap"><p><b>system 指示通常優先於 user，但不保證一定遵守</b>，所以不能取代驗證。<br>assistant 角色不是「使用者」，而是模型自己先前說過的話。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>system / user / assistant</td><td>系統／使用者／助理</td><td>三種訊息角色</td></tr><tr><td>Token</td><td>詞元</td><td>模型處理文字的單位</td></tr><tr><td>finish_reason</td><td>結束原因</td><td>'length' 代表被截斷</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>role</th><th>內容</th></tr><tr><td><code>system</code></td><td>整體身分與規則</td></tr><tr><td><code>user</code></td><td>使用者的資料與指令</td></tr><tr><td><code>assistant</code></td><td>模型先前的回覆</td></tr></table>
<p>System Prompt 四要素：<b>Role、Response Rules、Output Structure、Constraints</b>。一般而言 system 指示優先於 user，但<b>不保證一定遵守，也不能取代驗證</b>。</p>
<pre>messages=[
  {'role':'system','content':SYSTEM_PROMPT},
  {'role':'user','content':f'【統計資料】\\n{data_text}\\n\\n【分析指令】\\n{prompt_text}'}
]</pre>
<p><code>finish_reason == 'length'</code> 表示達到詞元上限、回答可能被截斷，不可當完整結果。</p>`},
{id:'8-3',t:'Data → Context → LLM',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>本節的核心觀念：<b>Data → Context → LLM</b>。<b>數字要先用 Python／pandas 算好，再交給 LLM 解讀</b>。LLM 擅長讀懂與寫作，但不擅長精確計算與逐筆比對。</p></div>
<div class="need"><p>如果直接把原始資料丟給 LLM 叫它算，它可能算錯或編造。正確分工：<b>程式負責算（可重現、可驗證）、LLM 負責解釋與提出建議</b>。</p></div>
<div class="walk"><p><b>範例一：活動報到。</b>登記 75 人、打卡紀錄 80 筆、其中重複 12 筆。</p><ol>
<li>先去重：80 − 12 ＝ 68 筆不重複，實際出席 <b>68 人</b>。</li><li>出席率 ＝ 68／75 ＝ <b>90.7%</b>。</li>
<li>如果直接用 80／75 ＝ 106.7%，出席率超過 100%，顯然錯誤。</li></ol>
<p><b>範例二：課堂資料 200 位客戶。</b>流失 56 人，流失率 ＝ 56／200 ＝ <b>28.0%</b>。分群比較：月租合約流失率 46.4%、兩年約僅 1.9%；光纖 47.9%；年資 0–12 個月 54.5%。</p>
<p>交集條件要用逐筆資料篩選，用 <b>&</b>（AND）把條件接起來：<br><code>mask = (Contract 是月租) &amp; (InternetService 是光纖) &amp; (tenure 在 0–12)</code>，結果 31 人中 22 人流失，<b>流失率 71.0%</b>。</p>
<p>另外，<code>idxmax()</code> 會回傳「最大值所在的索引」；<code>pd.cut</code> 把連續數字（年資）切成區間（0–12、13–36、37+）。</p></div>
<div class="trap"><p><b>交集人數不能由單一條件的人數推得。</b>月租 110 人、光纖 96 人，不代表「月租且光纖」就是其中某個數，必須回到逐筆資料篩選。<br><b>Churn 是歷史結果，不是未來預測</b>，也不是「目前可聯繫的名單」。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Context</td><td>脈絡（背景資料）</td><td>餵給 LLM 的資料摘要</td></tr><tr><td>mask</td><td>篩選遮罩</td><td>True／False 的篩選條件</td></tr><tr><td>pd.cut</td><td>區間切分</td><td>把數字切成區間</td></tr><tr><td>Deduplicate</td><td>去重</td><td>移除重複紀錄</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>數字先用 Python／pandas 清理與計算，再交給 LLM 解讀。</p>
<div class="ex">活動報到：登記 75 人、打卡紀錄 80 筆、其中重複 12 筆 → 實際出席 68 人，出席率 90.7%。直接用 80/75 會得到 106.7% 的錯誤答案。</div>
<p>課堂資料 200 位客戶：流失 56 人（28.0%），月費平均 65.38、中位數 71.82。</p>
<table><tr><th>分群</th><th>人數／流失</th><th>流失率</th></tr><tr><td>月租／一年／兩年</td><td>110/51、37/4、53/1</td><td>46.4%／10.8%／1.9%</td></tr><tr><td>DSL／光纖／無網路</td><td>58/7、96/46、46/3</td><td>12.1%／47.9%／6.5%</td></tr><tr><td>年資 0–12／13–36／37+</td><td>55/30、54/19、91/7</td><td>54.5%／35.2%／7.7%</td></tr><tr><td><b>月租且光纖且 0–12</b></td><td><b>31/22</b></td><td><b>71.0%</b></td></tr></table>
<pre>mask = (df['Contract'].eq('Month-to-month')
        & df['InternetService'].eq('Fiber optic')
        & df['tenure'].between(0, 12, inclusive='both'))
contract_summary['churn_rate'].idxmax()   # 最大值所在索引
pd.cut(df['tenure'], bins=[-1,12,36,float('inf')], labels=[...])</pre>
<div class="trap">交集人數不能由單一條件人數推得，必須回到逐筆資料用 <code>&</code>（AND）篩選。<code>Churn</code> 是歷史結果，不是未來預測，也不是目前可聯繫名單。</div>`},
{id:'8-4',t:'Gradio 介面',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>Gradio</b> 是一個讓你用幾行 Python 就做出<b>網頁操作介面</b>的套件。有了介面，不會寫程式的人也能按按鈕使用你的分析工具。常見元件：Textbox（文字框）、Dropdown（下拉選單）、Button（按鈕）、Markdown（顯示格式化文字）、Dataframe（表格）、Slider（滑桿）。</p></div>
<div class="need"><p>Gradio 的邏輯只有三步：<b>放元件 → 寫函式 → 用 click 把按鈕和函式接起來</b>。</p></div>
<div class="walk"><pre>def to_upper(text): return text.upper()
with gr.Blocks() as app:
    input_text = gr.Textbox()
    run_btn = gr.Button("Run")
    output_text = gr.Textbox()
    run_btn.click(fn=to_upper, inputs=input_text, outputs=output_text)
app.launch(share=True)</pre>
<ol><li>定義函式 to_upper：把文字轉大寫。</li><li>在 Blocks 版面放入：輸入框、按鈕、輸出框。</li>
<li><b>click(...)</b>：告訴系統「按下 Run 時，把輸入框內容丟給 to_upper，結果放進輸出框」。</li><li>launch 啟動網頁。</li></ol></div>
<div class="trap"><p><b>click() 只是「註冊」事件</b>，不會馬上執行，按下按鈕才執行。<br><b>fn=to_upper</b> 傳的是函式本身；寫成 <b>to_upper()</b> 會立刻呼叫它，是錯的。<br><b>share=True</b> 會產生暫時的公開連結，任何人拿到連結都能使用，所以介面中<b>不要放金鑰或個資</b>。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Gradio</td><td>網頁介面套件</td><td>快速做 AI Demo 介面</td></tr><tr><td>Component</td><td>元件</td><td>輸入框、按鈕等</td></tr><tr><td>Event / click</td><td>事件／點擊</td><td>連接按鈕與函式</td></tr><tr><td>launch(share=True)</td><td>啟動並產生公開連結</td><td>注意資安</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>元件：<code>Textbox</code>、<code>Dropdown</code>、<code>Button</code>、<code>Markdown</code>、<code>Dataframe</code>、<code>Slider</code>。</p>
<pre>def to_upper(text):
    return text.upper()
with gr.Blocks() as app:
    input_text = gr.Textbox()
    run_btn = gr.Button("Run")
    output_text = gr.Textbox()
    run_btn.click(fn=to_upper, inputs=input_text, outputs=output_text)
app.launch(share=True)</pre>
<p><code>click()</code> 只是<b>註冊</b>事件，按下按鈕才執行。<code>fn=to_upper</code> 傳入函式本身；<code>to_upper()</code> 會立刻呼叫。<code>share=True</code> 產生暫時公開連結，勿放金鑰或個資。</p><div data-w="gradio"></div>`},
{id:'8-5',t:'A/B/C 比較實驗',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>怎麼知道「給 AI 更多資料」或「改良 prompt」有沒有真的讓結果變好？答案是<b>做對照實驗</b>。本 Lab 設計三個模式：</p>
<table><tr><th>模式</th><th>資料</th><th>Prompt</th></tr><tr><td>A</td><td>客戶特徵與流失統計</td><td>P1 基本版</td></tr><tr><td>B</td><td>A ＋ 抱怨分類與需求</td><td>P1 基本版</td></tr><tr><td>C</td><td>與 B 完全相同</td><td>P2 改良版</td></tr></table></div>
<div class="need"><p>科學對照的鐵則：<b>每次只改一個因素</b>，才知道差異是哪裡來的。</p></div>
<div class="walk"><ol>
<li><b>A → B：</b>只多加了抱怨資料，prompt 沒變 → 看「<b>資料</b>」的影響。</li>
<li><b>B → C：</b>資料沒變，只改了 prompt → 看「<b>Prompt</b>」的影響。</li>
<li>若 A 直接比 C，資料和 prompt 同時變，就說不清楚是誰的功勞。</li></ol>
<p><b>P2 改良版 prompt 要求</b>每項策略包含：目標客群與依據、具體方案、執行計畫、試辦規劃（要有對照方式）、KPI。並規定：不知道的數字要標示「需查核」，改善目標要註明是「建議目標」，避免 AI 把猜測講成事實。</p></div>
<div class="trap"><p><b>回答變長不等於變正確。</b>B、C 寫得比較詳細，但其中的數字與可行性仍需查核。<br>同時改兩個變因的實驗，無法判斷因果。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>A/B Testing</td><td>對照實驗</td><td>比較兩種做法</td></tr><tr><td>Controlled variable</td><td>控制變因</td><td>保持不變的條件</td></tr><tr><td>KPI</td><td>關鍵績效指標</td><td>衡量成效的數字</td></tr><tr><td>Pilot</td><td>試辦</td><td>小規模先試</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>模式</th><th>資料</th><th>Prompt</th></tr><tr><td>A</td><td>客戶特徵與流失統計</td><td>P1 基本版</td></tr><tr><td>B</td><td>A ＋ 抱怨分類與需求</td><td>P1</td></tr><tr><td>C</td><td>與 B 完全相同</td><td>P2 改良版</td></tr></table>
<p>每次只改一個因素：<b>A→B 看資料的影響，B→C 看 Prompt 的影響</b>。</p>
<p>P2 要求每項策略包含：目標客群與依據、具體方案、執行計畫、試辦規劃（對照方式）、KPI；未知數字要標示需查核，改善目標註明「建議目標」。</p>
<div class="key">回答變長不等於正確；B、C 的策略仍需查核數字與可行性。</div>`},
{id:'8-6',t:'Evidence Check',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>LLM 會一本正經地寫出<b>看起來很合理、實際上是錯的數字</b>（幻覺）。<b>Evidence Check（證據檢核）</b>就是拿 AI 寫出的主張，回頭用 pandas 逐項查證。流程：</p>
<ul><li><b>生成前：</b>用 pandas 準備可信的統計，放進 prompt。</li><li><b>生成後：</b>針對 AI「實際寫出」的主張，再查一次。</li></ul></div>
<div class="need"><p>就算你給了正確資料，AI 仍可能在引用、組合或推論時出錯，所以生成後一定要查。</p></div>
<div class="walk"><p>檢核表範例：</p>
<table><tr><th>客群</th><th>AI 寫的</th><th>pandas 查的</th><th>差異</th><th>結果</th></tr>
<tr><td>光纖且年資 13–36</td><td>54</td><td>28</td><td>26</td><td>FAIL</td></tr><tr><td>月租且年資 0–12</td><td>55</td><td>51</td><td>4</td><td>FAIL</td></tr></table>
<p>為什麼錯？54 與 55 剛好是「單一年資區間」的人數（年資 0–12 有 55 人、13–36 有 54 人）。AI 把<b>單一條件的人數</b>套在<b>交叉客群</b>上，張冠李戴。</p></div>
<div class="trap"><p><b>統計上的關聯不等於因果。</b>抱怨與流失同時出現，不代表抱怨「造成」流失。AI 若寫「只要改善 X 就能降低流失」，這是超出資料的推論，需要試辦實驗（對照）才能驗證。<br>只檢查「AI 有沒有寫數字」不夠，要檢查數字<b>對不對</b>。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Hallucination</td><td>幻覺</td><td>AI 編造看似合理的內容</td></tr><tr><td>Evidence Check</td><td>證據檢核</td><td>用資料查證 AI 主張</td></tr><tr><td>Correlation vs Causation</td><td>相關 vs 因果</td><td>同時出現不等於造成</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>生成<b>前</b>用 pandas 準備可信統計；生成<b>後</b>針對 AI 實際寫出的主張再查一次。</p>
<table><tr><th>客群</th><th>AI 範例</th><th>pandas</th><th>差異（AI−pandas）</th><th>結果</th></tr><tr><td>光纖且年資 13–36</td><td>54</td><td>28</td><td>26</td><td>FAIL</td></tr><tr><td>月租且年資 0–12</td><td>55</td><td>51</td><td>4</td><td>FAIL</td></tr></table>
<p>54 與 55 剛好是單一年資區間的人數：AI 把單一條件的數字套到交叉客群上。</p>
<div class="trap">統計上的關聯不等於因果；抱怨與流失同時出現，不代表抱怨造成流失。</div>`}],
quiz:[
["8-1","To get a usable result from \"write marketing copy for me,\" which rewrite is best?","Specify the product, target customers, word count, tone, and output format","清晰、具體、有結構。","Ask the model to play the world's best marketing guru and give it everything","沒有具體標準。","Repeat the original request three times to make the model take it more seriously","沒有新增資訊。","Start with \"You know what I want\" and let the model improvise creatively","模型缺乏脈絡。"],
["8-1","A classmate attaches three \"question → ideal answer\" pairs and then asks a new question. This is:","Few-shot prompting","提供範例。","Zero-shot prompting","沒有範例才是。","Fine-tuning","沒有更新模型權重。","Grid Search","調參方法。"],
["8-2","A System Prompt says \"do not make up numbers.\" Which judgment is correct?","It can guide behavior but does not guarantee compliance, so results must still be checked","不能取代驗證。","The model will never make a mistake from now on","沒有保證。","The system message has no effect on the output","會影響。","A user message always overrides the system message","一般 system 優先。"],
["8-2","Which of the following is the \"Output Structure\" of a System Prompt?","Answer in three parts, in order: current situation, recommendation, risks","規定輸出結構。","You are a CRM analyst at a telecom company and are familiar with customer retention","Role。","Do not speculate about numbers that are not provided; anything without evidence must be marked as an assumption","Constraints。","Always use Traditional Chinese and keep a professional and polite tone","Response Rules。"],
["8-2","The API returns finish_reason = length. How should it be handled?","Treat it as possibly truncated, do not count it as a complete strategy, and retry with a shorter request or a higher limit","length 代表達詞元上限。","It means the model has finished writing everything and the answer is just long","相反。","It means the API key quota is used up and the key must be replaced before sending again","會是另一種錯誤。","Use the first half directly, because the important content is usually written first","可能缺少關鍵內容。"],
["8-3","An event has 75 people registered, 80 check-in records, and 12 duplicates. What should be done before handing the data to an LLM?","First deduplicate with code to get 68 people, then compute 90.7% and give that to the model","確定性計算交給程式。","Give the model the three numbers 80, 75, and 12 and ask it to compute the attendance rate itself","會得出超過 100%。","Paste the raw check-in records to the model and ask it to find the duplicates and then compute","無依據。","Compute 80/75 directly and then ask the model to explain why it is over 100%","失去分母。"],
["8-3","It is known that 96 customers use fiber and 110 are month-to-month. Can you deduce the number who are \"fiber AND month-to-month\"?","No; you must go back to the row-level data and filter with &","邊際人數無法決定交集。","Yes; multiplying the two proportions estimates the actual number","無意義。","Yes; take the smaller of the two, 96, as the size of the intersection","超過全體。","Yes; add the two and subtract the total of 200","不保證全部重疊。"],
["8-3","To find the index of the row with the highest churn rate in contract_summary, which should you use?","idxmax()","回傳最大值索引。","max()","回傳最大值本身。","value_counts()","計次。","sort_index()","依索引排序。"],
["8-3","Marketing wants to mail retention letters directly to the 22 people who churned in the \"month-to-month + fiber + 0–12 months\" segment. What is the biggest problem?","Churn = Yes is a historical record of customers who already left, not a list of current customers to retain","需先確認在用客戶。","A sample of 22 is too small; it must first be expanded to over a hundred before mailing","人數不是問題。","The list uses only three conditions; gender and age must be added before mailing","無此限制。","A 71% churn rate means only about 29% might respond, so the return is too low","誤讀比例。"],
["8-4","What happens if you write run_btn.click(fn=to_upper(), ...)?","It tries to call the function while the interface is being built (and fails for a missing argument), instead of only when the button is clicked","應傳函式本身。","It is exactly the same as fn=to_upper; the function runs only after the button is clicked","不同。","The function runs twice when the button is clicked, and the output is shown twice","與外觀無關。","Gradio automatically fills the input-box content into the parentheses and runs it normally","不會。"],
["8-4","Which component is most suitable for letting the user pick one of three fixed modes A, B, and C?","gr.Dropdown","固定選項。","gr.Textbox","自由輸入易打錯。","gr.Slider","連續數值。","gr.Dataframe","表格。"],
["8-5","To learn the effect of \"adding the complaint data\" by itself, which pair should be compared?","A and B","同 Prompt，只差資料。","B and C","差在 Prompt。","A and C","資料與 Prompt 同時改變。","C and C","沒有變因。"],
["8-5","A group changed the data, the prompt, and the model all at once, and the output got better. What is the conclusion?","It is impossible to tell which factor caused the improvement","多個變因混雜。","The improvement mainly came from the prompt, since instructions usually have the biggest effect","不能確定。","The improvement mainly came from the model, since capability sets the ceiling on output quality","不能確定。","All three helped, and each can be counted as contributing about one third","無根據。"],
["8-6","The AI writes \"54 customers are on fiber with tenure of 13–36 months,\" but pandas gives 28. What is the most likely source of the error?","It used the total number of customers with tenure of 13–36 months as the size of the cross segment","54 正是單一區間人數。","The data were loaded twice along the way, roughly doubling the counts","資料固定 200 筆。","The & condition in pandas applies only to the first condition, which is a program limitation","可以。","The AI back-calculated the count from a rounded churn rate, which is a normal error","差距太大。"],
["8-6","The AI writes \"network-quality complaints cause customers to churn.\" How should this be handled according to the course?","Rewrite it as an association or hypothesis, and design a separate pilot to verify causation","統計觀察不能直接當因果。","Keep the sentence and add the churn-rate figure to make the causal claim stronger","缺乏因果證據。","Since causation cannot be proven, delete the whole complaint analysis","資料仍有價值。","Ask the model for more detailed reasons, and adopt it once the reasons are sufficient","語氣不增加證據。"]
]});
