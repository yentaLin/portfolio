---
title: UAV Search-and-Rescue Vision System
description: Detecting people in aerial imagery with RT-DETR and integrating the model into a local inference tool for field use.
date: 2025-01-01
period: 2024.09 — 2025.01
category: COMPUTER VISION
tags: [RT-DETR, Python, Streamlit]
order: 5
role: Research project · National Cheng Kung University
links:
  - label: GitHub (personal fork)
    url: https://github.com/yentaLin/Drone_Human_Detect_ui
---

## The problem

Search-and-rescue teams need to spot people in drone imagery. For field use, they also need a simple way to load the model and run it locally.

## What I built

We curated aerial search-and-rescue imagery, trained an RT-DETR person detector, and put it into a local Streamlit inference app for Tainan City Government Fire Bureau.

## Team

Led a team of 6, coordinating requirements and field testing with Tainan City Government Fire Bureau.

## Results

Evaluation on fire-department data achieved:

| Metric    | Result |
| --------- | ------ |
| Precision | 78%    |
| Recall    | 92%    |

These numbers are for the study dataset. They don't cover every flight altitude, weather condition, or rescue scenario.

The project won first place in the Tainan City Hackathon and first place in the Undergraduate Project Competition.

## Code

The linked GitHub repository is a personal fork. See it for the upstream code and license.

[Experience →](/about/#experience)
