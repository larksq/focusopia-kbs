---
doc_type: short
full_text: sources/2360 - 4DWorldBench - A Comprehensive Evaluation Framework for 3D - 4D World Generation Models.md
---

# 2360. 4DWorldBench: A Comprehensive Evaluation Framework for 3D/4D World Generation Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** 4DWorldBench: A Comprehensive Evaluation Framework for 3D/4D World Generation Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_4DWorldBench_A_Comprehensive_Evaluation_Framework_for_3D4D_World_Generation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_4DWorldBench_A_Comprehensive_Evaluation_Framework_for_3D4D_World_Generation_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

World Generation Models are emerging as a cornerstone of next-generation multimodal intelligence
systems. Unlike traditional 2D visual generation, World Models aim to construct realistic, dynamic,
and physically consistent 3D/4D worlds from images, videos, or text. These models not only need to
produce high-fidelity visual content but also maintain coherence across space, time, physics, and
instruction control, enabling applications in virtual reality, autonomous driving, Embodied
Intelligence, and content creation.However, prior benchmarks, however, each emphasize different
evaluation dimensions and lack a unified assessment of world-realism capability.To systematically
evaluate World Models, we introduce the 4DWorldBench, which measures models across four key
dimensions: Perceptual Quality, Condition-4D Alignment, Physical Realism, and 4D Consistency. The
benchmark covers tasks such as Image-to-3D/4D, Video-to-4D, Text-to-3D/4D. Beyond these, we
innovatively introduce adaptive conditioning across multiple modalities, which not only integrates
but also extends traditional evaluation paradigms. To accommodate different modality-conditioned
inputs, we map all modality conditions into a unified textual space during evaluation, and further
integrate LLM-as-judge, MLLM-as-judge, and traditional network-based methods. This unified and
adaptive design enables more comprehensive and consistent evaluation of alignment, physical Realism,
and cross-modal coherence.Preliminary human studies further demonstrate that our adaptive tool
selection achieves closer agreement with subjective human judgments.We hope this benchmark will
serve as a foundation for objective comparisons and improvements, accelerating the transition from
"visual generation" to "world generation." Our project can be found at
https://yeppp27.github.io/4DWorldBench.github.io/.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2360 - 4DWorldBench - A Comprehensive Evaluation Framework for 3D - 4D World Generation Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Yiting, Luo, Wei, Tu, Peiyan, Li, Haoran, Zhu, Hanxin, Yu, Zihao, Wang, Xingrui, Chen, Xinyi, Peng, Xinge, Li, Xin, Chen, Zhibo

