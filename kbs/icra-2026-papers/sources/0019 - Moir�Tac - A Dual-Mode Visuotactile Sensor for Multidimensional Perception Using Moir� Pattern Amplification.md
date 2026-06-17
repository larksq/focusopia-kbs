---
doc_type: source
venue: ICRA 2026
paper_index: 19
---

# 0019. Moir�Tac: A Dual-Mode Visuotactile Sensor for Multidimensional Perception Using Moir� Pattern Amplification

## Provenance

- arXiv: http://arxiv.org/abs/2509.12714v1
- PDF: https://arxiv.org/pdf/2509.12714v1
- Authors: Kit-Wa Sou, Junhao Gong, Shoujie Li, Chuqiao Lyu, Ziwu Song, Shilong Mu, Wenbo Ding
- Local PDF: not downloaded

## Linked summary

- [[summaries/0019 - Moir�Tac - A Dual-Mode Visuotactile Sensor for Multidimensional Perception Using Moir� Pattern Amplification]]

## Concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/perception-control|Perception Control]]

## Abstract

Visuotactile sensors typically employ sparse marker arrays that limit spatial resolution and lack
clear analytical force-to-image relationships. To solve this problem, we present \textbf{MoiréTac},
a dual-mode sensor that generates dense interference patterns via overlapping micro-gratings within
a transparent architecture. When two gratings overlap with misalignment, they create moiré patterns
that amplify microscopic deformations. The design preserves optical clarity for vision tasks while
producing continuous moiré fields for tactile sensing, enabling simultaneous 6-axis force/torque
measurement, contact localization, and visual perception. We combine physics-based features
(brightness, phase gradient, orientation, and period) from moiré patterns with deep spatial
features. These are mapped to 6-axis force/torque measurements, enabling interpretable regression
through end-to-end learning. Experimental results demonstrate three capabilities: force/torque
measurement with R^2 > 0.98 across tested axes; sensitivity tuning through geometric parameters
(threefold gain adjustment); and vision functionality for object classification despite moiré
overlay. Finally, we integrate the sensor into a robotic arm for cap removal with coordinated force
and torque control, validating its potential for dexterous manipulation.

