UNITS.push({id:3,title:'模型訓練與評估',en:'Training and Evaluation',
map:`<h3>本單元脈絡</h3><div class="flow"><div>資料怎麼切</div><b>→</b><div>樣本少怎麼驗證</div><b>→</b><div>學太少與學太多</div><b>→</b><div>離群值與表現因素</div><b>→</b><div>用什麼指標評分</div></div>`,
sections:[
{id:'3-1',t:'訓練、驗證、測試與 No Free Lunch',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>想像你在準備一場考試：</p>
<ul><li><b>訓練集（Training set）</b>＝平常寫的課本習題。模型靠它學習，決定模型內部的數字（例如神經網路的權重）。</li>
<li><b>驗證集（Validation set）</b>＝模擬考。用來比較不同做法、決定模型的結構或設定（例如神經網路要幾層）。</li>
<li><b>測試集（Test set）</b>＝正式考試。只在最後用來檢查「真正實力」，也就是對沒見過的資料表現如何，這種能力叫<b>泛化（Generalization）</b>。</li></ul>
<p>這三份資料不能混用。尤其<b>測試集絕對不能參與訓練或挑選模型</b>。</p></div>
<div class="need"><p>如果你看了測試集分數再回頭調整模型，等於先偷看了考題，測出來的分數會偏高。模型一上線面對真正的新資料，表現就會讓人失望。所以才要多留一份「驗證集」專門給你反覆比較，把「正式考試」留到最後。</p></div>
<div class="walk"><p>用一個常見的錯誤來看：</p><ol>
<li>團隊試了 30 組模型設定，每次都看測試集分數，最後報告其中最高的分數。</li>
<li>問題：測試集已經被拿來「選模型」，30 次裡總有幾次是運氣好，最高分是過度樂觀的估計。</li>
<li>正確做法：用驗證集（或交叉驗證）比較 30 組設定；選定一組後，才用測試集評分<b>一次</b>。</li></ol>
<p><b>No Free Lunch（沒有免費的午餐）：</b>沒有任何一種演算法在所有問題上都最強。而且訓練資料與實際使用的資料分佈要有一定相似度，否則換了環境，原本表現很好的模型也可能崩潰。例如用台北通勤資料訓練的叫車需求模型，直接套到觀光離島，表現很可能大幅下滑。</p></div>
<div class="trap"><p><b>驗證集 vs 測試集：</b>驗證集可以反覆用來選模型；測試集最後才用，而且不能回頭調整。<br>「用測試集補缺失值」也是不行的，因為會把測試集的資訊洩漏進訓練流程。<br>新資料分佈改變（例如個人客戶改成企業客戶）造成預測失準，原因是<b>分佈不一致</b>，不是演算法不夠新。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Training / Validation / Test set</td><td>訓練／驗證／測試集</td><td>學習／選模型／最後驗收</td></tr><tr><td>Generalization</td><td>泛化</td><td>對新資料也表現好</td></tr>
<tr><td>Universal set</td><td>母體</td><td>所有可能資料，看不到全貌</td></tr><tr><td>No Free Lunch</td><td>沒有免費的午餐</td><td>沒有萬能演算法</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th>資料集</th><th>用途</th><th>比喻</th></tr><tr><td>訓練集 Training</td><td>訓練模型、決定參數（如神經網路權重）</td><td>課本習題</td></tr><tr><td>驗證集 Validation</td><td>模型選擇與最終優化（如網路結構）</td><td>模擬考</td></tr><tr><td>測試集 Test</td><td>檢驗訓練好模型的推廣（泛化 Generalization）能力</td><td>正式考試</td></tr></table>
<p>母體（Universal set）看不到；訓練集是蒐集到的部分；測試資料代表實際使用時遇到的新資料。</p>
<p><b>沒有免費的午餐（No Free Lunch）</b>：沒有任何演算法在所有問題上都最好。訓練與測試資料需有一定的分佈一致性；換成無關的分佈，原本很好的模型也可能崩潰。</p>
<div class="ex">用台北的通勤資料訓練的叫車需求模型，直接套到觀光離島，表現很可能大幅下滑。</div>`},
{id:'3-2',t:'k 折交叉驗證',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>如果資料只有 150 筆，你把它切成 80% 訓練、20% 驗證，分數會因為「剛好切到哪些資料」而忽高忽低，很不穩。<b>k 折交叉驗證（k-fold Cross Validation）</b>的想法是：<b>讓每一份資料都輪流當一次驗證</b>。</p>
<p>做法：把開發用的資料隨機分成 k 份（k 個「折」）。每一輪拿其中 1 份當驗證折，其餘 k−1 份當訓練資料。總共訓練 k 次，最後把 k 次的分數<b>平均</b>。</p></div>
<div class="need"><p>資料少的時候，單次切分太靠運氣。交叉驗證讓每筆資料都有機會被用來驗證，也都有機會被用來訓練，所以得到的分數比較穩定，更適合用來<b>比較不同模型、挑選設定</b>。</p></div>
<div class="walk"><p>訓練資料 1,000 筆，做 5 折：</p><ol>
<li>隨機分成 5 份，每份 200 筆。</li>
<li>第 1 輪：第 1 份當驗證（200 筆），其餘 4 份（800 筆）訓練，得到分數 1。</li>
<li>第 2 輪：第 2 份當驗證，其餘 4 份訓練，得到分數 2。依此類推直到第 5 輪。</li>
<li>共訓練 <b>5 次</b>，把 5 個分數平均，當作這組設定的表現。</li>
<li>真正的<b>測試集</b>在一開始就另外留著，這整個過程完全不碰它。</li></ol></div>
<div class="trap"><p><b>不是訓練 1 次，也不是訓練 1,000 次</b>：k 折就是訓練 k 次。每次是「(k−1)/k 訓練，1/k 驗證」，不是反過來。<br><b>交叉驗證用來比較與選擇模型</b>，不是拿測試集反覆調參數。<br>HW1 也有用到：最後選正式模型是依交叉驗證結果與可解釋性，不是看測試集成績。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>k-fold Cross Validation</td><td>k 折交叉驗證</td><td>輪流用每一折驗證，取平均</td></tr><tr><td>Fold</td><td>折（份）</td><td>切出來的其中一份資料</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>樣本不足時，把用來開發的資料隨機分成 k 份，每次拿 1 份當<b>驗證折</b>、其餘 k−1 份訓練，重複 k 次後平均。測試集另外保留。</p><div data-w="kfold"></div>
<div class="trap">交叉驗證是用來比較與選擇模型，不是拿測試集反覆調參。</div>`},
{id:'3-3',t:'欠擬合與過擬合',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>先認識兩個誤差：<b>E-in</b>（in-sample error，樣本內誤差）是模型在<b>訓練資料</b>上的誤差；<b>E-out</b>（out-of-sample error，樣本外誤差）是模型在<b>沒見過的新資料</b>上的誤差，也就是測試誤差。我們真正在意的是 E-out，不是 E-in。</p>
<p>比喻：<b>過擬合（Over-fitting）</b>就像把歷屆考古題的答案整份背下來，考古題考滿分，但換新題目就不會了。<b>欠擬合（Under-fitting）</b>則是根本沒讀懂，連考古題都寫不好。</p></div>
<div class="need"><p>只看訓練分數會被騙。判斷方法是比較兩個誤差：</p>
<ul><li><b>欠擬合：</b>E-in 高、E-out 也高（而且兩者接近）。模型太簡單。處理：增加模型複雜度、增加有用特徵。</li>
<li><b>過擬合：</b>E-in 很低，E-out 明顯比較高。模型太複雜，把雜訊也背起來。處理：降低複雜度（例如限制決策樹的深度）、正則化、增加資料。</li></ul></div>
<div class="walk"><p>用決策樹的樹深來體會（以下是示意數字，用來說明概念）：</p><table><tr><th>樹的深度</th><th>訓練準確率</th><th>測試準確率</th><th>判斷</th></tr>
<tr><td>很淺</td><td>72%</td><td>71%</td><td>兩者都不高 → 欠擬合</td></tr><tr><td>適中</td><td>80%</td><td>78%</td><td>兩者接近且不錯 → 適中</td></tr><tr><td>不設限</td><td>99.8%</td><td>71%</td><td>差距很大 → 過擬合</td></tr></table>
<p>下方互動小工具可以拖動滑桿，看複雜度變高時 E-in 與 E-out 怎麼變化。</p>
<p><b>為什麼多一點資料能幫助？</b>講義的界限式 Eout ≤ Ein ± O(√(d_VC / N · ln N)) 可以白話讀成：d_VC 代表模型的複雜度，N 是樣本數；<b>複雜度越高、樣本越少，E-in 與 E-out 的落差可能越大</b>。所以增加樣本數 N 能縮小落差。</p></div>
<div class="trap"><p><b>訓練誤差降到 0 仍需檢查驗證誤差</b>，若驗證誤差反而升高，才是過擬合的跡象。<br><b>兩個誤差都高而且接近 ＝ 欠擬合</b>，不是「泛化良好」。<br>非監督式學習沒有標籤，目標不一樣：最小量化誤差、最小距離、最大後驗機率（MAP）、最大概似估計（MLE）。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>E-in / E-out</td><td>樣本內／樣本外誤差</td><td>訓練誤差／測試誤差</td></tr><tr><td>Under-fitting</td><td>欠擬合</td><td>模型太簡單，兩個誤差都高</td></tr><tr><td>Over-fitting</td><td>過擬合</td><td>模型太複雜，只會背訓練資料</td></tr><tr><td>Regularization</td><td>正則化</td><td>用懲罰壓低模型複雜度</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p>監督式學習追求低 <b>E-out</b>（樣本外／測試誤差），不只是低 <b>E-in</b>（樣本內／訓練誤差）。</p>
<p><code>Eout(g) ≤ Ein(g) ± O(√(d_VC / N · ln N))</code><br>d_VC 代表模型複雜度，N 是樣本數：複雜度越高、樣本越少，E-in 與 E-out 的落差可能越大。</p><div data-w="fit"></div>
<table><tr><th></th><th>E-in</th><th>E-out</th><th>處理方向</th></tr><tr><td>欠擬合</td><td>高</td><td>高</td><td>增加複雜度、增加有用特徵</td></tr><tr><td>過擬合</td><td>很低</td><td>明顯較高</td><td>降低複雜度（如限制樹深）、正則化、更多資料</td></tr></table>
<p>非監督式的目標不同：最小量化誤差、最小距離、最大後驗機率（MAP）、最大概似估計（MLE）。</p>`},
{id:'3-4',t:'離群值與影響表現的因素',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p><b>離群值（Outlier）</b>就是跟其他資料差很多的那個值。例如月費欄位大多落在 18 到 120，卻突然出現一筆 99,999。</p>
<p>這筆資料有兩種可能：一是<b>輸入錯誤</b>（多打了位數），二是<b>真實的特殊個案</b>（例如超大企業客戶）。處理方式完全不同，所以<b>第一步是查明原因</b>：錯誤的就修正或剔除；真實的就要判斷要不要保留，不能一律刪掉。</p></div>
<div class="need"><p>離群值會把平均數拉歪、讓模型被少數極端值牽著走。但也可能藏著重要資訊（例如盜刷或設備故障）。先搞清楚「它是什麼」，再決定「怎麼處理」，才不會誤刪有價值的資料，也不會把錯誤資料放進模型。</p></div>
<div class="walk"><p>發現 99,999 之後的處理流程：</p><ol>
<li>回到原始系統查這筆紀錄。</li>
<li>如果是多打位數（應該是 99.99）→ 修正後再使用。</li>
<li>如果是真實的極端客戶 → 評估要不要保留或另外分析，並確認你選的方法受極端值影響多大。</li></ol>
<p>注意：Min-Max 縮放只是把數值壓到 0–1，並不會處理離群值本身，反而可能讓其他資料都擠在很小的範圍。</p></div>
<div class="key"><p>影響學習表現的因素（講義）：<b>訓練類型、初始背景知識、回饋類型、學習演算法</b>。兩個重要面向：<b>建模（Modeling）</b>，也就是選擇用哪種形式的模型；<b>最佳化（Optimization）</b>，也就是怎麼找到最好的參數。</p></div>
<div class="trap"><p>離群值<b>不是一律刪除</b>，也<b>不是一律保留</b>，更不是縮放後就沒有影響。<br>像檔案名稱長度、投影片顏色這類，不屬於講義列出的學習表現因素。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>一句話</th></tr>
<tr><td>Outlier</td><td>離群值</td><td>與其他資料差異極大的值</td></tr><tr><td>Modeling</td><td>建模</td><td>決定模型的形式</td></tr><tr><td>Optimization</td><td>最佳化</td><td>找出最好的參數</td></tr><tr><td>Feedback</td><td>回饋</td><td>學習時得到的指引</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><p><b>離群值（Outlier）</b>：與其他資料差異極大的值。可能是輸入錯誤，也可能是真實的特殊事件，應先查明再決定處理方式。</p>
<p>影響學習表現的因素：<b>訓練類型</b>、<b>初始背景知識</b>、<b>回饋類型</b>、<b>學習演算法</b>。兩個重要面向是<b>建模（Modeling）</b>與<b>最佳化（Optimization）</b>。</p>
<p>學習演算法的任務：控制搜尋以找到並建立知識結構，從訓練例子中萃取有用資訊。</p>`},
{id:'3-5',t:'混淆矩陣與評估指標',h:`<div class="intro"><span class="intro-tag">入門講解</span>
<div class="plain"><p>分類模型對每一筆資料做預測，結果只有四種可能。以「客戶會不會流失」為例，把「流失」當作<b>正類（Positive）</b>：</p>
<table><tr><th>縮寫</th><th>意思</th><th>白話</th></tr>
<tr><td>TP 真陽性</td><td>預測流失，實際也流失</td><td>抓對了</td></tr><tr><td>FN 偽陰性</td><td>預測不流失，實際卻流失</td><td>漏抓（Type II 錯誤）</td></tr>
<tr><td>FP 偽陽性</td><td>預測流失，實際沒流失</td><td>誤報（Type I 錯誤）</td></tr><tr><td>TN 真陰性</td><td>預測不流失，實際也沒流失</td><td>放行對了</td></tr></table>
<p>記法：後面的 P／N 是「模型預測了什麼」，前面的 T／F 是「預測對不對」。</p></div>
<div class="need"><p><b>為什麼不能只看 Accuracy？</b>當類別不平衡時它會騙人。例如 1,000 位客戶只有 50 位會流失，模型一律預測「不流失」，Accuracy 高達 95%，卻<b>一個流失客戶都沒抓到</b>（Recall＝0）。</p>
<p>所以要依「哪種錯誤比較痛」選指標：</p>
<ul><li><b>漏掉（FN）代價高 → 看 Recall：</b>癌症初篩、抓出會流失的客戶。</li>
<li><b>誤報（FP）代價高 → 看 Precision：</b>垃圾信過濾（怕把重要信丟掉）、優惠預算很少、希望優惠都發給真的會走的人。</li></ul></div>
<div class="walk"><p>練習計算：模型標記 200 人為高風險，其中 80 人真的流失；實際流失者共 100 人。</p><ol>
<li>TP＝80（標記且真的流失）。</li>
<li>FP＝200−80＝120（被標記但沒流失）。</li>
<li>FN＝100−80＝20（實際流失但沒被標記）。</li>
<li><b>Precision</b>＝TP／(TP＋FP)＝80／200＝<b>0.40</b>。意思是「我說會流失的人裡，40% 真的流失」。</li>
<li><b>Recall</b>＝TP／(TP＋FN)＝80／100＝<b>0.80</b>。意思是「真的會流失的人裡，我抓到 80%」。</li>
<li><b>F1</b>＝2×P×R／(P＋R)＝2×0.4×0.8／1.2≈<b>0.53</b>。</li></ol>
<p>F1 是調和平均，會被較低的那個拉下來：P＝0.90、R＝0.10 時，F1 只有約 0.18；P＝R＝0.60 時，F1＝0.60，所以後者比較好。下方可以自己改數字試試。</p></div>
<div class="trap"><p><b>Precision 與 Recall 的分母不同：</b>Precision 的分母是「預測為正」的人數；Recall 的分母是「實際為正」的人數。<br><b>F1 是調和平均，不是算術平均</b>，所以兩者相差很大時分數會很低。<br>AI 講義的靶心圖在講量測的「準確（Accuracy）」與「精密（Precision）」，和這裡的分類公式是不同脈絡。每份投影片矩陣的列與欄擺法也可能不同，先看清楚哪一邊是「實際」。</p></div>
<h3>名詞對照</h3><table class="gloss"><tr><th>English</th><th>中文</th><th>公式</th></tr>
<tr><td>Accuracy</td><td>準確率</td><td>(TP+TN)／全部</td></tr><tr><td>Precision</td><td>精確率</td><td>TP／(TP+FP)</td></tr><tr><td>Recall</td><td>召回率</td><td>TP／(TP+FN)</td></tr><tr><td>F1-score</td><td>F1 分數</td><td>2PR／(P+R)</td></tr><tr><td>Confusion Matrix</td><td>混淆矩陣</td><td>TP、FN、FP、TN 的整理表</td></tr></table></div>
<h3 class="recap">重點整理（考前複習用）</h3><table><tr><th></th><th>預測為正</th><th>預測為負</th></tr><tr><th>實際為正</th><td>TP 真陽性</td><td>FN 偽陰性（漏抓，Type II）</td></tr><tr><th>實際為負</th><td>FP 偽陽性（誤報，Type I）</td><td>TN 真陰性</td></tr></table>
<table><tr><th>指標</th><th>公式</th><th>回答的問題</th></tr><tr><td>Accuracy 準確率</td><td>(TP+TN)/全部</td><td>整體猜對多少？</td></tr><tr><td>Precision 精確率</td><td>TP/(TP+FP)</td><td>我說「會」的人裡，多少真的會？</td></tr><tr><td>Recall 召回率</td><td>TP/(TP+FN)</td><td>真的會的人裡，我抓到多少？</td></tr><tr><td>F1-score</td><td>2PR/(P+R)</td><td>P 與 R 的調和平均</td></tr></table><div data-w="cm"></div>
<p>其他評估量：平方誤差、概似、後驗機率、成本／效用、Margin、熵（Entropy）、K-L 散度。</p>
<div class="trap">AI 講義的靶心圖說明量測上的準確（Accuracy，靠近靶心）與精密（Precision，彼此集中），和上面分類指標的公式是不同脈絡。矩陣的列與欄擺法各投影片也不同，先看清楚哪邊是「實際」。</div>
<h3>F1-score 多少算好？有沒有標準？</h3>
<p><b>F1 的數值範圍是 0～1，越高代表 Precision（精確率）與 Recall（召回率）的整體表現越好。</b> 當兩者皆為 1 時 F1＝1。如果沒有抓到任何正類，且確實有正類或誤報需要衡量，F1＝0。</p>
<p><b>沒有適用所有分類任務的固定及格線。</b> 題目難度、正類比例、錯誤代價、資料品質，以及 F1 的平均方式都會影響判讀。若課程、競賽或企業事先訂有門檻，則以該任務的要求為準。</p>
<table><tr><th>F1 分數示例</th><th>直覺上的判讀（僅供參考）</th></tr><tr><td>0.90～1.00</td><td>整體表現很高，仍應查各類表現及資料品質。</td></tr><tr><td>0.80～0.89</td><td>通常可視為較強的表現，需與同一任務的基準比較。</td></tr><tr><td>0.60～0.79</td><td>有一定辨識能力；在困難或不平衡的任務可能具有實際價值。</td></tr><tr><td>低於 0.60</td><td>有改善空間，仍需看是否超過基準以及能否達成任務目標。</td></tr></table>
<p>實際評估時，依下列方式判斷 F1 是否夠好：</p>
<ol><li><b>與基準模型比較（Baseline）：</b>在同一份測試集、相同正類定義與平均方式下，比較簡單模型、既有模型及新模型的 F1。</li><li><b>一起看 Precision 與 Recall：</b>例如 P＝1.00、R＝0.67 時，F1 約為 0.80，但仍有約 33% 的實際正類未被找到。</li><li><b>考慮錯誤代價與決策門檻：</b>漏掉流失客戶的成本高時，即使模型 F1 較高，也要確認 Recall 能否滿足挽留需求，並衡量誤報所需的預算。</li><li><b>確認評估方式：</b>多類別問題的 Macro-F1 為各類 F1 的等權平均，還應查看個別類別的分數。模型與門檻用訓練、驗證資料選擇，最後用獨立測試集評估。</li></ol>
<div class="ex"><p><b>用 HW1 正式流失預測模型判斷：</b>TP＝293、FP＝277、FN＝81，因此 F1＝2TP／(2TP＋FP＋FN)＝586／944≈<b>0.621</b>，Precision≈0.514、Recall≈0.783。</p><p>同一份 1,409 人測試集有 374 人流失。若一律預測流失，Recall＝1，但 Precision 僅 374／1,409≈0.265，F1≈0.420；若一律預測不流失，正類 F1＝0。正式模型的 F1 高於這兩個簡易基準，並抓到約 78% 的流失者，但是否足以支援挽留策略，還要考慮其他候選模型、優惠預算和漏判代價。</p></div>
<div class="key"><b>考試記法：</b>F1 越接近 1，Precision 與 Recall 的整體表現越好；F1 沒有統一的「0.8 及格」標準，應依同一任務的基準、評估方式及錯誤成本判斷。</div>`}],
quiz:[
["3-1","A team tried 30 model configurations, checked the test-set score each time, and reported the highest test score. What is the main problem?","The test set took part in model selection, so the reported generalization performance is likely overly optimistic","選模型應使用驗證集，測試集只做最終評估。","No problem; the more configurations compared, the more objective and reliable the result","試越多越容易挑到剛好適合測試集的設定。","It should report training scores instead, since there is more training data","訓練分數更樂觀。","It should merge the test set into the training set first and then score again","那就沒有獨立評估資料了。"],
["3-1","\"Deciding how many layers a neural network has\" and \"learning the weight of each connection\" mainly rely on, respectively:","The validation set; the training set","結構屬模型選擇，權重屬參數訓練。","The training set; the test set","權重不能用測試集學。","The test set; the validation set","測試集不參與選擇。","Both use the test set","會造成洩漏。"],
["3-1","A model performed very well on last year's data, but after the company switched to enterprise customers its predictions became far off. Which concept explains this best?","The distribution of the new data is inconsistent with the training data","No Free Lunch 段落強調分佈一致性。","As long as an algorithm is new enough, this never happens","沒有演算法能保證跨任何分佈。","This must be caused by under-fitting","原本表現佳，問題在情境改變。","The test set proportion was too high","比例無法解釋上線後的客群改變。"],
["3-2","With 1,000 training records and 5-fold cross-validation, which statement is correct?","Train 5 times, each time with 800 records for training and 200 for validation","每折 200 筆。","Train once, with 800 records for training and 200 for validation","那是單次切分。","Train 5 times, each time with 200 records for training and 800 for validation","比例顛倒。","Train 1,000 times","那是 k 等於樣本數的情況。"],
["3-2","There are only 150 records, and the validation score from a single split swings up and down with the random seed. What is the most appropriate approach?","Use k-fold cross-validation and average the results","讓每筆資料都輪流當驗證，估計較穩定。","Pick the seed that gives the highest score","這是挑選偶然結果。","Train together with the test set to add more samples","破壞獨立評估。","Just look at the training score","無法反映泛化能力。"],
["3-3","A decision tree has 99.8% training accuracy and 71% test accuracy. What is the most likely situation and a sensible remedy?","Over-fitting; limit the tree depth or raise the minimum number of samples per leaf","E-in 很低、E-out 高。","Under-fitting; let the tree grow deeper to learn more detail","欠擬合時訓練分數也會差。","Over-fitting; merge the test data into the training data so the model has seen it","移除測試集只是看不到問題。","Normal; training scores are supposed to be far higher than test scores","落差太大。"],
["3-3","A model has high training error and high test error, and the two are close to each other. What is the most reasonable judgment?","Under-fitting; consider raising model complexity or adding useful features","兩邊都差代表沒學到規律。","Over-fitting; sharply reduce features and limit model complexity","過擬合的特徵是落差大。","Good generalization; the two being close means the model can go live directly","誤差高並不理想。","Not enough evaluation runs; running the test a few more times will lower the error","重複測試不改變模型。"],
["3-3","According to the bound relating E-out to E-in, with other conditions equal, which action most helps shrink the possible gap between them?","Increase the number of training samples N","N 越大，根號項越小。","Raise d_VC","複雜度越高，落差上限越大。","Reduce the training data","落差會變大。","Drive the training error down to zero","不保證 E-out 低。"],
["3-4","The monthly-charge column has one value of 99,999 while all the others range from 18 to 120. What is the best first step?","Find out whether it is an entry error or a real special case, then decide how to handle it","離群值要先理解成因。","Always delete outliers so that no extreme number disturbs the model","可能刪掉重要的真實事件。","Keep it as is, because real data naturally contain extreme values","錯誤值會嚴重影響模型。","Keep it after Min-Max scaling; once the scale is consistent it has no effect","扭曲原資料。"],
["3-5","Among 1,000 customers, 50 will churn. A model always predicts \"no churn.\" Which statement is correct?","Accuracy 95%, Recall 0%","猜對 950 位，但一個流失者都沒抓到。","Accuracy 95%, Recall 95%","Recall 只看實際流失者。","Accuracy 0%, Recall 0%","不流失的都猜對了。","Accuracy 50%, Recall 50%","與資料比例不符。"],
["3-5","A model flags 200 people as high risk, of whom 80 really churn; 100 customers actually churn in total. What are Precision and Recall?","0.40 and 0.80","80/200 與 80/100。","0.80 and 0.40","分母用反。","0.40 and 0.40","Recall 的分母是實際流失 100。","0.80 and 0.80","Precision 分母是預測為正 200。"],
["3-5","In initial cancer screening, missing a patient is far worse than ordering one extra re-test. Which metric should be prioritized?","Recall","降低 FN。","Precision","著重減少 FP。","Accuracy","類別不平衡時會誤導。","The number of TN","與抓出患者無直接關係。"],
["3-5","A retention offer costs a lot per person and the budget is small, so the company wants \"the offers to go mostly to people who really will leave.\" What should it look at first?","Precision","預測為流失者中真正流失的比例。","Recall","提高 Recall 常會放寬名單。","Accuracy","無法反映名單品質。","Training set size","不是評估指標。"],
["3-5","Two models: A has P = 0.90 and R = 0.10; B has P = 0.60 and R = 0.60. Which is better by F1?","B; its F1 is 0.60 and A's is about 0.18","調和平均懲罰極端失衡。","A, because its arithmetic mean is closer to 1","F1 不是算術平均，且甲平均僅 0.50。","They are equally good","F1 明顯不同。","A, because the highest Precision means the highest F1","F1 同時看兩者。"],
["3-4","Which of the following is a factor listed in the lecture that affects the performance of a learning system?","The type of feedback provided","與訓練類型、背景知識、演算法並列。","The color of the slides","無關。","An engineer's years of experience always determine accuracy","講義未列。","The length of the file name","無關。"]
]});
