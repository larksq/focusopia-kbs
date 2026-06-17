---
doc_type: short
full_text: sources/3687 - Learning to Track Instance from Single Nature Language Description.md
---

# 3687. Learning to Track Instance from Single Nature Language Description

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Track Instance from Single Nature Language Description
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Learning_to_Track_Instance_from_Single_Nature_Language_Description_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Learning_to_Track_Instance_from_Single_Nature_Language_Description_CVPR_2026_paper.pdf

## Abstract-backed summary

How to achieve vision-language (VL) tracking using natural language descriptions from a video
sequence without relying on any bounding-box ground truth? In this work, we achieve this goal by
tackling self-supervised VL tracking, which aims to evaluate tracking capabilities guided by natural
language descriptions. We introduce \tracker, a novel self-supervised VL tracker that is capable of
tracking any referred object by a language description. Unlike traditional methods that equally fuse
all language and visual tokens, we propose an efficient Dynamic Token Aggregation Module, which
treats each visual token unequally. The module consists of three main steps: i) Based on an anchor
token, it selects multiple important target tokens from the template frame. ii) The selected target
tokens are merged according to their attention scores and aggregated into the language tokens,
thereby eliminating redundant visual token noise and enhancing semantic alignment. iii) Finally, the
fused language tokens serve as guiding signals to extract potential target tokens from the search
frame and propagate them to subsequent frames, enhancing temporal prompts and encouraging the
tracker to autonomously learn instance tracking from unlabeled videos. This new modeling approach
enables the effective self-supervised learning of language-guided tracking representations without
the need for large-scale bounding box annotations. Extensive experiments on VL tracking benchmarks
show that \tracker surpasses SOTA self-supervised methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/3687 - Learning to Track Instance from Single Nature Language Description]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Yaozong, Zhong, Bineng, Liang, Qihua, Zeng, Shuimu, Xia, Haiying, Song, Shuxiang

