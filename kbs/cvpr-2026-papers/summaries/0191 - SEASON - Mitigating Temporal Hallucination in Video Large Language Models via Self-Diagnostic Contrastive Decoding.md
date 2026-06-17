---
doc_type: short
full_text: sources/0191 - SEASON - Mitigating Temporal Hallucination in Video Large Language Models via Self-Diagnostic Contrastive Decoding.md
---

# 0191. SEASON: Mitigating Temporal Hallucination in Video Large Language Models via Self-Diagnostic Contrastive Decoding

**Source type:** CVPR 2026 accepted paper
**Paper title:** SEASON: Mitigating Temporal Hallucination in Video Large Language Models via Self-Diagnostic Contrastive Decoding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_SEASON_Mitigating_Temporal_Hallucination_in_Video_Large_Language_Models_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_SEASON_Mitigating_Temporal_Hallucination_in_Video_Large_Language_Models_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Large Language Models (VideoLLMs) have shown remarkable progress in video understanding.
However, these models still struggle to effectively perceive and exploit rich temporal information
in videos when responding to user queries. Therefore, they often generate descriptions of events
that are temporal inconsistent or causally implausible, causing severe hallucination issues. While
most prior studies have focused on spatial hallucinations (e.g. object mismatches), temporal
reasoning in video understanding remains relatively underexplored. To address this issue, we propose
Self-Diagnostic Contrastive Decoding (SEASON), a training-free method that adaptively enhances
temporal and spatial faithfulness for each output token. It achieves this by dynamically diagnosing
each token's hallucination tendency and applying adaptive contrastive decoding against its
corresponding temporal and spatial negatives. Extensive experiments demonstrate that SEASON
outperforms all existing training-free hallucination mitigation approaches on three hallucination
examination benchmarks, while further improves VideoLLMs across four general video understanding
benchmarks. Our project page: https://chriswu018.github.io/season/

## Key concepts

- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Source note

- [[sources/0191 - SEASON - Mitigating Temporal Hallucination in Video Large Language Models via Self-Diagnostic Contrastive Decoding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Chang-Hsun, Chang, Kai-Po, Sheng, Yu-Yang, Chung, Hung-Kai, Wang, Kuei-Chun, Wang, Yu-Chiang Frank

