---
doc_type: short
full_text: sources/0726 - Mitigating Instance Entanglement in Instance-Dependent Partial Label Learning.md
---

# 0726. Mitigating Instance Entanglement in Instance-Dependent Partial Label Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mitigating Instance Entanglement in Instance-Dependent Partial Label Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Mitigating_Instance_Entanglement_in_Instance-Dependent_Partial_Label_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Mitigating_Instance_Entanglement_in_Instance-Dependent_Partial_Label_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Partial label learning is a prominent weakly supervised classification task, where each training
instance is ambiguously labeled with a set of candidate labels. In real-world scenarios, candidate
labels are often influenced by instance features, leading to the emergence of instance-dependent PLL
(ID-PLL), a setting that more accurately reflects this relationship. A significant challenge in
ID-PLL is instance entanglement, where instances from similar classes share overlapping features and
candidate labels, resulting in increased class confusion. To address this issue, we propose a novel
Class-specific Augmentation based Disentanglement (CAD) framework, which tackles instance
entanglement by both intra- and inter-class regulations. For intra-class regulation, CAD amplifies
class-specific features to generate class-wise augmentations and aligns same-class augmentations
across instances. For inter-class regulation, CAD introduces a weighted penalty loss function that
applies stronger penalties to more ambiguous labels, encouraging larger inter-class distances. By
jointly applying intra- and inter-class regulations, CAD improves the clarity of class boundaries
and reduces class confusion caused by entanglement. Extensive experimental results demonstrate the
effectiveness of CAD in mitigating the entanglement problem and enhancing ID-PLL performance. The
code is available at https://github.com/RyanZhaoIc/CAD.git.

## Key concepts

- [[concepts/cad-modeling|CAD Modeling]]
- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/0726 - Mitigating Instance Entanglement in Instance-Dependent Partial Label Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Rui, Shi, Bin, Sun, Kai, Dong, Bo

