---
doc_type: short
full_text: sources/1219 - MaskDexGrasp - Generative Masked Modeling for Part-Aware Dexterous Grasp Synthesis.md
---

# 1219. MaskDexGrasp: Generative Masked Modeling for Part-Aware Dexterous Grasp Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** MaskDexGrasp: Generative Masked Modeling for Part-Aware Dexterous Grasp Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zuo_MaskDexGrasp_Generative_Masked_Modeling_for_Part-Aware_Dexterous_Grasp_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zuo_MaskDexGrasp_Generative_Masked_Modeling_for_Part-Aware_Dexterous_Grasp_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Dexterous grasp generation is a predominant task that enables robots to perform human-level
manipulation. However, a dexterous hand always maintains high-dimensional DoF and actuation space,
making existing approaches that rely on holistic latent representations difficult to produce
high-quality and semantically aligned grasps. In this paper, we propose MaskDexGrasp to address
these challenges. We first present a part-aware grasp tokenizer that decomposes dexterous grasps
into discrete tokens, facilitating compositional modeling of anatomical dependencies. Building upon
this representation, a bidirectional masked grasp transformer is then developed to predict grasp
tokens conditioned on object geometry and task description, ensuring coherent grasp generation while
allowing fine-grained part-level editing. To facilitate evaluation, we construct a dexterous grasp
dataset that comprises 65K grasping instances and 260K richly annotated descriptions covering 11
tasks. Comprehensive experiments demonstrate that our method achieves the state-of-the-art
performance. Project page is available at https://binghui-z.github.io/MaskDexGrasp/.

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/1219 - MaskDexGrasp - Generative Masked Modeling for Part-Aware Dexterous Grasp Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zuo, Binghui, Zhou, Lin, Xu, Haoxuan, Yan, Jianan, Yu, Zhipeng, Liu, Zekai, Wang, Yangang

