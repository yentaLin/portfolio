---
title: Power-Aware Scheduling
description: 即時系統中動態切換功耗與靜態漏電功耗的排程方法筆記，涵蓋電壓頻率調整、RHS、ES-RHS 與 ES-RMS。
date: 2026-10-20
updated: 2026-10-20
tags: [Real-Time Systems, Scheduling, Power Management, Embedded Systems]
category: Course Notes
draft: false
featured: false
cover: /images/Power_Aware_sch.png
lang: zh-TW
translation: power_aware_scheduling_en
primary: false
---

## TL;DR
現代系統當中越來越強調能耗問題，其中又可將 Power Consumption 分為 Dynamic Switching Power 與 Static Leakage Power，前者主要是透過調整電壓與頻率來降低功耗，後者則是透過調整 CPU 的狀態（Active、Idle、Sleep）來降低功耗。
- Dynamic Switching power 的解決方式可分為Fixed-Priority Scheduling (DM) 與 Dynamic-Priority Scheduling (EDF)
    - Fixed-Priority Scheduling
        - Sysclock: 給予所有的task一個統一個頻率
        - PMclock: 給予每個task不同的頻率，Priority越高則frequency越高（或相同）
        - Dynamic PMclock: 若是execution time小於WCET的狀況
    - Dynamic-Priority Scheduling
        - Static Voltage Scaling: 
        - Cycle Conserving EDF:若是execution time小於WCET的狀況，將產生的slack分配給remaining tasks，降低frequency
        - Look Ahead EDF:查看未來的workload與deadline，盡可能延後task的執行，只執行目前必要的workload
- Static Leakage Power 的解決方式是透過調整 task 的執行時間，讓 CPU 能夠有更長的連續 Sleep time
    - Rate Harmonized Scheduling(RHS): 將分散的idle time集中，讓CPU有機會進入Sleep
    - Energy Saved Rate Harmonized Scheduling(ES-RHS): 在RHS的基礎上增加Energy Saver task，強制CPU進入Sleep
    - Energy Saved Rate Monotonic Scheduling(ES-RMS): - 在RMS的基礎上增加Energy Saver task，強制CPU進入Sleep，不需要等待Harmonizing Period

## Motivation
隨著科技的進步，行動裝置對於能源的需求越來越高，但是相對的電池能量密度的成長卻趕不上需求的成長，在能源消耗的方面又可以分為兩個部分
- Dynamic Switching Power:
    CMOS的Dynamic Switching Power與電源供應電壓的平方及CPU頻率成正比，頻率越高，需要的功耗越高
    $$P \propto V^2*f$$
    我們可以透過調整頻率並確保所有的任務都能夠在deadline前完成來降低整體功耗，其中我們對於 Early Deadline First & Deadline Montonic Scheduling 分別衍生出相對應的方法
- Static Leakage Power:
    電晶體當中都存在著一定的漏電流，即使transistor處於關閉的狀態仍然會產生漏電流，因此產生相對應的功耗，並且隨著製程尺寸的縮小，漏電流產生的功耗在總功耗當中的比例也可能隨之成長
    $$P_{static}=V_{dd} * I_{leakage}$$
    在現代的嵌入式系統當中提供了幾總狀態來調整晶片的功耗: Active, Idle, Sleep，我們可以透過調整task的執行時間，讓CPU有更長的連續Sleep Time，藉此降低漏電流產生的功耗

### Fixed-Priority Scheduling
#### Sysclock

Sysclock的概念是給予所有task一個統一的frequency，並且找到可以讓整個taskset都Schedulable的最低頻率。

**計算方式：**
1. 對於每個task，先找出他的Preemption Points（Higher Priority Tasks的release time）以及自己的Deadline。
2. 在每個時間點$t$，計算task能夠在這個時間前完成所需要的frequency。
3. 對於每個task，選出最低的frequency；最後再從所有task當中選出最高的frequency，作為整個系統的Sysclock。

假設$C_i$代表task在$f_{max}=1$時需要的CPU cycles：

$$
\Omega_i(t)=\frac{C_i+\sum_{j=1}^{i-1}\left\lceil\frac{t}{T_j}\right\rceil C_j}{t}
$$

$$
\nu_i=\min_{t\in\{\text{Preemption Points},\,D_i\}}\Omega_i(t)
$$

$$
f_{Sysclock}=\max_i(\nu_i)
$$

- **取Min**：找出每個task在Deadline前完成所需要的最低frequency。
- **取Max**：確保所有task都能夠在Deadline前完成。
- 若所需frequency大於$f_{max}$，代表在這個系統模型下無法Schedulable。

#### PM clock

PMclock給予每個task不同的frequency，Priority越高的task，其frequency會大於等於Lower Priority Task。


**計算方式：**
1. 先使用Sysclock找出目前尚未分配frequency的tasks所需要的最低共同frequency，並分配給其中Highest Priority Task。
2. 固定已分配task的frequency，重新計算剩下tasks的frequency。
3. 重複上述步驟，直到每個task都有自己的frequency。

