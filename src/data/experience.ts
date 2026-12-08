export const experience = [
  {
    type: 'Projects',
    organization: 'Carnegie Mellon University · LLM Systems',
    role: 'KVThrift: Pressure-Aware KV-Cache Offloading',
    period: '2026.09 — 2026.12',
    location: 'Pittsburgh, Pennsylvania',
    description:
      'Built an MLX inference engine for 4-bit LLMs on a 16 GB Mac that returns idle KV cache to macOS under memory pressure and restores it from SSD during prefill. Cut macOS swap from 1.76 to 0.06 GiB and restored returning conversations 12× faster than recomputation.',
    project: 'kvthrift',
  },
  {
    type: 'Projects',
    organization: 'Carnegie Mellon University · Embedded Real-Time Systems',
    role: 'RTMON: Real-Time Periodic Task Framework',
    period: '2026.10',
    location: 'Pittsburgh, Pennsylvania',
    description:
      'Built a PREEMPT_RT Linux kernel module on Raspberry Pi 4 that runs user processes as periodic real-time tasks via IOCTL. 0 deadline misses across 8 setups; under full 4-core load, SCHED_FIFO held p99 response time to 10.03 ms vs. 22.04 ms under CFS.',
    project: 'rtmon',
  },
  {
    type: 'Work',
    organization: 'MoBagel',
    role: 'Research & Development Intern',
    period: '2025.07 — 2025.09',
    location: 'Taipei, Taiwan · Part-time',
    description:
      'Refactored legacy monitoring code for Airflow workflows and added unit tests. Rebuilt the Airflow workflow-monitoring dashboard in R Shiny, replacing an existing Google Cloud dashboard.',
  },
  {
    type: 'Work',
    organization: 'MoBagel',
    role: 'Data Science Intern',
    period: '2025.02 — 2025.06',
    location: 'Taipei, Taiwan · Part-time',
    description:
      'Prototyped TimesNet for time-series forecasting, outperforming existing ML baselines on selected internal datasets. Integrated an NVIDIA GPU node into Kubernetes and benchmarked performance; insufficient speedup ruled out production deployment.',
  },
  {
    type: 'Research',
    organization: 'National Cheng Kung University',
    role: 'LLM Quantization for Edge Deployment',
    period: '2025.02 — 2025.06',
    location: 'Tainan, Taiwan',
    description:
      'Ran a module-by-module INT4 sensitivity sweep on Llama models, isolating MLP down-projection activations as the bottleneck. Implemented a two-scale piecewise INT4 quantizer that keeps integer-only 4-bit MACs, cutting down-projection perplexity by 86.9% vs. naive static INT4 on Llama-3.2-1B.',
    project: 'llm-quantization',
  },
  {
    type: 'Research',
    organization: 'National Cheng Kung University',
    role: 'UAV Search-and-Rescue Vision System',
    period: '2024.09 — 2025.01',
    location: 'Tainan, Taiwan',
    description:
      'Led a team of 6 building an RT-DETR aerial person detector (78% precision, 92% recall on fire-department data) and a local inference app for Tainan City Government Fire Bureau. The project won first place in the Tainan City Hackathon and Undergraduate Project Competition.',
    project: 'uav-search-rescue',
  },
  {
    type: 'Research',
    organization: 'National Cheng Kung University',
    role: 'Ki-67 Cell Segmentation',
    period: '2024.02 — 2024.06',
    location: 'Tainan, Taiwan',
    description:
      'Curated and labeled pathology images, reproduced UniMatch for semi-supervised segmentation, and applied watershed post-processing to separate adjacent nuclei.',
    project: 'ki67-segmentation',
  },
  {
    type: 'Activities',
    organization: 'NCKU Formula Racing Team',
    role: 'Electrical & Controls Team Lead',
    period: '2022.03 — 2023.08',
    location: 'Tainan, Taiwan',
    description:
      'Led the 4-member Electrical & Controls team. Programmed STM32F407 (ARM Cortex-M4) firmware and CAN bus communication across six vehicle subsystems, and coordinated electrical integration. The team placed first in Formula Student Taiwan in 2022 and third in 2023.',
    project: 'formula-control',
  },
];
export const education = [
  {
    organization: 'CMU',
    degree: 'M.S. in Electrical and Computer Engineering',
    date: 'Expected May 2028',
    location: 'Pittsburgh, Pennsylvania',
    courses:
      'Large Language Model Systems · Foundations of Computer Systems · Embedded Real-Time Systems. Spring 2027: ML Compilers · Operating Systems · Intro to Embedded Systems',
  },
  {
    organization: 'National Cheng Kung University',
    degree: 'B.S. in Electrical Engineering',
    date: 'June 2025',
    location: 'Tainan, Taiwan',
    courses:
      'Systems Programming · Computer Organization · Advanced AI Computing System Design',
  },
];
