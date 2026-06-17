---
doc_type: short
full_text: sources/3063 - CASR - A Robust Cyclic Framework for Arbitrary Large-Scale Super-Resolution with Distribution Alignment and Self-Similarity Awareness.md
---

# 3063. CASR: A Robust Cyclic Framework for Arbitrary Large-Scale Super-Resolution with Distribution Alignment and Self-Similarity Awareness

**Source type:** CVPR 2026 accepted paper
**Paper title:** CASR: A Robust Cyclic Framework for Arbitrary Large-Scale Super-Resolution with Distribution Alignment and Self-Similarity Awareness
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_CASR_A_Robust_Cyclic_Framework_for_Arbitrary_Large-Scale_Super-Resolution_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_CASR_A_Robust_Cyclic_Framework_for_Arbitrary_Large-Scale_Super-Resolution_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Arbitrary-Scale SR (ASISR) remains fundamentally limited by cross-scale distribution shift: once the
inference scale leaves the training range, noise, blur, and artifacts accumulate sharply. We revisit
this challenge from a cross-scale distribution transition perspective and propose CASR, a simple yet
highly efficient cyclic SR framework that reformulates ultra-magnification as a sequence of
in-distribution scale transitions. This design ensures stable inference at arbitrary scales while
requiring only a single model. CASR tackles two major bottlenecks: distribution drift across
iterations and patch-wise diffusion inconsistencies. The proposed SSAM module aligns structural
distributions via superpixel aggregation, preventing error accumulation, while SARM module restores
high-frequency textures by enforcing correlation-guided consistency and preserving self-similarity
structure through correlation alignment. Despite using only a single model, our approach
significantly reduces distribution drift, preserves long-range texture consistency, and achieves
superior generalization even at extreme magnification.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/3063 - CASR - A Robust Cyclic Framework for Arbitrary Large-Scale Super-Resolution with Distribution Alignment and Self-Similarity Awareness]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Wenhao, Zhao, Zhaoran, Lu, Peng, Li, Sheng, Qiao, Qian, Li, RuiDe

