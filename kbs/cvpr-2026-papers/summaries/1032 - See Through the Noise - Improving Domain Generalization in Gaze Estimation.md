---
doc_type: short
full_text: sources/1032 - See Through the Noise - Improving Domain Generalization in Gaze Estimation.md
---

# 1032. See Through the Noise: Improving Domain Generalization in Gaze Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** See Through the Noise: Improving Domain Generalization in Gaze Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_See_Through_the_Noise_Improving_Domain_Generalization_in_Gaze_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_See_Through_the_Noise_Improving_Domain_Generalization_in_Gaze_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Generalizable gaze estimation methods have garnered increasing attention due to their critical
importance in real-world applications and have achieved significant progress. However, they often
overlook the effect of label noise, arising from the inherent difficulty of acquiring precise gaze
annotations, on model generalization performance. In this paper, we are the first to comprehensively
investigate the negative effects of label noise on generalization in gaze estimation. Further, we
propose a novel solution, called See-Through-Noise (SeeTN) framework, which improves generalization
from a novel perspective of mitigating label noise. Specifically, we propose to construct a semantic
embedding space via a prototype-based transformation to preserve a consistent topological structure
between gaze features and continuous labels. We then measure feature-label affinity consistency to
distinguish noisy from clean samples, and introduce a novel affinity regularization in the semantic
manifold to transfer gaze-related information from clean to noisy samples. Our proposed SeeTN
promotes semantic structure alignment and enforces domain-invariant gaze relationships, thereby
enhancing robustness against label noise. Extensive experiments demonstrate that our SeeTN
effectively mitigates the adverse impact of source-domain noise, leading to superior cross-domain
generalization without compromising the source-domain accuracy, and highlight the importance of
explicitly handling noise in generalized gaze estimation.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/egocentric-vision|Egocentric Vision]]

## Source note

- [[sources/1032 - See Through the Noise - Improving Domain Generalization in Gaze Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Yanming, Wang, Shijing, Huang, Yaping, Tian, Yi

