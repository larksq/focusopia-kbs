---
doc_type: short
full_text: sources/0046 - SLAM&Render - A Benchmark for the Intersection Between Neural Rendering, Gaussian Splatting and SLAM.md
---

# 0046. SLAM&Render: A Benchmark for the Intersection Between Neural Rendering, Gaussian Splatting and SLAM

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** SLAM&Render: A Benchmark for the Intersection Between Neural Rendering, Gaussian Splatting and SLAM
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.13713v6
- PDF: https://arxiv.org/pdf/2504.13713v6

## Abstract-backed summary

Models and methods originally developed for Novel View Synthesis and Scene Rendering, such as Neural
Radiance Fields (NeRF) and Gaussian Splatting, are increasingly being adopted as representations in
Simultaneous Localization and Mapping (SLAM). However, existing datasets fail to include the
specific challenges of both fields, such as sequential operations and, in many settings,
multi-modality in SLAM or generalization across viewpoints and illumination conditions in neural
rendering. Additionally, the data are often collected using sensors which are handheld or mounted on
drones or mobile robots, which complicates the accurate reproduction of sensor motions. To bridge
these gaps, we introduce SLAM&Render, a novel dataset designed to benchmark methods in the
intersection between SLAM, Novel View Rendering and Gaussian Splatting. Recorded with a robot
manipulator, it uniquely includes 40 sequences with time-synchronized RGB-D images, IMU readings,
robot kinematic data, and ground-truth pose streams. By releasing robot kinematic data, the dataset
also enables the assessment of recent integrations of SLAM paradigms within robotic applications.
The dataset features five setups with consumer and industrial objects under four controlled lighting
conditions, each with separate training and test trajectories. All sequences are static with
different levels of object rearrangements and occlusions. Our experimental results, obtained with
several baselines from the literature, validate SLAM&Render as a relevant benchmark for this
emerging research area.

## Key concepts

- [[concepts/adopted-representations-simultaneous-localization|Adopted Representations Simultaneous Localization]]
- [[concepts/being-adopted|Being Adopted]]
- [[concepts/being-adopted-representations-simultaneous|Being Adopted Representations Simultaneous]]
- [[concepts/benchmark-intersection|Benchmark Intersection]]

## Source note

- [[sources/0046 - SLAM&Render - A Benchmark for the Intersection Between Neural Rendering, Gaussian Splatting and SLAM]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Samuel Cerezo, Gaetano Meli, Tomás Berriel Martins, Kirill Safronov, Javier Civera