**Example（Lecture 10）：**

$$
\tau_1=\{2,5,4\},\qquad \tau_2=\{1,20,20\}
$$

- Sysclock：$f=0.5$，所有task使用相同frequency。
- PMclock：$\tau_1$使用$f_1=0.5$，因此每個instance需要$2/0.5=4$個time units。
- $\tau_2$在$t=20$前扣掉四次$\tau_1$的執行時間後，還剩下$20-4(4)=4$個time units。

$$
f_2=\frac{C_2}{20-4(C_1/f_1)}
=\frac{1}{20-4(2/0.5)}
=0.25
$$

因此PMclock可以讓$\tau_2$使用更低的frequency。（完整計算仍需要檢查所有Preemption Points。）

#### Conclusion

- **Sysclock**：給予所有task統一的frequency，是Single-Clock-Frequency方式當中的Optimal Solution。
- **PMclock**：給予不同task不同的frequency，讓Lower Priority Task可以使用更低的frequency，進一步降低Energy Consumption；但不保證是所有Per-Task Frequency Assignments當中的Optimal Solution。
- **Dynamic PMclock**：若是Actual Execution Time小於WCET，將產生的slack給予下一個符合Priority條件的task，並且在Runtime降低frequency。

---

### Dynamic-Priority Scheduling

#### Static Voltage Scaling

當CPU使用$f_{max}$執行task時，如果Utilization小於1，Schedule當中會存在一些Idle Time（Holes）。

因此我們可以降低所有task的frequency，讓Execution Time增加，利用原本的Idle Time來降低Energy Consumption。

對於Lecture中的Periodic Tasks（$D_i=T_i$），在$f_{max}$下：

$$
U=\sum_{i=1}^{n}\frac{C_i}{T_i}
$$

令$K$為Execution Time增加的比例：

$$
K\cdot U=1
$$

$$
K=\frac{1}{U},\qquad f=\frac{f_{max}}{K}=U\cdot f_{max}
$$

**Example（Lecture 11）：**

$$
\tau_1=(1,4),\qquad\tau_2=(2,8)
$$

$$
U=\frac14+\frac28=0.5
$$

$$
K=2,\qquad f=\frac{f_{max}}{2}
$$

因此我們可以將CPU Frequency降低為原本的一半，仍然讓所有task在Deadline前完成。

**限制**：Static Voltage Scaling是根據WCET事先決定frequency，若是Actual Execution Time小於WCET，產生的slack不會被進一步利用。

#### Cycle-Conserving EDF

由於Static Voltage Scaling使用WCET來決定frequency，當Actual Execution Time小於WCET時，會有額外的slack產生。

因此Cycle-Conserving EDF會在Runtime利用這些slack，重新調整remaining tasks的frequency。

**Example（Lecture 11）：**

$$
\tau_1=(3,6),\qquad\tau_2=(6,12)
$$

原本：

$$
U=\frac36+\frac6{12}=1
$$

因此需要使用$f_{max}$才能確保所有task都能夠在Deadline前完成。

但若是$\tau_1$的Actual Execution Time只有1，而不是WCET的3，就會產生額外的slack。Cycle-Conserving EDF可以將這些slack用來降低後續remaining tasks的frequency。

#### Conclusion

- **Static Voltage Scaling**：根據WCET與Utilization，事先給予所有task一個固定的frequency。
- **Cycle-Conserving EDF**：若是Actual Execution Time小於WCET，在Runtime利用產生的slack，降低remaining tasks的frequency。
- **Look-Ahead EDF**：進一步查看未來的workload與deadline，盡可能延後工作，只執行目前必要的workload。

**Trade-off**：利用越多Runtime Information，通常能夠節省更多Energy，但Scheduling的Runtime Complexity也會增加。


## Static Leakage Power Solution
現代的 MCU 支援多種不同的 sleep states，包含 Active、Idle、Sleep，它們相對應所需要的功耗也差很多，但是 Sleep 到 Active 所需的時間也比 Idle 到 Active 所需的時間多很多，所以這個小節主要是要探討要怎麼去分配 sleep 的時間來降低我們所需要的功耗。
### Rate-Harmonized Scheduling(RHS)
#### Motivation:
將 Tasks 的執行時間集中，避免 CPU 頻繁地在 Active 與 Idle 之間切換，創造較長且連續的 Idle Interval，增加進入 Deep Sleep 的機會。
#### Principle: Task要被執行的前提需要為
1. CPU 正在執行其他 Task，此時新 Task 可以直接加入排程。
2. 如果 CPU 是 Idle，就需要等到下一個 Harmonizing Period Boundary 才能開始參與排程。

Note: **Harmonizing Period**

- Period 必須 ≤ 所有 Tasks 當中最短的 Period。
- Phase 必須與 Highest-Priority Task 對齊。

**優點**：我們能夠讓 Tasks 盡量接續在彼此後面執行，把原本分散的 Idle Time 集中起來，因此 CPU 有機會進入一段比較長的 Sleep。

