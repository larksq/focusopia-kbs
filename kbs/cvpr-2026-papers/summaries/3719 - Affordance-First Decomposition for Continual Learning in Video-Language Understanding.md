---
doc_type: short
full_text: sources/3719 - Affordance-First Decomposition for Continual Learning in Video-Language Understanding.md
---

# 3719. Affordance-First Decomposition for Continual Learning in Video-Language Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Affordance-First Decomposition for Continual Learning in Video-Language Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/xu_Affordance-First_Decomposition_for_Continual_Learning_in_Video-Language_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/xu_Affordance-First_Decomposition_for_Continual_Learning_in_Video-Language_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Continual learning for video--language understanding is increasingly important as models face
non-stationary data, domains, and query styles, yet prevailing solutions blur what should stay
stable versus what should adapt, rely on static routing/capacity, or require replaying past videos.
We aim to explicitly specify where stability lives and where plasticity should be focused under
realistic memory and privacy constraints. We introduce Affordance-First Decomposition (AFD): videos
are mapped to slowly varying affordance tokens that form a shared, time-aligned substrate, while a
lightweight, query-routed, conflict-aware scheduler concentrates adaptation and grows capacity only
when needed. The substrate is stabilized via weak alignment and teacher consistency, and training
uses question-only replay. AFD achieves state-of-the-art across protocols: 51.6% average accuracy
with -1.8% forgetting on domain-incremental VideoQA, ViLCo R@1@0.5 of 29.6% (MQ) and 20.7% (NLQ)
with 18.4% stAP@0.25 (VQ), and 39.5% accuracy with -1.6% forgetting on time-incremental iVQA.
Overall, AFD offers an explicit, interpretable split between a stable interaction-centered substrate
and targeted adaptation.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Source note

- [[sources/3719 - Affordance-First Decomposition for Continual Learning in Video-Language Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: xu, Mengzhu, Liu, Hanzhi, Peng, Ningkang, Chen, Qianyu, Xiao, Canran

