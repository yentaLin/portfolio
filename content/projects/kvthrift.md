---
title: 'KVThrift: Pressure-Aware KV-Cache Offloading'
description: An MLX inference engine for on-device LLMs that hands idle KV cache back to macOS under memory pressure and restores it from SSD when a conversation returns.
date: 2026-12-01
period: 2026.09 — 2026.12
category: ML SYSTEMS
tags: [MLX, LLM Inference, KV Cache, macOS, Apple Silicon]
featured: true
order: 1
cover: /images/projects/kvthrift/overview.png
coverAlt: KVThrift overview. A watermark decides when and how much idle KV to release; a value rule decides whether each block is stored on SSD or dropped; stored blocks are read back layer by layer during prefill.
role: Course project · CMU LLM Systems
links:
  - label: GitHub
    url: https://github.com/yentaLin/kvthrift
---

## The problem

On Apple Silicon, the LLM and every other application share one pool of unified memory. KV cache from idle conversations competes with those applications: an engine that keeps it forces macOS to swap when another app needs memory, and an engine that drops it must recompute it when the conversation returns.

## What I built

- An **MLX inference engine** for 4-bit LLMs on a 16 GB Mac that returns idle KV cache to macOS under memory pressure, as **256-token blocks** that are either written to SSD or dropped.
- Saved blocks are **restored layer by layer during prefill**, so reading KV back overlaps with computation.
- A **memory-watermark controller** that releases KV _before_ macOS raises its memory-pressure level, rather than reacting after it does.
- A **cost-based release order** that decides which blocks to release first and whether each one is worth writing to SSD.
- A **Mach VM and IOKit counter-based profiler** that attributes every SSD write to either KV-cache offload or OS swap.

## Results

Measured with Llama-3.1-8B (4-bit) while a competing app grew to 2 GiB:

| Metric                                           | Result                                                    |
| ------------------------------------------------ | --------------------------------------------------------- |
| Time below the memory safety reserve             | 37% → 9%                                                  |
| macOS swap                                       | 1.76 → 0.06 GiB                                           |
| Returning-conversation restore vs. recomputation | 1.7 s vs. 19.7 s (12× faster)                             |
| SSD writes from cost-based release order         | −11%                                                      |
| 4-agent SWE-agent replay                         | all tasks finished within 1.5% of the no-offload baseline |

Under the same workload, the evaluated vLLM-Metal configuration reached the swap safety limit.

These numbers come from the project's experiments on one machine (16 GB Apple Silicon) and replayed workloads. See the repository for the full setup, seeds, and caveats.

[View the code on GitHub ↗](https://github.com/yentaLin/kvthrift)
