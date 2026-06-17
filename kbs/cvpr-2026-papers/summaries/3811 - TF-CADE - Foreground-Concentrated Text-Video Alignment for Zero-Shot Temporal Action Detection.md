---
doc_type: short
full_text: sources/3811 - TF-CADE - Foreground-Concentrated Text-Video Alignment for Zero-Shot Temporal Action Detection.md
---

# 3811. TF-CADE: Foreground-Concentrated Text-Video Alignment for Zero-Shot Temporal Action Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** TF-CADE: Foreground-Concentrated Text-Video Alignment for Zero-Shot Temporal Action Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_TF-CADE_Foreground-Concentrated_Text-Video_Alignment_for_Zero-Shot_Temporal_Action_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_TF-CADE_Foreground-Concentrated_Text-Video_Alignment_for_Zero-Shot_Temporal_Action_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-Shot Temporal Action Detection (ZSTAD) aims to localize and recognize action instances from
unseen action categories in untrimmed videos. Although existing methods have shown effectiveness by
advancing architectural text-video alignment, they still struggle with capturing semantic
distinctions between action classes, resulting in text-irrelevant predictions.To address this issue,
we propose a Text-Foreground Concentrated Alignment for zero-shot temporal action DEtector (TF-CADE)
that explicitly aligns textual information with action-relevant foreground regions.Specifically, we
introduce Action Concentrate Aggregation (ACA), which extracts action concentrate scores to
aggregate temporally informative video segments into a foreground-weighted video embedding.This
foreground concentrated alignment enhances the semantic consistency between text and video features
and improves inter-class discriminability.In addition, a Certainty-based Confidence Re-weighting
(CCR) strategy refines per-snippet confidence scores by leveraging foreground-aware similarity,
effectively suppressing irrelevant action classes during inference.Extensive evaluations show that
our TF-CADE not only achieves state-of-the-art performance under in-distribution settings but also
excels in cross-dataset generalization to unseen action classes.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/temporal-action-detection|Temporal Action Detection]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3811 - TF-CADE - Foreground-Concentrated Text-Video Alignment for Zero-Shot Temporal Action Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Yearang, Kim, Ho-Joong, Lee, Seong-Whan

