---
title: 'RTMON: Real-Time Periodic Tasks for Linux'
description: A PREEMPT_RT kernel module on Raspberry Pi 4 that runs user processes as periodic real-time tasks through an IOCTL interface.
date: 2026-10-31
period: '2026.10'
category: EMBEDDED / REAL-TIME
tags: [C, Linux Kernel, PREEMPT_RT, Raspberry Pi 4]
featured: true
order: 2
role: Course project · CMU Embedded Real-Time Systems
---

## The problem

Periodic real-time work, such as a control loop or a sensor job, needs to be released on time every period, even when every core is busy. This project built that service into the Linux kernel.

## What I built

- A **Linux kernel module** with a **misc-device IOCTL interface** on Raspberry Pi 4 running **PREEMPT_RT**, which turns user processes into periodic real-time tasks.
- Each period is released with **per-task hrtimers and wait queues**.
- **Lost wakeups** are prevented with a per-period generation counter.
- **Cancel and task-exit teardown** is race-free: hrtimers are stopped before task records are freed, and record lifetime is managed with **RCU and kref**.

## Results

Benchmarked across 8 load and scheduling-policy setups with **0 deadline misses**. Under full 4-core load:

| p99 response time (10 ms job, 50 ms period) | Result   |
| ------------------------------------------- | -------- |
| SCHED_FIFO                                  | 10.03 ms |
| CFS                                         | 22.04 ms |

p99 release jitter stayed under 60 µs.

These results describe the benchmark setups on a single Raspberry Pi 4.
