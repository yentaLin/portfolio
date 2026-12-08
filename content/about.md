<p class="lead">I’m Yen-Ta, an ECE master’s student at CMU working on ML systems and embedded systems.</p>

My background is in electrical engineering. At National Cheng Kung University, I worked on firmware, CAN communication, and vehicle control with the Formula Racing team. Once, when CAN communication with the motor controller failed, I traced the problem with an oscilloscope to an open circuit in an adapter cable.

## From models to working systems

My research projects have included Ki-67 cell segmentation, aerial search-and-rescue vision, and INT4 quantization for Llama models. The quantization work got me interested in what a model costs in memory and compute on real hardware.

At MoBagel, I worked on time-series forecasting, GPU integration with Kubernetes, and Airflow monitoring tools. For the GPU node, I benchmarked it and recommended against production deployment because the speedup was too small.

## Current focus

At CMU I’ve worked on both ML systems and kernel-level systems. [KVThrift](/projects/kvthrift/) is an MLX inference engine that hands idle KV cache back to macOS under memory pressure and restores it from SSD when a conversation returns. [RTMON](/projects/rtmon/) is a PREEMPT_RT kernel module on Raspberry Pi 4 that runs user processes as periodic real-time tasks.

I want to keep working on how models run on real hardware, where memory, latency, and timing guarantees trade off against output quality. In Spring 2027 I’m taking ML Compilers, Operating Systems, and Intro to Embedded Systems.

## About this space

I use this site to keep track of my projects and notes. Project pages describe what I built and measured. The blog has my paper notes, course notes, and dev logs.

[Projects →](/projects/) · [Blog →](/writing/)
