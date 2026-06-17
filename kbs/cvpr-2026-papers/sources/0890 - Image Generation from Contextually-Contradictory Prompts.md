---
doc_type: source
venue: CVPR 2026
paper_index: 890
---

# 0890. Image Generation from Contextually-Contradictory Prompts

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huberman_Image_Generation_from_Contextually-Contradictory_Prompts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huberman_Image_Generation_from_Contextually-Contradictory_Prompts_CVPR_2026_paper.pdf
- Authors: Huberman, Saar, Patashnik, Or, Dahary, Omer, Mokady, Ron, Cohen-Or, Daniel
- Local PDF: not downloaded

## Linked summary

- [[summaries/0890 - Image Generation from Contextually-Contradictory Prompts]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Text-to-image diffusion models excel at generating high-quality, diverse images from natural
language prompts. However, they often fail to produce semantically accurate results when the prompt
contains concept combinations that contradict their learned priors. We define this failure mode as
contextual contradiction, where one concept implicitly negates another due to entangled associations
learned during training. To address this, we propose a stage-aware prompt decomposition framework
that guides the denoising process using a sequence of proxy prompts. Each proxy prompt is
constructed to match the semantic content expected to emerge at a specific stage of denoising, while
ensuring contextual coherence. To construct these proxy prompts, we leverage a large language model
(LLM) to analyze the target prompt, identify contradictions, and generate alternative expressions
that preserve the original intent while resolving contextual conflicts. By aligning prompt
information with the denoising progression, our method enables fine-grained semantic control and
accurate image generation in the presence of contextual contradictions. Experiments across a variety
of challenging prompts show substantial improvements in alignment to the textual prompt.

