---
doc_type: short
full_text: sources/0553 - Gloria - Consistent Character Video Generation via Content Anchors.md
---

# 0553. Gloria: Consistent Character Video Generation via Content Anchors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Gloria: Consistent Character Video Generation via Content Anchors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Gloria_Consistent_Character_Video_Generation_via_Content_Anchors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Gloria_Consistent_Character_Video_Generation_via_Content_Anchors_CVPR_2026_paper.pdf

## Abstract-backed summary

Digital characters are central to modern media, yet generating character videos with long-duration,
consistent multi-view appearance and expressive identity remains challenging. Existing approaches
either provide insufficient context to preserve identity or leverage non-character-centric
information as the "memory", leading to suboptimal consistency.Recognizing that character video
generation inherently resembles an "outside-looking-in" scenario. In this work, we propose represent
the character's visual attributes through a compact set of anchor frames.This design provides stable
references for consistency, while reference-based video generation inherently faces challenges of
copy-pasting and multi-reference conflicts. To address these, we introduce two mechanisms: Superset
Content Anchoring, providing intra- and extra-training clip cues to prevent duplication, and RoPE as
Weak Condition, encoding positional offsets to distinguish multiple anchors.Furthermore, we
construct a scalable pipeline to extract these anchors from massive videos. Experiments show our
method generates high-quality character videos exceeding 10 minutes, and achieves expressive
identity and appearance consistency across views, surpassing existing methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0553 - Gloria - Consistent Character Video Generation via Content Anchors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yuhang, Zhang, Fan, Pi, Huaijin, Zeng, Ailing, Guo, Shuai, Xu, Guowei, Zhai, Wei, Cao, Yang, Zha, Zheng-Jun

