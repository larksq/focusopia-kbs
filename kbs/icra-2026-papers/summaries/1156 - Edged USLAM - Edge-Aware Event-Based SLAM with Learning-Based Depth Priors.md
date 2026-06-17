---
doc_type: short
full_text: sources/1156 - Edged USLAM - Edge-Aware Event-Based SLAM with Learning-Based Depth Priors.md
---

# 1156. Edged USLAM: Edge-Aware Event-Based SLAM with Learning-Based Depth Priors

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Edged USLAM: Edge-Aware Event-Based SLAM with Learning-Based Depth Priors
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.08150v1
- PDF: https://arxiv.org/pdf/2603.08150v1

## Abstract-backed summary

Conventional visual simultaneous localization and mapping (SLAM) algorithms often fail under rapid
motion, low illumination, or abrupt lighting transitions due to motion blur and limited dynamic
range. Event cameras mitigate these issues with high temporal resolution and high dynamic range
(HDR), but their sparse, asynchronous outputs complicate feature extraction and integration with
other sensors; e.g. inertial measurement units (IMUs) and standard cameras. We present Edged USLAM,
a hybrid visual-inertial system that extends Ultimate SLAM (USLAM) with an edge-aware front-end and
a lightweight depth module. The frontend enhances event frames for robust feature tracking and
nonlinear motion compensation, while the depth module provides coarse, region-of-interest
(ROI)-based scene depth to improve motion compensation and scale consistency. Evaluations across
public benchmarks and real-world unmanned air vehicle (UAV) flights demonstrate that performance
varies significantly by scenario. For instance, event-only methods like point-line event-based
visual-inertial odometry (PL-EVIO) or learning-based pipelines such as deep event-based visual
odometry (DEVO) excel in highly aggressive or extreme HDR conditions. In contrast, Edged USLAM
provides superior stability and minimal drift in slow or structured trajectories, ensuring
consistently accurate localization on real flights under challenging illumination. These findings
highlight the complementary strengths of event-only, learning-based, and hybrid approaches, while
positioning Edged USLAM as a robust solution for diverse aerial navigation tasks.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/1156 - Edged USLAM - Edge-Aware Event-Based SLAM with Learning-Based Depth Priors]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Şebnem Sarıözkan, Hürkan Şahin, Olaya Álvarez-Tuñón, Erdal Kayacan

