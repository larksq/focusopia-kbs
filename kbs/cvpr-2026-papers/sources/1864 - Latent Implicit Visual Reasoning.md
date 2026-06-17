---
doc_type: source
venue: CVPR 2026
paper_index: 1864
---

# 1864. Latent Implicit Visual Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Latent_Implicit_Visual_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Latent_Implicit_Visual_Reasoning_CVPR_2026_paper.pdf
- Authors: Li, Kelvin, Shang, Chuyi, Karlinsky, Leonid, Feris, Rogerio, Darrell, Trevor, Herzig, Roei
- Local PDF: not downloaded

## Linked summary

- [[summaries/1864 - Latent Implicit Visual Reasoning]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Abstract

While Large Multimodal Models (LMMs) have made significant progress, they remain largely
text-centric, relying on language as their core reasoning modality. As a result, they are limited in
their ability to handle reasoning tasks that are predominantly visual. Recent approaches have sought
to address this by supervising intermediate visual steps with helper images, depth maps, or image
crops. However, these strategies impose restrictive priors on what "useful" visual abstractions look
like, add heavy annotation costs, and struggle to generalize across tasks. To address this critical
limitation, we propose a task-agnostic mechanism that trains LMMs to discover and use visual
reasoning tokens without explicit supervision. These tokens attend globally and re-encode the image
in a task-adaptive way, enabling the model to extract relevant visual information without
hand-crafted supervision. Our approach outperforms direct fine-tuning and achieves state-of-the-art
results on a diverse range of vision-centric tasks -- including those where intermediate
abstractions are hard to specify -- while also generalizing to multi-task instruction tuning.

