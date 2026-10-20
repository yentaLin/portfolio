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

## Dynamic Switching power Solution
### Deadline Monotonic Scheduling
#### Sysclock
#### PM clock
#### Conclusion
### Early Deadline First Scheduling
#### Static Voltage Scaling: 
#### Cycle Conserving EDF:
#### Conclusion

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

### Energy Saved Rate Monotonic Scheduling(ES-RMS)
#### Motivation
由於 RHS 會降低 Schedulability，我們將 RHS 改回 RMS。

#### Real Time Analysis

### Conclusion
