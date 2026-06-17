---
doc_type: short
full_text: sources/3277 - GIFT - Global Irreplaceability Frame Targeting for Efficient Video Understanding.md
---

# 3277. GIFT: Global Irreplaceability Frame Targeting for Efficient Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** GIFT: Global Irreplaceability Frame Targeting for Efficient Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_GIFT_Global_Irreplaceability_Frame_Targeting_for_Efficient_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_GIFT_Global_Irreplaceability_Frame_Targeting_for_Efficient_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Large Language Models (VLMs) have achieved remarkable success in video understanding, but the
significant computational cost from processing dense frames severely limits their practical
application. Existing methods alleviate this by selecting keyframes, but their greedy
decision-making, combined with a decoupled evaluation of relevance and diversity, often falls into
local optima and results in erroneously selecting irrelevant noise frames. To address these
challenges, we propose GIFT: Global Irreplaceability Frame Targeting, a novel training-free
framework that selects frames by assessing their intrinsic irreplaceability. Specifically, we first
introduce Directed Diversity to quantify a frame's uniqueness conditioned on relevance, which allows
us to formulate a unified irreplaceability score. Subsequently, our Budget-Aware Refinement strategy
employs a adaptive iterative process that first secures a core set of frames with the highest
irreplaceability, and then shifts its priority to building crucial temporal context around these
selections as the budget expands. Extensive experiments demonstrate that GIFT achieves a maximum
average improvement of 12.5% across long-form video benchmarks on LLaVA-Video-7B compared to uniform
sampling. Code will be released soon.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3277 - GIFT - Global Irreplaceability Frame Targeting for Efficient Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Junpeng, Zhou, Sashuai, Li, Guanghao, Gao, Xin, Cao, Yue, Zeng, Hengyu, Yan, Yuxiang, Wang, Zhibin, Song, Jun, Zheng, Bo, Zhang, Shanghang, Pu, Jian

