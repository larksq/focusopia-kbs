---
doc_type: short
full_text: sources/0317 - CoIn - Coverage and Informativeness-Guided Token Reduction for Efficient Large Multimodal Models.md
---

# 0317. CoIn: Coverage and Informativeness-Guided Token Reduction for Efficient Large Multimodal Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** CoIn: Coverage and Informativeness-Guided Token Reduction for Efficient Large Multimodal Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Du_CoIn_Coverage_and_Informativeness-Guided_Token_Reduction_for_Efficient_Large_Multimodal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Du_CoIn_Coverage_and_Informativeness-Guided_Token_Reduction_for_Efficient_Large_Multimodal_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Multimodal Models (LMMs) have shown remarkable success in visual understanding tasks. LMMs
encode visual and textual inputs into tokens, which are then processed by Large Language Models
(LLMs). However, the large number of visual tokens poses a major bottleneck for inference efficiency
and memory usage. Reducing visual tokens is a promising training-free solution, but existing methods
remain limited. Importance-based approaches suffer from poor generalization, are incompatible with
kernel-level inference optimizations, and only consider information from a single modality.
Diversity-based strategies typically focus on pairwise token redundancy and treat all tokens as
equally important. Recent attempts to sequentially combine importance and diversity criteria still
fail to address the intrinsic drawbacks of their underlying metrics. To address these limitations,
we reformulate visual token reduction as an optimal subset selection problem jointly guided by two
complementary objectives: informativeness and coverage. Informativeness is quantified through
per-token intrinsic saliency and visual-textual alignment, while coverage is enforced via a
volume-based subset selection criterion that ensures global representativeness in the visual feature
space. This joint formulation effectively integrates visual saliency, cross-modal alignment, and
global coverage in an end-to-end token selection process, yielding a computationally efficient,
model-agnostic framework compatible with modern inference accelerators. Extensive experiments
demonstrate that CoIn substantially reduces computation and memory cost while maintaining strong
task performance.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/0317 - CoIn - Coverage and Informativeness-Guided Token Reduction for Efficient Large Multimodal Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Du, Chenxi, Deng, Yongheng, Liu, Jiani, Zhang, Yujia, Chen, Xi, Ren, Ju

