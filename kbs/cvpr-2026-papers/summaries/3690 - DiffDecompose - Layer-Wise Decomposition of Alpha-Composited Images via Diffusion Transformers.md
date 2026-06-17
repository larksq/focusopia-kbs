---
doc_type: short
full_text: sources/3690 - DiffDecompose - Layer-Wise Decomposition of Alpha-Composited Images via Diffusion Transformers.md
---

# 3690. DiffDecompose: Layer-Wise Decomposition of Alpha-Composited Images via Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiffDecompose: Layer-Wise Decomposition of Alpha-Composited Images via Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_DiffDecompose_Layer-Wise_Decomposition_of_Alpha-Composited_Images_via_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_DiffDecompose_Layer-Wise_Decomposition_of_Alpha-Composited_Images_via_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have recently motivated great success in many generation tasks like object removal.
Nevertheless, existing image decomposition methods struggle to disentangle semi-transparent or
transparent layer occlusions due to mask prior dependencies, static object assumptions, and the lack
of datasets. In this paper, we delve into a novel task: Layer-Wise Decomposition of Alpha-Composited
Images, aiming to recover constituent layers from single overlapped images under the condition of
semi-transparent/transparent alpha layer non-linear occlusion. To address challenges in layer
ambiguity, generalization, and data scarcity, we first introduce AlphaBlend, the first large-scale
and high-quality dataset for transparent and semi-transparent layer decomposition, containing six
subtasks with different characteristics (e.g., translucent flare removal, semi-transparent cell
decomposition, glassware decomposition). Building on this dataset, we present DiffDecompose, a
diffusion Transformer-based framework that learns the posterior over possible layer decompositions
conditioned on the input image, semantic prompts, and blending type. Rather than regressing alpha
mattes directly, DiffDecompose performs In-Context Decomposition, enabling the model to predict one
or multiple layers without per-layer supervision, and introduces Layer Position Encoding Cloning to
maintain pixel-level correspondence across layers. Extensive experiments on the proposed AlphaBlend
dataset and public LOGO dataset verify the effectiveness of DiffDecompose. Code will be publicly
available at https://github.com/Wangzt1121/DiffDecompose.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3690 - DiffDecompose - Layer-Wise Decomposition of Alpha-Composited Images via Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zitong, Zhao, Hang, Zhou, Qianyu, Lu, Xuequan, Li, Xiangtai, Yang, Hao, Yang, Bo, Song, Yiren

