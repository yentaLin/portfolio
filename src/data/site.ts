export const site = {
  name: 'Yen-Ta Lin',
  title: 'Yen-Ta Lin — ML Systems & Embedded Systems',
  description:
    'Yen-Ta Lin is an ECE master’s student at Carnegie Mellon University building ML systems, on-device LLM inference, and embedded and real-time systems.',
  email: 'linyanda7@gmail.com',
  github: 'https://github.com/yentaLin',
  linkedin: 'https://www.linkedin.com/in/yenta1129/',
  identity: 'ML Systems · On-Device Inference · Embedded & Real-Time',
  intro:
    'I’m an ECE master’s student at Carnegie Mellon University working where models meet hardware: LLM inference under memory pressure, low-bit quantization, and Linux kernel and real-time systems. Recently I built KVThrift, a KV-cache offloading engine for LLMs on Apple Silicon, and RTMON, a PREEMPT_RT kernel module for periodic real-time tasks. I want to understand these systems beneath their abstractions, from models and kernels to memory and hardware.',
  background:
    'My work spans electrical engineering at NCKU, STM32 firmware and CAN bus with Formula Racing, LLM quantization research, and data science and R&D internships at MoBagel. I’m now at CMU, focusing on ML systems and embedded systems.',
  quickFacts: [
    { label: 'Currently', values: ['CMU'] },
    { label: 'Background', values: ['Electrical Engineering'] },
    { label: 'Tools', values: ['C · C++ · Python', 'PyTorch · MLX · Linux'] },
    { label: 'Focus', values: ['ML Systems', 'Embedded & Real-Time'] },
  ],
  exploring: [
    {
      number: '01',
      name: 'LLM inference & KV cache',
      text: 'Serving architecture, scheduling, and KV-cache management, especially when memory is shared with the rest of the system.',
    },
    {
      number: '02',
      name: 'Quantization',
      text: 'Lower-precision inference and the trade-offs among accuracy, memory, and runtime performance.',
    },
    {
      number: '03',
      name: 'ML compilers',
      text: 'How models are lowered to kernels and hardware. Coursework in Spring 2027.',
    },
    {
      number: '04',
      name: 'OS, embedded & real-time',
      text: 'Kernels, scheduling, and timing guarantees. Operating Systems and Intro to Embedded Systems in Spring 2027.',
    },
  ],
  repositories: [
    {
      name: 'kvthrift',
      url: 'https://github.com/yentaLin/kvthrift',
      description:
        'Pressure-aware KV-cache offloading for on-device LLMs on Apple Silicon (MLX).',
    },
    {
      name: 'vllm-metal',
      url: 'https://github.com/yentaLin/vllm-metal',
      description:
        'A community-maintained vLLM hardware plugin for Apple Silicon. Personal fork.',
    },
    {
      name: 'Drone_Human_Detect_ui',
      url: 'https://github.com/yentaLin/Drone_Human_Detect_ui',
      description: 'An interface for UAV person detection. Personal fork.',
    },
  ],
};
