---
doc_type: short
full_text: sources/0910 - Towards Generalized Representations for Low-Light Understanding - When Signal Constancy Meets Semantic Enrichment.md
---

# 0910. Towards Generalized Representations for Low-Light Understanding: When Signal Constancy Meets Semantic Enrichment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Generalized Representations for Low-Light Understanding: When Signal Constancy Meets Semantic Enrichment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Towards_Generalized_Representations_for_Low-Light_Understanding_When_Signal_Constancy_Meets_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Towards_Generalized_Representations_for_Low-Light_Understanding_When_Signal_Constancy_Meets_CVPR_2026_paper.pdf

## Abstract-backed summary

Low-light degradation hampers machine understanding at night. Existing methods either overfit
labeled data (paired supervision) or specific distributions (unpaired supervision), resulting in
poor generalization under unseen degradations. In this paper, we propose UniPrior, a unified
prior-based low-light adaptation framework that integrates the general semantic prior embedded in
vision foundation models (VFMs) with illumination-invariant priors, to capture both stable and
changing semantics under varied low-light degradation without any real low-light training data. In
detail, the illumination-invariant prior is used as an auxiliary input, and a parallel decoder
reconstructs it as a regularization target, enforcing representation consistency and reducing
feature drift. Such signal constancy enables us to build a VFM-aligned semantic space via a
contrastive training strategy guided by VFM self-correlation maps, enriching features with
high-level cues, thereby improving adaptation to diverse low-light conditions. Beyond high-level
features, we also give a joint consideration of such unified prior and low-level signal space
through our machine-oriented enhancement scheme. We extend the signal prior to handle overexposure
and inject VFM-guided semantic cues into the enhancement process via a CLIP-based loss. This
coupling of semantic alignment and pixel correction enables sample-adaptive optimization to improve
performance. Extensive experiments on multiple low-light tasks demonstrate our method's superiority
and practical utility.

## Key concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/thermal-imaging|Thermal Imaging]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0910 - Towards Generalized Representations for Low-Light Understanding - When Signal Constancy Meets Semantic Enrichment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yifan, Huang, Haofeng, Yang, Wenhan, Liu, Jiaying

