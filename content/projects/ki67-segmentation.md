---
title: Ki-67 Cell Segmentation
description: Reproducing UniMatch for semi-supervised segmentation and separating adjacent nuclei with watershed post-processing.
date: 2024-06-01
period: 2024.02 — 2024.06
category: MEDICAL IMAGING
tags: [UniMatch, PyTorch, Segmentation]
order: 6
role: Research project · National Cheng Kung University
---

## The problem and data

The goal was to find and separate nuclei in Ki-67 pathology images. I curated and labeled images for semi-supervised cell segmentation.

## Implementation

I reproduced UniMatch, which was the strongest baseline in the study's experiments, and applied watershed post-processing to separate adjacent nuclei.

## Results

It reached 79% mIoU on the study data. It was not validated for clinical use or on other data distributions.

[Experience →](/about/#experience)
