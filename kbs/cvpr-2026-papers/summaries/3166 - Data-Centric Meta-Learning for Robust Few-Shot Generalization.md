---
doc_type: short
full_text: sources/3166 - Data-Centric Meta-Learning for Robust Few-Shot Generalization.md
---

# 3166. Data-Centric Meta-Learning for Robust Few-Shot Generalization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Data-Centric Meta-Learning for Robust Few-Shot Generalization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lim_Data-Centric_Meta-Learning_for_Robust_Few-Shot_Generalization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lim_Data-Centric_Meta-Learning_for_Robust_Few-Shot_Generalization_CVPR_2026_paper.pdf

## Abstract-backed summary

Few-shot learning aims to enable rapid adaptation to unseen tasks using limited data.
Optimization-based meta-learning addresses this challenge by acquiring shared prior knowledge across
diverse tasks. However, its effectiveness degrades in cross-domain scenarios where unseen tasks
differ significantly from training tasks. We identify this degradation as a failure to acquire
generalizable prior knowledge, which is fundamentally caused by gradient discrepancies--conflicting
update directions arising in the meta-training environment with diverse task distributions. To
achieve robust few-shot generalization, we propose Data-Centric Meta-Learning (DCML), a novel
framework that mitigates gradient discrepancies by aligning task-specific input distributions with
shared prior knowledge. DCML accomplishes this alignment through a meta-learnable visual prompt that
is integrated into the entire meta-learning process--unlike previous prompt-based methods restricted
solely to test-time adaptation. During meta-training, the prompt transforms each task's inputs to
induce more consistent gradients, thereby facilitating the learning of generalizable prior
knowledge. Leveraging this robust knowledge, DCML enables rapid and parameter-efficient test-time
adaptation by updating only the lightweight prompt and classifier while keeping the backbone
frozen.Extensive experiments demonstrate that DCML consistently outperforms baselines, particularly
in challenging few-shot cross-domain scenarios, establishing a data-centric perspective for robust
meta-learning.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/3166 - Data-Centric Meta-Learning for Robust Few-Shot Generalization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lim, Jongmin, Cha, Soobin, Park, Jaehun, Oh, Inho, Park, Minho, Kim, Kwangsu

