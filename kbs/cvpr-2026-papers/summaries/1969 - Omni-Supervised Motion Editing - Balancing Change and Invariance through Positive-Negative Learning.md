---
doc_type: short
full_text: sources/1969 - Omni-Supervised Motion Editing - Balancing Change and Invariance through Positive-Negative Learning.md
---

# 1969. Omni-Supervised Motion Editing: Balancing Change and Invariance through Positive-Negative Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Omni-Supervised Motion Editing: Balancing Change and Invariance through Positive-Negative Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Omni-Supervised_Motion_Editing_Balancing_Change_and_Invariance_through_Positive-Negative_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Omni-Supervised_Motion_Editing_Balancing_Change_and_Invariance_through_Positive-Negative_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-based human motion editing aims to modify existing motion sequences according to natural
language instructions while maintaining the consistency of the original motion. Existing
diffusion-based approaches often rely on heuristic similarity cues or coarse global conditioning,
leading to motion distortion and suboptimal semantic alignment. The key challenge lies in balancing
change (i.e. precisely editing target regions) and invariance (i.e. preserving unedited parts). To
handle such challenge, we propose an Omni-Supervised Positive-Negative Learning framework, named
OmniME. Our method integrates three complementary components: (1) retrospective feature supervision
that enforces coarse-to-fine consistency across transformer layers, (2) motion preservation
mechanism that focuses on subtle variations accoding to the source-target similarity, and (3)
triplet-based semantic alignment that strengthens text-motion correspondence. Together, these
components form a unified supervision paradigm that balances change and invariance. Extensive
experiments on the MotionFix and STANCE Adjustment datasets demonstrate that OmniME achieves
state-of-the-art performance in editing alignment, validating the effectiveness of our unified
learning framework. Our source codes and models have been released at: https://github.com/
rocket-ycyer/OmniME.git

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/1969 - Omni-Supervised Motion Editing - Balancing Change and Invariance through Positive-Negative Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Zhenwu, Gong, Jingyu, Wang, Peiwei, Wang, Xingzan, Qian, Tianwen, Li, Wenxi, Fang, Yuan, Xie, Jiao, Ma, Lizhuang, Lin, Shaohui

