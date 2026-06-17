---
doc_type: short
full_text: sources/3300 - AR2-4FV - Anchored Referring and Re-identification for Long-Term Grounding in Fixed-View Videos.md
---

# 3300. AR2-4FV: Anchored Referring and Re-identification for Long-Term Grounding in Fixed-View Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** AR2-4FV: Anchored Referring and Re-identification for Long-Term Grounding in Fixed-View Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_AR2-4FV_Anchored_Referring_and_Re-identification_for_Long-Term_Grounding_in_Fixed-View_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_AR2-4FV_Anchored_Referring_and_Re-identification_for_Long-Term_Grounding_in_Fixed-View_CVPR_2026_paper.pdf

## Abstract-backed summary

Long-term language-guided referring in fixed-view videos is challenging: the referent may be
occluded or leave the scene for long intervals and later re-enter, while framewise referring
pipelines drift as re-identification (ReID) becomes unreliable. AR2-4FV leverages background
stability for long-term referring. An offline Anchor Bank is distilled from static background
structures; at inference, the text query is aligned with this bank to produce an Anchor Map that
serves as persistent semantic memory when the referent is absent. An anchor-based re-entry prior
accelerates re-capture upon return, and a lightweight ReID-Gating mechanism maintains identity
continuity using displacement cues in the anchor frame. The system predicts per-frame bounding boxes
without assuming the target is visible in the first frame or explicitly modeling appearance
variations. AR2-4FV achieves +10.3% Re-Capture Rate (RCR) improvement and -24.2% Re-Capture Latency
(RCL) reduction over the best baseline, and ablation studies further confirm the benefits of the
Anchor Map, re-entry prior, and ReID-Gating.

## Key concepts

- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3300 - AR2-4FV - Anchored Referring and Re-identification for Long-Term Grounding in Fixed-View Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yan, Teng, Liu, Yihan, Chen, Jiongxu, Wang, Teng, Li, Jiaqi, Zhong, Bingzhuo

