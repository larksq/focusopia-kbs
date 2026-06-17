---
doc_type: short
full_text: sources/3850 - Fast-FoundationStereo - Real-Time Zero-Shot Stereo Matching.md
---

# 3850. Fast-FoundationStereo: Real-Time Zero-Shot Stereo Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fast-FoundationStereo: Real-Time Zero-Shot Stereo Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wen_Fast-FoundationStereo_Real-Time_Zero-Shot_Stereo_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wen_Fast-FoundationStereo_Real-Time_Zero-Shot_Stereo_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Stereo foundation models achieve strong zero-shotgeneralization but remain computationally
prohibitive forreal-time applications. Efficient stereo architectures, on the other hand,
sacrificerobustness for speed and require costly per-domain fine-tuning.To bridge this gap, we
present Fast-FoundationStereo, a family of architectures that achieve, for the first time, strong
zero-shot generalization at real-time frame rate. We employ a divide-and-conquer acceleration
strategy with three components: (1) knowledge distillation to compress the hybrid backbone into a
single efficient student; (2) blockwise neural architecture search for automatically discovering
optimal cost filtering designs under latency budgets, reducing search complexity exponentially; and
(3) structured pruning for eliminating redundancy in the iterative refinement module. Furthermore,
we introduce an automatic pseudo-labeling pipeline used to curate 1.4M in-the-wild stereo pairs to
supplement synthetic training data and facilitate knowledge distillation. The resulting model can
run over 10x faster than FoundationStereo while closely matching its zero-shot accuracy, thus
establishing a new state-of-the-art among real-time methods. Project page:
https://nvlabs.github.io/Fast-FoundationStereo

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3850 - Fast-FoundationStereo - Real-Time Zero-Shot Stereo Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wen, Bowen, Dewan, Shaurya, Birchfield, Stan

