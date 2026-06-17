---
doc_type: source
venue: CVPR 2026
paper_index: 135
---

# 0135. VLM-Guided Group Preference Alignment for Diffusion-based Human Mesh Recovery

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shen_VLM-Guided_Group_Preference_Alignment_for_Diffusion-based_Human_Mesh_Recovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_VLM-Guided_Group_Preference_Alignment_for_Diffusion-based_Human_Mesh_Recovery_CVPR_2026_paper.pdf
- Authors: Shen, Wenhao, Wang, Hao, Yin, Wanqi, Liu, Fayao, Yang, Xulei, Liang, Chao, Cai, Zhongang, Lin, Guosheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0135 - VLM-Guided Group Preference Alignment for Diffusion-based Human Mesh Recovery]]

## Concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-mesh-recovery|Human Mesh Recovery]]
- [[concepts/preference-optimization|Preference Optimization]]

## Abstract

Human mesh recovery (HMR) from a single RGB image is inherently ambiguous, as multiple 3D poses can
correspond to the same 2D observation. Recent diffusion-based methods tackle this by generating
various hypotheses, but often sacrifice accuracy. They yield predictions that are either physically
implausible or drift from the input image, especially under occlusion or in cluttered, in-the-wild
scenes. To address this, we introduce a dual-memory augmented HMR critique agent with
self-reflection to produce context-aware quality scores for predicted meshes. These scores distill
fine-grained cues about 3D human motion structure, physical feasibility, and alignment with the
input image. We use these scores to build a group-wise HMR preference dataset. Leveraging this
dataset, we propose a group preference alignment framework for finetuning diffusion-based HMR
models. This process injects the rich preference signals into the model, guiding it to generate more
physically plausible and image-consistent human meshes. Extensive experiments demonstrate that our
method achieves superior performance compared to state-of-the-art approaches.

