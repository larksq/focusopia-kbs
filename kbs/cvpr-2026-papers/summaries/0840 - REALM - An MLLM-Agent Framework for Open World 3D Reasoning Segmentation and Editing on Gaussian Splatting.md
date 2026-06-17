---
doc_type: short
full_text: sources/0840 - REALM - An MLLM-Agent Framework for Open World 3D Reasoning Segmentation and Editing on Gaussian Splatting.md
---

# 0840. REALM: An MLLM-Agent Framework for Open World 3D Reasoning Segmentation and Editing on Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** REALM: An MLLM-Agent Framework for Open World 3D Reasoning Segmentation and Editing on Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_REALM_An_MLLM-Agent_Framework_for_Open_World_3D_Reasoning_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_REALM_An_MLLM-Agent_Framework_for_Open_World_3D_Reasoning_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Bridging the gap between complex human instructions and precise 3D object grounding remains a
significant challenge in vision and robotics. Existing 3D segmentation methods often struggle to
interpret ambiguous, reasoning-based instructions, while 2D vision-language models that excel at
such reasoning lack intrinsic 3D spatial understanding. In this paper, we introduce REALM, an
innovative MLLM-agent framework that enables open-world reasoning-based segmentation without
requiring extensive 3D-specific post-training. We perform segmentation directly on 3D Gaussian
Splatting representations, capitalizing on their ability to render photorealistic novel views that
are highly suitable for MLLM comprehension. As directly feeding one or more rendered views to the
MLLM can lead to high sensitivity to viewpoint selection, we propose a novel Global-to-Local Spatial
Grounding strategy. Specifically, multiple global views are first fed into the MLLM agent in
parallel for coarse-level localization, aggregating responses to robustly identify the target
object. Then, several close-up novel views of the object are synthesized to perform fine-grained
local segmentation, yielding accurate and consistent 3D masks. Extensive experiments show that REALM
achieves remarkable performance in interpreting both explicit and implicit instructions across LERF,
3D-OVS, and our newly introduced REALM3D benchmarks. Furthermore, our agent framework seamlessly
supports a range of 3D interaction tasks, including object removal, replacement, and style transfer,
demonstrating its practical utility and versatility.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]

## Source note

- [[sources/0840 - REALM - An MLLM-Agent Framework for Open World 3D Reasoning Segmentation and Editing on Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Changyue, Chen, Minghao, Mao, Yiping, Yang, Chuxiao, Hu, Xinyuan, Ding, Jiajun, Yu, Zhou

