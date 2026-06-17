---
doc_type: short
full_text: sources/3325 - ProPhy - Progressive Physical Alignment for Dynamic World Simulation.md
---

# 3325. ProPhy: Progressive Physical Alignment for Dynamic World Simulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ProPhy: Progressive Physical Alignment for Dynamic World Simulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_ProPhy_Progressive_Physical_Alignment_for_Dynamic_World_Simulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_ProPhy_Progressive_Physical_Alignment_for_Dynamic_World_Simulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in video generation have shown remarkable potential for constructing world
simulators. However, current models still struggle to produce physically consistent results,
particularly when handling large-scale or complex dynamics. This limitation arises primarily because
existing approaches respond isotropically to physical prompts and neglect the fine-grained alignment
between generated content and localized physical cues. To address these challenges, we propose
ProPhy, a Progressive Physical Alignment Framework that enables explicit physics-aware conditioning
and anisotropic generation. ProPhy employs a two-stage Mixture-of-Physics-Experts (MoPE) mechanism
for discriminative physical prior extraction, where Semantic Experts infer semantic-level physical
principles from textual descriptions, and Refinement Experts capture token-level physical dynamics.
This mechanism allows the model to learn fine-grained, physics-aware video representations that
better reflect underlying physical laws. Furthermore, we introduce a physical alignment strategy
that transfers the physical reasoning capabilities of vision-language models (VLMs) into the
Refinement Experts, facilitating a more accurate representation of dynamic physical phenomena.
Extensive experiments on physics-aware video generation benchmarks demonstrate that ProPhy produces
more realistic, dynamic, and physically coherent results than existing state-of-the-art methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3325 - ProPhy - Progressive Physical Alignment for Dynamic World Simulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zijun, Hu, Panwen, Wang, Jing, Zhang, Terry Jingchen, Cheng, Yuhao, Chen, Long, Yan, Yiqiang, Jiang, Zutao, Li, Hanhui, Liang, Xiaodan