**缺點**: 雖然 RHS 能夠集中 Idle Time，但我們無法確定這段時間是否足夠讓 CPU 進入 Sleep，若 Sleep/Wakeup 的 Transition Overhead 太高，可能無法有效節省能源。

![RHS 排程示意圖](/images/RHS.png)

### Energy Saved Rate Harmonized Scheduling(ES-RHS)
#### Motivation:
有鑑於上述的問題，我們將Deep Sleep打包成一個task並且給予他最高的priority，並且他的execution time需要大於他從Active到Sleep之間的轉換，同時我們也需要兼顧RHS的規則
- $T_{sleep} \leq T_{harmonizing}$：Energy Saver Task的period需要小於等於Harmonizing Period
- $C_{sleep} \geq C_{SleepMin}$：確保每次forced sleep都有足夠的時間進入Deep Sleep（包含必要的transition overhead）
- Energy Saver Task具有Highest Priority

#### Real Time Analysis
因此我們可以透過Response Time Analysis來分析系統是否Schedulable。

**1. Highest Priority Normal Task ($\tau_1$)**

當 $U_1+U_{sleep}\leq1$ 時：

$$
R_1=C_1+C_{sleep}
$$

其中：

$$
U_{sleep}=\frac{C_{sleep}}{T_{sleep}}
$$

**2. Other Normal Tasks ($\tau_i$, $i>1$)**

首先計算Initial Value：

$$
W_0=C_i+T_{sleep}-C_{sleep}
$$

接著透過Iteration計算Response Time：

$$
W_{k+1}=C_i+T_{sleep}-C_{sleep}+\left\lceil\frac{W_k}{T_{sleep}}\right\rceil C_{sleep}+\sum_{j=1}^{i-1}\left\lceil\frac{W_k}{T_j}\right\rceil C_j
$$

其中：
- $T_{sleep}-C_{sleep}$：RHS規則可能造成的額外等待時間
- $\left\lceil\frac{W_k}{T_{sleep}}\right\rceil C_{sleep}$：Energy Saver Task造成的interference
- $\sum_{j=1}^{i-1}\left\lceil\frac{W_k}{T_j}\right\rceil C_j$：Higher Priority Normal Tasks造成的interference

當Iteration收斂後，檢查 $R_i\leq D_i$，確認Task是否Schedulable。



**優點**： 確保每次安排的sleep time都足夠進入deep sleep，並且將分散的idle time集中
**缺點**: 因為forced sleep task與RHS造成的額外等待時間，可能使得task的Response Time增加，降低Schedulability

![ES-RHS 排程示意圖](/images/ESRHS.png)

### Energy-Saving Rate-Monotonic Scheduling (ES-RMS)

#### Motivation
由於RHS的規則會讓task產生額外的waiting time，造成Worst-Case Blocking，進而降低Schedulability，因此我們將RHS改回RMS，但仍然保留Energy Saver Task來確保CPU能夠進入Deep Sleep。

- **Deep Sleep Task**：具有Highest Priority
- $T_{sleep} \leq T_1$：Sleep Period需要小於等於Shortest Task Period
- $C_{sleep} \geq C_{SleepMin}$：確保每次forced sleep都有足夠的時間進入Deep Sleep
- 不再需要等待Harmonizing Period Boundary

#### Real Time Analysis

由於我們移除了RHS的限制，因此不再需要考慮額外的Worst-Case Blocking：

$$
W_0=C_i
$$

接著透過Iteration計算Response Time：

$$
W_{k+1}=C_i+\left\lceil\frac{W_k}{T_{sleep}}\right\rceil C_{sleep}+\sum_{j=1}^{i-1}\left\lceil\frac{W_k}{T_j}\right\rceil C_j
$$

其中：
- $C_i$：Task本身的Execution Time
- $\left\lceil\frac{W_k}{T_{sleep}}\right\rceil C_{sleep}$：Energy Saver Task造成的Interference
- $\sum_{j=1}^{i-1}\left\lceil\frac{W_k}{T_j}\right\rceil C_j$：Higher Priority Normal Tasks造成的Interference

當Iteration收斂後，檢查 $R_i\leq D_i$，確認Task是否Schedulable。

**與ES-RHS的差異**：不再需要計算 $T_{sleep}-C_{sleep}$ 所造成的額外Blocking Time，因此ES-RMS有更好的Schedulability。

### Conclusion

- **RHS**：將分散的Idle Time集中，讓CPU有機會進入Deep Sleep
- **ES-RHS**：在RHS的基礎上加入Energy Saver Task，確保CPU能夠進入Deep Sleep，但因為RHS造成額外的Blocking Time，降低Schedulability
- **ES-RMS**：移除RHS造成的Worst-Case Blocking，改善Schedulability，但Total Deep Sleep Time可能比ES-RHS少

**Trade-off:**
- ES-RHS：較好的Total Deep Sleep Time
- ES-RMS：較好的Schedulability，並且可能有更高的Forced Sleep Utilization


