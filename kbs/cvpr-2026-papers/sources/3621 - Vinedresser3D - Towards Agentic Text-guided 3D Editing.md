---
doc_type: source
venue: CVPR 2026
paper_index: 3621
---

# 3621. Vinedresser3D: Towards Agentic Text-guided 3D Editing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chi_Vinedresser3D_Towards_Agentic_Text-guided_3D_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chi_Vinedresser3D_Towards_Agentic_Text-guided_3D_Editing_CVPR_2026_paper.pdf
- Authors: Chi, Yankuan, Li, Xiang, Huang, Zixuan, Rehg, James Matthew
- Local PDF: not downloaded

## Linked summary

- [[summaries/3621 - Vinedresser3D - Towards Agentic Text-guided 3D Editing]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]

## Abstract

Text-guided 3D editing aims to modify existing 3D assets using natural-language instructions.
Current methods struggle to jointly understand complex prompts, automatically localize edits in 3D,
and preserve unedited content. We introduce Vinedresser3D, an agentic framework for high-quality
text-guided 3D editing that operates directly in the latent space of a native 3D generative model.
Given a 3D asset and an editing prompt, Vinedresser3D uses a multimodal large language model to
infer rich descriptions of the original asset, identify the parts to edit and the edit type
(addition, modification, deletion), and generate decomposed structural and appearance-level text
guidance. The agent then selects an informative view and applies an image editing model to obtain
visual guidance. Finally, an inversion-based rectified-flow inpainting pipeline with an interleaved
sampling module performs editing in the 3D latent space, enforcing prompt alignment while
maintaining 3D coherence and unedited regions. Experiments on diverse 3D edits demonstrate that
Vinedresser3D outperforms prior baselines in both automatic metrics and human preference studies,
while enabling precise, coherent, and mask-free 3D editing.

