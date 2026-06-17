---
doc_type: short
full_text: sources/1045 - MultiShotMaster - A Controllable Multi-Shot Video Generation Framework.md
---

# 1045. MultiShotMaster: A Controllable Multi-Shot Video Generation Framework

**Source type:** CVPR 2026 accepted paper
**Paper title:** MultiShotMaster: A Controllable Multi-Shot Video Generation Framework
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_MultiShotMaster_A_Controllable_Multi-Shot_Video_Generation_Framework_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_MultiShotMaster_A_Controllable_Multi-Shot_Video_Generation_Framework_CVPR_2026_paper.pdf

## Abstract-backed summary

Current video generation techniques excel at single-shot clips but struggle to produce narrative
multi-shot videos, which require flexible shot arrangement, coherent narrative, and controllability
beyond text prompts. To tackle these challenges, we propose MultiShotMaster, a framework for highly
controllable multi-shot video generation. We extend a pretrained single-shot model by integrating
two novel variants of RoPE. First, we introduce Multi-Shot Narrative RoPE, which applies explicit
phase shift at shot transitions, enabling flexible shot arrangement while preserving the temporal
narrative order. Second, we design Spatiotemporal Position-Aware RoPE to incorporate reference
tokens and grounding signals, enabling spatiotemporal-grounded reference injection. In addition, to
overcome data scarcity, we establish an automated data annotation pipeline to extract multi-shot
videos, captions, cross-shot grounding signals and reference images. Our framework leverages the
intrinsic architectural properties to support multi-shot video generation, featuring text-driven
inter-shot consistency, customized subject with motion control, and background-driven customized
scene. Both shot count and duration are flexibly configurable. Extensive experiments demonstrate the
superior performance and outstanding controllability of our framework.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1045 - MultiShotMaster - A Controllable Multi-Shot Video Generation Framework]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Qinghe, Shi, Xiaoyu, Li, Baolu, Bian, Weikang, Liu, Quande, Lu, Huchuan, Wang, Xintao, Wan, Pengfei, Gai, Kun, Jia, Xu

