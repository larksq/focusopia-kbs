---
doc_type: short
full_text: sources/0139 - MultiAnimate - Pose-Guided Image Animation Made Extensible.md
---

# 0139. MultiAnimate: Pose-Guided Image Animation Made Extensible

**Source type:** CVPR 2026 accepted paper
**Paper title:** MultiAnimate: Pose-Guided Image Animation Made Extensible
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_MultiAnimate_Pose-Guided_Image_Animation_Made_Extensible_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_MultiAnimate_Pose-Guided_Image_Animation_Made_Extensible_CVPR_2026_paper.pdf

## Abstract-backed summary

Pose-guided human image animation aims to synthesize realistic videos of a reference character
driven by a sequence of poses. While diffusion-based methods have achieved remarkable success, most
existing approaches are limited to single-character animation. We observe that naively extending
these methods to multi-character scenarios often leads to identity confusion and implausible
occlusions between characters. To address these challenges, in this paper, we propose an extensible
multi-character image animation framework built upon modern Diffusion Transformers (DiTs) for video
generation. At its core, our framework introduces two novel components--Identifier Assigner and
Identifier Adapter--which collaboratively capture per-person positional cues and inter-person
spatial relationships. This mask-driven scheme, along with a scalable training strategy, not only
enhances flexibility but also enables generalization to scenarios with more characters than those
seen during training. Remarkably, trained on only a two-character dataset, our model generalizes to
multi-character animation while maintaining compatibility with single-character cases. Extensive
experiments demonstrate that our approach achieves state-of-the-art performance in multi-character
image animation, surpassing existing diffusion-based baselines. Codes will be released.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0139 - MultiAnimate - Pose-Guided Image Animation Made Extensible]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Yingcheng, Gong, Haowen, Yang, Chuanguang, An, Zhulin, Xu, Yongjun, Liu, Songhua

