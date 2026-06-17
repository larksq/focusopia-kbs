---
doc_type: source
venue: CVPR 2026
paper_index: 681
---

# 0681. CLEP: Contrastive Language-Pose Pretraining

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_CLEP_Contrastive_Language-Pose_Pretraining_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_CLEP_Contrastive_Language-Pose_Pretraining_CVPR_2026_paper.pdf
- Authors: Jia, Sen, Wang, Huayu, Huang, Hsiang-Wei, An, Zhaochong, Hwang, Jenq-Neng, Zhang, Huaping, Li, Lei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0681 - CLEP - Contrastive Language-Pose Pretraining]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Aligning natural language descriptions with precise 3D human poses remains a big challenge due to
the scarcity of effective pose representation mechanisms and large-scale, semantically rich
datasets. To overcome these limitations, we first introduce **CLEP-2M**, the largest 3D
pose-language dataset to date, comprising two million high-quality 3D pose-language pairs. This
dataset provides a **20-fold** increase in scale and far richer semantic diversity than existing
benchmarks. Second, we propose **CLEP**, a novel contrastive pretraining framework. The core of CLEP
is HierFormer, a hierarchical pose encoder specifically designed for language alignment. Its key
innovation is a Cross-Scale Attention Fusion (CSAF) mechanism that dynamically integrates features
from the joint, limb, and body levels. This enables CLEP to precisely align complex, multi-scale
text descriptions with the pose representation. Extensive experimental evaluations on CLEP-2M and
PoseScript demonstrate that our method consistently outperforms existing approaches across a range
of downstream tasks. CLEP shows exceptional zero-shot generalization, achieving a 34.8 mRecall on
the human-annotated PoseScript-H benchmark--a nearly **6-fold** improvement from the baseline.
Furthermore, CLEP demonstrates superior performance on pose generation and fine-grained pose
editing. These results establish CLEP as a strong multimodal foundation model for human-centric
understanding and generation tasks.

