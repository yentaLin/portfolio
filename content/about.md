<p class="lead">I’m Yen-Ta, an ECE master’s student at CMU working on ML systems and embedded systems.</p>

My background is in electrical engineering. At National Cheng Kung University, I worked on firmware, CAN communication, and vehicle control with the Formula Racing team. Integrating software with hardware taught me to look beyond the code: one communication failure eventually led me to an open circuit in an adapter cable, traced with an oscilloscope.

## From models to working systems

My research projects have included Ki-67 cell segmentation, aerial search-and-rescue vision, and INT4 quantization for Llama models. Each brought a different combination of data, resource constraints, and evaluation challenges. The quantization work, in particular, pulled me toward the systems side: what a model actually costs in memory and compute on real hardware.

At MoBagel, I worked on time-series forecasting, GPU integration with Kubernetes, and Airflow monitoring tools. Performance measurements sometimes supported deployment and sometimes showed that the speedup was insufficient. Both were useful engineering outcomes.

## Current focus

At CMU I’ve been building on both sides of that interest. [KVThrift](/projects/kvthrift/) is an MLX inference engine that hands idle KV cache back to macOS under memory pressure and restores it from SSD when a conversation returns. [RTMON](/projects/rtmon/) is a PREEMPT_RT kernel module on Raspberry Pi 4 that runs user processes as periodic real-time tasks.

I’m interested in how models run under real hardware constraints, and the trade-offs between inference quality, memory, latency, and timing guarantees. In Spring 2027 I’m taking ML Compilers, Operating Systems, and Intro to Embedded Systems.

## About this space

This website is a place to keep track of projects and what I learn along the way. Project pages document the work; writing is a space to examine the decisions behind it.

[Explore my projects →](/projects/) · [View my experience →](/experience/)
