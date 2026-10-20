---
title: Power-Aware Scheduling
description: Notes on scheduling techniques for dynamic switching power and static leakage power in real-time systems, including voltage and frequency scaling, RHS, ES-RHS, and ES-RMS.
date: 2026-10-20
updated: 2026-10-20
tags: [Real-Time Systems, Scheduling, Power Management, Embedded Systems]
category: Course Notes
draft: false
featured: false
cover: /images/Power_Aware_sch.png
lang: en
translation: power_aware_scheduling
---

## TL;DR

Modern systems place increasing emphasis on energy consumption. Power consumption can be divided into Dynamic Switching Power and Static Leakage Power. The former is mainly reduced by adjusting voltage and frequency, while the latter is reduced by changing the CPU state (Active, Idle, or Sleep).

- Solutions for Dynamic Switching Power can be divided into Fixed-Priority Scheduling (DM) and Dynamic-Priority Scheduling (EDF).
  - Fixed-Priority Scheduling
    - Sysclock: Assign the same frequency to all tasks.
    - PMclock: Assign a different frequency to each task. A task with higher priority receives a higher (or equal) frequency.
    - Dynamic PMclock: Used when execution time is shorter than the WCET.
  - Dynamic-Priority Scheduling
    - Static Voltage Scaling
    - Cycle-Conserving EDF: When execution time is shorter than the WCET, distribute the resulting slack to the remaining tasks and reduce their frequency.
    - Look-Ahead EDF: Examine future workloads and deadlines, delay task execution as much as possible, and execute only the workload currently required.
- The solution for Static Leakage Power is to adjust task execution times so that the CPU can have longer continuous Sleep time.
  - Rate-Harmonized Scheduling (RHS): Consolidate scattered idle time so the CPU has an opportunity to enter Sleep.
  - Energy-Saved Rate-Harmonized Scheduling (ES-RHS): Add an Energy Saver task on top of RHS to force the CPU to enter Sleep.
  - Energy-Saved Rate-Monotonic Scheduling (ES-RMS): Add an Energy Saver task on top of RMS to force the CPU to enter Sleep without waiting for a Harmonizing Period.

## Motivation

As technology advances, mobile devices require more energy, but improvements in battery energy density cannot keep up with the growth in demand. Energy consumption can be divided into two parts:

- Dynamic Switching Power:
  CMOS Dynamic Switching Power is proportional to the square of the supply voltage and to the CPU frequency. A higher frequency requires more power.

  $$P \propto V^2*f$$

  We can reduce overall power consumption by adjusting the frequency while ensuring that every task completes before its deadline. Corresponding methods are derived for Earliest Deadline First and Deadline Monotonic Scheduling.

- Static Leakage Power:
  Transistors have a certain amount of leakage current. Even when a transistor is off, leakage current still exists and causes corresponding power consumption. As process dimensions shrink, leakage power may also account for a growing proportion of total power consumption.

  $$P_{static}=V_{dd} * I_{leakage}$$

  Modern embedded systems provide several states for adjusting chip power consumption: Active, Idle, and Sleep. We can adjust task execution times to give the CPU longer continuous Sleep Time, thereby reducing the power consumption caused by leakage current.

## Dynamic Switching Power Solution

### Deadline Monotonic Scheduling

#### Sysclock

#### PM clock

#### Conclusion

### Earliest Deadline First Scheduling

#### Static Voltage Scaling

#### Cycle-Conserving EDF

#### Conclusion

## Static Leakage Power Solution

Modern MCUs support several sleep states, including Active, Idle, and Sleep. Their corresponding power requirements vary significantly. However, the transition from Sleep to Active also takes much longer than the transition from Idle to Active. This section therefore examines how to allocate sleep time to reduce the required power consumption.

### Rate-Harmonized Scheduling (RHS)

#### Motivation

Concentrate task execution times to prevent the CPU from frequently switching between Active and Idle. This creates longer, continuous Idle Intervals and increases the opportunity to enter Deep Sleep.

#### Principle

A task can execute only when:

1. The CPU is executing another task, in which case the new task can directly join the schedule.
2. If the CPU is Idle, the task must wait until the next Harmonizing Period Boundary before joining the schedule.

Note: **Harmonizing Period**

- The Period must be less than or equal to the shortest Period among all Tasks.
- The Phase must be aligned with the Highest-Priority Task.

**Advantage:** Tasks can execute consecutively as much as possible, consolidating previously scattered Idle Time so the CPU has an opportunity to enter a longer Sleep period.

**Disadvantage:** Although RHS can consolidate Idle Time, we cannot be certain that the resulting interval is long enough for the CPU to enter Sleep. If the Sleep/Wakeup Transition Overhead is too high, energy may not be saved effectively.

![RHS scheduling example](/images/RHS.png)

### Energy-Saved Rate-Harmonized Scheduling (ES-RHS)

#### Motivation

To address the problem above, we package Deep Sleep as a task and assign it the highest priority. Its execution time must be greater than the transition time from Active to Sleep, while the RHS rules must also be satisfied.

- $T_{sleep} \leq T_{harmonizing}$: The period of the Energy Saver Task must be less than or equal to the Harmonizing Period.
- $C_{sleep} \geq C_{SleepMin}$: Ensure that each forced sleep is long enough to enter Deep Sleep, including the required transition overhead.
- The Energy Saver Task has the Highest Priority.

#### Real-Time Analysis

We can therefore use Response Time Analysis to determine whether the system is Schedulable.

**1. Highest-Priority Normal Task ($\tau_1$)**

When $U_1+U_{sleep}\leq1$:

$$
R_1=C_1+C_{sleep}
$$

where:

$$
U_{sleep}=\frac{C_{sleep}}{T_{sleep}}
$$

**2. Other Normal Tasks ($\tau_i$, $i>1$)**

First calculate the Initial Value:

$$
W_0=C_i+T_{sleep}-C_{sleep}
$$

Then calculate the Response Time through Iteration:

$$
W_{k+1}=C_i+T_{sleep}-C_{sleep}+\left\lceil\frac{W_k}{T_{sleep}}\right\rceil C_{sleep}+\sum_{j=1}^{i-1}\left\lceil\frac{W_k}{T_j}\right\rceil C_j
$$

where:

- $T_{sleep}-C_{sleep}$: The additional waiting time that may be caused by the RHS rules.
- $\left\lceil\frac{W_k}{T_{sleep}}\right\rceil C_{sleep}$: Interference caused by the Energy Saver Task.
- $\sum_{j=1}^{i-1}\left\lceil\frac{W_k}{T_j}\right\rceil C_j$: Interference caused by Higher-Priority Normal Tasks.

After the Iteration converges, check whether $R_i\leq D_i$ to confirm whether the Task is Schedulable.

**Advantage:** Ensure that every scheduled sleep period is long enough to enter Deep Sleep, while consolidating scattered Idle Time.

**Disadvantage:** The forced Sleep Task and the additional waiting time caused by RHS may increase Task Response Time and reduce Schedulability.

![ES-RHS scheduling example](/images/ESRHS.png)

### Energy-Saved Rate-Monotonic Scheduling (ES-RMS)

#### Motivation

Because RHS reduces Schedulability, we change RHS back to RMS.

#### Real-Time Analysis

### Conclusion
