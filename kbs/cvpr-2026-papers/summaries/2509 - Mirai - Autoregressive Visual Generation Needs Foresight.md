---
doc_type: short
full_text: sources/2509 - Mirai - Autoregressive Visual Generation Needs Foresight.md
---

# 2509. Mirai: Autoregressive Visual Generation Needs Foresight

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mirai: Autoregressive Visual Generation Needs Foresight
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Mirai_Autoregressive_Visual_Generation_Needs_Foresight_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Mirai_Autoregressive_Visual_Generation_Needs_Foresight_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive (AR) visual generators model images as sequences of discrete tokens and are trained
with next token likelihood. This strict causality supervision optimizes each step only by its
immediate next token, which diminishes global coherence and slows convergence. We ask whether
foresight, training signals that originate from later tokens, can help AR visual generation. We
conduct a series of controlled diagnostics along the injection level, foresight layout, and
foresight source axes, unveiling a key insight: aligning foresight to AR models' internal
representation on the 2D image grids improves causality modeling.We formulate this insight with
Mirai (meaning "future" in Japanese), a general framework that injects future information into AR
training with no architecture change and no extra inference overhead: Mirai-E uses explicit
foresight from multiple future positions of unidirectional representations, whereas Mirai-I
leverages implicit foresight from matched bidirectional representations.Extensive experiments show
that Mirai significantly accelerates convergence and improves generation quality. For instance,
Mirai can speed up LlamaGen-B's convergence by up to 10xand reduce the generation FID from 5.34 to
4.34 on the ImageNet class-condition image generation benchmark.Our study highlights that visual
autoregressive models need foresight.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]

## Source note

- [[sources/2509 - Mirai - Autoregressive Visual Generation Needs Foresight]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Yonghao, Huang, Lang, Wang, Zerun, Li, Runyi, Yamasaki, Toshihiko

