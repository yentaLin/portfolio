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
primary: true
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

### Fixed-Priority Scheduling

#### Sysclock

The idea behind Sysclock is to assign the same frequency to all tasks and find the lowest frequency at which the entire task set remains schedulable.

**Calculation:**

1. For each task, first identify its Preemption Points (the release times of Higher-Priority Tasks) and its own Deadline.
2. At each time point $t$, calculate the frequency required for the task to complete by that time.
3. For each task, select the lowest frequency. Then select the highest frequency among all tasks as the Sysclock for the entire system.

Assume that $C_i$ represents the CPU cycles required by a task when $f_{max}=1$:

$$
\Omega_i(t)=\frac{C_i+\sum_{j=1}^{i-1}\left\lceil\frac{t}{T_j}\right\rceil C_j}{t}
$$

$$
\nu_i=\min_{t\in\{\text{Preemption Points},\,D_i\}}\Omega_i(t)
$$

$$
f_{Sysclock}=\max_i(\nu_i)
$$

- **Take the Min:** Find the lowest frequency required for each task to complete before its Deadline.
- **Take the Max:** Ensure that all tasks can complete before their Deadlines.
- If the required frequency is greater than $f_{max}$, the task set is not schedulable under this system model.

#### PM clock

PMclock assigns a different frequency to each task. A Higher-Priority Task has a frequency greater than or equal to that of a Lower-Priority Task.

**Calculation:**

1. First use Sysclock to find the lowest common frequency required by the tasks that have not yet been assigned a frequency, and assign it to the Highest-Priority Task among them.
2. Fix the frequencies of the tasks that have already been assigned, then recalculate the frequencies for the remaining tasks.
3. Repeat these steps until every task has its own frequency.

**Example (Lecture 10):**

$$
\tau_1=\{2,5,4\},\qquad \tau_2=\{1,20,20\}
$$

- Sysclock: $f=0.5$, with all tasks using the same frequency.
- PMclock: $\tau_1$ uses $f_1=0.5$, so each instance requires $2/0.5=4$ time units.
- After subtracting the execution time of four instances of $\tau_1$ before $t=20$, $\tau_2$ has $20-4(4)=4$ time units remaining.

$$
f_2=\frac{C_2}{20-4(C_1/f_1)}
=\frac{1}{20-4(2/0.5)}
=0.25
$$

Therefore, PMclock allows $\tau_2$ to use a lower frequency. (The complete calculation still needs to check all Preemption Points.)

#### Conclusion

- **Sysclock:** Assigns the same frequency to all tasks and is the Optimal Solution among Single-Clock-Frequency approaches.
- **PMclock:** Assigns different frequencies to different tasks, allowing Lower-Priority Tasks to use lower frequencies and further reduce Energy Consumption. However, it is not guaranteed to be the Optimal Solution among all Per-Task Frequency Assignments.
- **Dynamic PMclock:** When the Actual Execution Time is shorter than the WCET, the resulting slack is given to the next task that satisfies the Priority condition, allowing its frequency to be reduced at Runtime.

---

### Dynamic-Priority Scheduling

#### Static Voltage Scaling

When the CPU executes tasks at $f_{max}$, Idle Time (Holes) exists in the Schedule if Utilization is less than 1.

We can therefore reduce the frequency of all tasks, increasing their Execution Time and using the original Idle Time to reduce Energy Consumption.

For the Periodic Tasks in the lecture ($D_i=T_i$), at $f_{max}$:

$$
U=\sum_{i=1}^{n}\frac{C_i}{T_i}
$$

Let $K$ be the factor by which Execution Time increases:

$$
K\cdot U=1
$$

$$
K=\frac{1}{U},\qquad f=\frac{f_{max}}{K}=U\cdot f_{max}
$$

**Example (Lecture 11):**

$$
\tau_1=(1,4),\qquad\tau_2=(2,8)
$$

$$
U=\frac14+\frac28=0.5
$$

$$
K=2,\qquad f=\frac{f_{max}}{2}
$$

