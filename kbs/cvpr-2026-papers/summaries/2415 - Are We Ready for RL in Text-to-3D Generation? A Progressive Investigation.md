---
doc_type: short
full_text: sources/2415 - Are We Ready for RL in Text-to-3D Generation? A Progressive Investigation.md
---

# 2415. Are We Ready for RL in Text-to-3D Generation? A Progressive Investigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Are We Ready for RL in Text-to-3D Generation? A Progressive Investigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Are_We_Ready_for_RL_in_Text-to-3D_Generation_A_Progressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Are_We_Ready_for_RL_in_Text-to-3D_Generation_A_Progressive_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement learning (RL), earlier proven to be effective in large language and multi-modal
models, has been successfully extended to enhance 2D image generation recently. However, applying RL
to 3D generation remains largely unexplored due to the higher spatial complexity of 3D objects,
which require globally consistent geometry and fine-grained local textures. This makes 3D generation
significantly sensitive to reward designs and RL algorithms. To address these challenges, we conduct
the first systematic study of RL for text-to-3D autoregressive generation across several dimensions.
(1) Reward designs: We evaluate reward dimensions and model choices, showing that alignment with
human preference is crucial, and that general multi-modal models provide robust signal for 3D
attributes. (2) RL algorithms: We study GRPO variants, highlighting the effectiveness of token-level
optimization, and further investigate the scaling of training data and iterations. (3) Text-to-3D
Benchmarks: Since existing benchmarks fail to measure implicit reasoning abilities in 3D generation
models, we introduce MME-3DR. (4) Advanced RL paradigms: Motivated by the natural hierarchy of 3D
generation, we propose Hi-GRPO, which optimizes the global-to-local hierarchical 3D generation
through dedicated reward ensembles. Based on these insights, we develop AR3D-R1, the first
RL-enhanced text-to-3D model, expert from coarse shape to texture refinement. We hope this study
provides insights into RL-driven reasoning for 3D generation. The code is released at
https://github.com/Ivan-Tang-3D/3DGen-R1.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/2415 - Are We Ready for RL in Text-to-3D Generation? A Progressive Investigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Yiwen, Guo, Zoey, Zhu, Kaixin, Zhang, Ray, Chen, Qizhi, Jiang, Dongzhi, Liu, Junli, Zeng, Bohan, Song, Haoming, Qu, Delin, Bai, Tianyi, Xu, Dan, Zhang, Wentao, Zhao, Bin

