---
doc_type: source
venue: CVPR 2026
paper_index: 1633
---

# 1633. MAGICIAN: Efficient Long-Term Planning with Imagined Gaussians for Active Mapping

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MAGICIAN_Efficient_Long-Term_Planning_with_Imagined_Gaussians_for_Active_Mapping_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MAGICIAN_Efficient_Long-Term_Planning_with_Imagined_Gaussians_for_Active_Mapping_CVPR_2026_paper.pdf
- Authors: Li, Shiyao, Guédon, Antoine, Chen, Shizhe, Lepetit, Vincent
- Local PDF: not downloaded

## Linked summary

- [[summaries/1633 - MAGICIAN - Efficient Long-Term Planning with Imagined Gaussians for Active Mapping]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]

## Abstract

Active mapping aims to determine how an agent should move to efficiently reconstruct an unknown
environment. Most existing approaches rely on greedy next-best-view prediction, resulting in
inefficient exploration and incomplete scene reconstruction. To address this limitation, we
introduce MAGICIAN, a novel long-term planning framework that maximizes accumulated surface coverage
gain through Imagined Gaussians, a scene representation derived from a pre-trained occupancy network
with strong structural priors. This representation enables efficient computation of coverage gain
for any novel viewpoint via fast volumetric rendering, allowing its integration into a tree-search
algorithm for long-horizon planning. We update Imagined Gaussians and refine the planned trajectory
in a closed-loop manner. Our method achieves state-of-the-art performance across indoor and outdoor
benchmarks with varying action spaces, demonstrating the critical advantage of long-term planning in
active mapping.