Therefore, we can reduce the CPU Frequency to half of its original value while still allowing every task to complete before its Deadline.

**Limitation:** Static Voltage Scaling determines the frequency in advance based on the WCET. If the Actual Execution Time is shorter than the WCET, the resulting slack is not used further.

#### Cycle-Conserving EDF

Because Static Voltage Scaling uses the WCET to determine the frequency, additional slack is produced when the Actual Execution Time is shorter than the WCET.

Cycle-Conserving EDF therefore uses this slack at Runtime to readjust the frequency of the remaining tasks.

**Example (Lecture 11):**

$$
\tau_1=(3,6),\qquad\tau_2=(6,12)
$$

Originally:

$$
U=\frac36+\frac6{12}=1
$$

Therefore, $f_{max}$ is required to ensure that every task can complete before its Deadline.

However, if the Actual Execution Time of $\tau_1$ is only 1 instead of its WCET of 3, additional slack is produced. Cycle-Conserving EDF can use this slack to reduce the frequency of the subsequent remaining tasks.

#### Conclusion

- **Static Voltage Scaling:** Assigns one fixed frequency to all tasks in advance based on the WCET and Utilization.
- **Cycle-Conserving EDF:** When the Actual Execution Time is shorter than the WCET, it uses the resulting slack at Runtime to reduce the frequency of the remaining tasks.
- **Look-Ahead EDF:** Further examines future workloads and deadlines, postponing work as much as possible and executing only the workload currently required.

**Trade-off:** Using more Runtime Information generally saves more Energy, but also increases the Runtime Complexity of Scheduling.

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

### Energy-Saving Rate-Monotonic Scheduling (ES-RMS)

#### Motivation

Because the RHS rules introduce additional waiting time for tasks, they cause Worst-Case Blocking and reduce Schedulability. We therefore change RHS back to RMS while retaining the Energy Saver Task to ensure that the CPU can enter Deep Sleep.

- **Deep Sleep Task:** Has the Highest Priority.
- $T_{sleep} \leq T_1$: The Sleep Period must be less than or equal to the Shortest Task Period.
- $C_{sleep} \geq C_{SleepMin}$: Ensure that each forced sleep is long enough to enter Deep Sleep.
- There is no longer a need to wait for a Harmonizing Period Boundary.

#### Real-Time Analysis

Because the RHS restriction has been removed, the additional Worst-Case Blocking no longer needs to be considered:

$$
W_0=C_i
$$

Then calculate the Response Time through Iteration:

$$
W_{k+1}=C_i+\left\lceil\frac{W_k}{T_{sleep}}\right\rceil C_{sleep}+\sum_{j=1}^{i-1}\left\lceil\frac{W_k}{T_j}\right\rceil C_j
$$

where:

- $C_i$: The Execution Time of the Task itself.
- $\left\lceil\frac{W_k}{T_{sleep}}\right\rceil C_{sleep}$: Interference caused by the Energy Saver Task.
- $\sum_{j=1}^{i-1}\left\lceil\frac{W_k}{T_j}\right\rceil C_j$: Interference caused by Higher-Priority Normal Tasks.

After the Iteration converges, check whether $R_i\leq D_i$ to confirm whether the Task is Schedulable.

**Difference from ES-RHS:** The additional Blocking Time caused by $T_{sleep}-C_{sleep}$ no longer needs to be calculated, so ES-RMS provides better Schedulability.

### Conclusion

- **RHS:** Consolidates scattered Idle Time so the CPU has an opportunity to enter Deep Sleep.
- **ES-RHS:** Adds an Energy Saver Task to RHS to ensure that the CPU can enter Deep Sleep. However, the additional Blocking Time caused by RHS reduces Schedulability.
- **ES-RMS:** Removes the Worst-Case Blocking caused by RHS and improves Schedulability, but its Total Deep Sleep Time may be shorter than that of ES-RHS.

**Trade-off:**

- ES-RHS: Better Total Deep Sleep Time.
- ES-RMS: Better Schedulability and potentially higher Forced Sleep Utilization.
