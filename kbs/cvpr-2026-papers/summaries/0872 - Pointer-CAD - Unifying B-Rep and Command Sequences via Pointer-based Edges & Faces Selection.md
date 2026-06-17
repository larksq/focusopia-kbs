---
doc_type: short
full_text: sources/0872 - Pointer-CAD - Unifying B-Rep and Command Sequences via Pointer-based Edges & Faces Selection.md
---

# 0872. Pointer-CAD: Unifying B-Rep and Command Sequences via Pointer-based Edges & Faces Selection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Pointer-CAD: Unifying B-Rep and Command Sequences via Pointer-based Edges & Faces Selection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Pointer-CAD_Unifying_B-Rep_and_Command_Sequences_via_Pointer-based_Edges__CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_Pointer-CAD_Unifying_B-Rep_and_Command_Sequences_via_Pointer-based_Edges__CVPR_2026_paper.pdf

## Abstract-backed summary

Constructing computer-aided design (CAD) models is labor-intensive but essential for engineering and
manufacturing. Recent advances in Large Language Models (LLMs) have inspired the LLM-based CAD
generation by representing CAD as command sequences. But these methods struggle in practical
scenarios because command sequence representation does not support entity selection (e.g. faces or
edges), limiting its ability to support complex editing operations such as chamfer or fillet.
Further, the discretization of a continuous variable during sketch and extrude operations may result
in topological errors. To address these limitations, we present Pointer-CAD, a novel LLM-based CAD
generation framework that leverages a pointer-based command sequence representation to explicitly
incorporate the geometric information of B-rep models into sequential modeling. In particular,
Pointer-CAD decomposes CAD model generation into steps, conditioning the generation of each
subsequent step on both the textual description and the B-rep generated from previous steps.
Whenever an operation requires the selection of a specific geometric entity, the LLM predicts a
Pointer that selects the most feature-consistent candidate from the available set. Such a selection
operation also reduces the quantization error in the command sequence-based representation. To
support the training of Pointer-CAD, we develop a data annotation pipeline that produces
expert-level natural language descriptions and apply it to build a dataset of approximately 575K CAD
models. Extensive experimental results demonstrate that Pointer-CAD effectively supports the
generation of complex geometric structures and reduces segmentation error to an extremely low level,
achieving a significant improvement over prior command sequence methods, thereby significantly
mitigating the topological inaccuracies introduced by quantization error. Our code is available at
https://github.com/Snitro/Pointer-CAD.

## Key concepts

- [[concepts/cad-modeling|CAD Modeling]]

## Source note

- [[sources/0872 - Pointer-CAD - Unifying B-Rep and Command Sequences via Pointer-based Edges & Faces Selection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qi, Dacheng, Wang, Chenyu, Xu, Jingwei, Chu, Tianzhe, Zhao, Zibo, Liu, Wen, Ding, Wenrui, Ma, Yi, Gao, Shenghua

