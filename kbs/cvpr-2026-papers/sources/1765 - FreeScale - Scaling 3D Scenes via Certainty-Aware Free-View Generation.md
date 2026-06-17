---
doc_type: source
venue: CVPR 2026
paper_index: 1765
---

# 1765. FreeScale: Scaling 3D Scenes via Certainty-Aware Free-View Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_FreeScale_Scaling_3D_Scenes_via_Certainty-Aware_Free-View_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_FreeScale_Scaling_3D_Scenes_via_Certainty-Aware_Free-View_Generation_CVPR_2026_paper.pdf
- Authors: Jiang, Chenhan, Chen, Yu, Zhang, Qingwen, Song, Jifei, Xu, Songcen, Yeung, Dit-Yan, Deng, Jiankang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1765 - FreeScale - Scaling 3D Scenes via Certainty-Aware Free-View Generation]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Abstract

The development of generalizable Novel View Synthesis (NVS) models is critically limited by the
scarcity of large-scale training data featuring diverse and precise camera trajectories. While
real-world captures are photorealistic, they are typically sparse and discrete. Conversely,
synthetic data scales but suffers from a domain gap and often lacks realistic semantics. We
introduce \change FreeScale , a novel framework that leverages the power of scene reconstruction to
transform limited real-world image sequences into a scalable source of high-quality training data.
Our key insight is that an imperfect reconstructed scene serves as a rich geometric proxy, but
naively sampling from it amplifies artifacts. To this end, we propose a certainty-aware free-view
sampling strategy \change identifying novel viewpoints that are both semantically meaningful and
minimally affected by reconstruction errors. We demonstrate \change FreeScale 's effectiveness by
scaling up the training of feedforward NVS models, achieving a \change notable gain of 2.7 dB in
PSNR on challenging out-of-distribution benchmarks. Furthermore, we show that the generated data can
actively enhance per-scene 3D Gaussian Splatting optimization, leading to consistent improvements
across multiple datasets. Our work provides a practical and powerful data generation engine to
overcome a fundamental bottleneck in 3D vision. \change Project page:
https://mvp-ai-lab.github.io/FreeScale .

