---
doc_type: short
full_text: sources/0262 - InstAP - Instance-Aware Vision-Language Pre-Train for Spatial-Temporal Understanding.md
---

# 0262. InstAP: Instance-Aware Vision-Language Pre-Train for Spatial-Temporal Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** InstAP: Instance-Aware Vision-Language Pre-Train for Spatial-Temporal Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kumar_InstAP_Instance-Aware_Vision-Language_Pre-Train_for_Spatial-Temporal_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kumar_InstAP_Instance-Aware_Vision-Language_Pre-Train_for_Spatial-Temporal_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Current vision-language pre-training (VLP) paradigms excel at global scene understanding but
struggle with instance-level reasoning due to global-only supervision. We introduce InstAP, an
Instance-Aware Pre-training framework that jointly optimizes global vision-text alignment and
fine-grained, instance-level contrastive alignment by grounding textual mentions to specific
spatial-temporal regions. To support this, we present InstVL, a large-scale dataset (2 million
images, 50,000 videos) with dual-granularity annotations: holistic scene captions and dense,
grounded instance descriptions. On the InstVL benchmark, InstAP substantially outperforms existing
VLP models on instance-level retrieval, and also surpasses a strong VLP baseline trained on the
exact same data corpus, isolating the benefit of our instance-aware objective. Moreover,
instance-centric pre-training improves global understanding: InstAP achieves competitive zero-shot
performance on multiple video benchmarks, including MSR-VTT and DiDeMo. Qualitative visualizations
further show that InstAP localizes textual mentions to the correct instances, while global-only
models exhibit more diffuse, scene-level attention.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0262 - InstAP - Instance-Aware Vision-Language Pre-Train for Spatial-Temporal Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kumar, Ashutosh, Saini, Rajat, Pan, Jingjing, Erdogan, Mustafa, Zhang, Mingfang, Le Dem, Betty, Kobori, Norimasa, Kong, Quan

