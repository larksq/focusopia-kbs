---
doc_type: short
full_text: sources/1323 - ViHOI - Human-Object Interaction Synthesis with Visual Priors.md
---

# 1323. ViHOI: Human-Object Interaction Synthesis with Visual Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** ViHOI: Human-Object Interaction Synthesis with Visual Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_ViHOI_Human-Object_Interaction_Synthesis_with_Visual_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_ViHOI_Human-Object_Interaction_Synthesis_with_Visual_Priors_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating realistic and physically plausible 3D Human-Object Interactions (HOI) remains a key
challenge in motion generation. One primary reason is that describing these physical constraints
with words alone is difficult. To address this limitation, we propose a new paradigm: extracting
rich interaction priors from easily accessible 2D images. Specifically, we introduce ViHOI, a novel
framework that enables diffusion-based generative models to leverage rich, task-specific priors from
2D images to enhance generation quality. We utilize a large Vision-Language Model (VLM) as a
powerful prior-extraction engine and adopt a layer-decoupled strategy to obtain visual and textual
priors. Concurrently, we design a Q-Former-based adapter that compresses the VLM's high-dimensional
features into compact prior tokens, which significantly facilitates the conditional training of our
diffusion model. Our framework is trained on motion-rendered images from the dataset to ensure
strict semantic alignment between visual inputs and motion sequences. During inference, it leverages
reference images synthesized by a text-to-image generation model to improve generalization to unseen
objects and interaction categories. Experimental results demonstrate that ViHOI achieves
state-of-the-art performance, outperforming existing methods across multiple benchmarks and
demonstrating superior generalization. The code for this work will be released at
https//github.com/MPI-Lab/ViHOI.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1323 - ViHOI - Human-Object Interaction Synthesis with Visual Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Songjin, Zhong, Linjie, Guo, Ling, Ding, Changxing

