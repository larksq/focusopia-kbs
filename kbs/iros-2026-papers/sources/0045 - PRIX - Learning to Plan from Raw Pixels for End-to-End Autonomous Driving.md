---
doc_type: source
venue: IROS 2026
paper_index: 45
---

# 0045. PRIX: Learning to Plan from Raw Pixels for End-to-End Autonomous Driving

## Provenance

- arXiv: http://arxiv.org/abs/2507.17596v3
- PDF: https://arxiv.org/pdf/2507.17596v3
- Authors: Maciej K. Wozniak, Lianhang Liu, Yixi Cai, Patric Jensfelt
- Local PDF: not downloaded

## Linked summary

- [[summaries/0045 - PRIX - Learning to Plan from Raw Pixels for End-to-End Autonomous Driving]]

## Concepts

- [[concepts/address-this-challenge-propose|Address This Challenge Propose]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-while|Autonomous Driving While]]
- [[concepts/autonomous-driving-while-end|Autonomous Driving While End]]

## Abstract

While end-to-end autonomous driving models show promising results, their practical deployment is
often hindered by large model sizes, a reliance on expensive LiDAR sensors and computationally
intensive BEV feature representations. This limits their scalability, especially for mass-market
vehicles equipped only with cameras. To address these challenges, we propose PRIX (Plan from Raw
Pixels). Our novel and efficient end-to-end driving architecture operates using only camera data,
without explicit BEV representation and forgoing the need for LiDAR. PRIX leverages a visual feature
extractor coupled with a generative planning head to predict safe trajectories from raw pixel inputs
directly. A core component of our architecture is the Context-aware Recalibration Transformer
(CaRT), a novel module designed to effectively enhance multi-level visual features for more robust
planning. We demonstrate through comprehensive experiments that PRIX achieves state-of-the-art
performance on the NavSim and nuScenes benchmarks, matching the capabilities of larger, multimodal
diffusion planners while being significantly more efficient in terms of inference speed and model
size, making it a practical solution for real-world deployment. Our work is open-source and the code
will be at https://maxiuw.github.io/prix.

