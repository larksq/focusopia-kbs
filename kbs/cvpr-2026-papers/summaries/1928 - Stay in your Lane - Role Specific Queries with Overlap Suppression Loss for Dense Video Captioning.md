---
doc_type: short
full_text: sources/1928 - Stay in your Lane - Role Specific Queries with Overlap Suppression Loss for Dense Video Captioning.md
---

# 1928. Stay in your Lane: Role Specific Queries with Overlap Suppression Loss for Dense Video Captioning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stay in your Lane: Role Specific Queries with Overlap Suppression Loss for Dense Video Captioning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Baek_Stay_in_your_Lane_Role_Specific_Queries_with_Overlap_Suppression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Baek_Stay_in_your_Lane_Role_Specific_Queries_with_Overlap_Suppression_CVPR_2026_paper.pdf

## Abstract-backed summary

Dense Video Captioning (DVC) is a challenging multimodal task that involves temporally localizing
multiple events within a video and describing them with natural language. While query-based
frameworks enable the simultaneous, end-to-end processing of localization and captioning, their
reliance on shared queries often leads to significant multi-task interference between the two tasks,
as well as temporal redundancy in localization. In this paper, we propose utilizing role-specific
queries that separate localization and captioning into independent components, allowing each to
exclusively learn its role. We then employ contrastive alignment to enforce semantic consistency
between the corresponding outputs, ensuring coherent behavior across the separated queries.
Furthermore, we design a novel suppression mechanism in which mutual temporal overlaps across
queries are penalized to tackle temporal redundancy, supervising the model to learn distinct,
non-overlapping event regions for more precise localization. Additionally, we introduce a
lightweight module that captures core event concepts to further enhance semantic richness in
captions through concept-level representations. We demonstrate the effectiveness of our method
through extensive experiments on major DVC benchmarks YouCook2 and ActivityNet Captions.

## Key concepts

- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1928 - Stay in your Lane - Role Specific Queries with Overlap Suppression Loss for Dense Video Captioning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Baek, Seung Hyup, Lee, Jimin, Lee, Hyeongkeun, Cho, Jae Won

