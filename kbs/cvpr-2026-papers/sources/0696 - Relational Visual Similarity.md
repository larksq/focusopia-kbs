---
doc_type: source
venue: CVPR 2026
paper_index: 696
---

# 0696. Relational Visual Similarity

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nguyen_Relational_Visual_Similarity_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nguyen_Relational_Visual_Similarity_CVPR_2026_paper.pdf
- Authors: Nguyen, Thao, Mo, Sicheng, Singh, Krishna Kumar, Wang, Yilin, Shi, Jing, Kolkin, Nicholas, Shechtman, Eli, Lee, Yong Jae, Li, Yuheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0696 - Relational Visual Similarity]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Humans do not just see attribute similarity -- we also see relational similarity. An apple is like a
peach because both are reddish fruit, but the Earth is also like a peach: its crust, mantle, and
core correspond to the peach's skin, flesh, and pit. This ability to perceive and recognize
relational similarity, is arguable by cognitive scientist to be what distinguishes humans from other
species. Yet, all widely used visual similarity metrics today (e.g., LPIPS, CLIP, DINO) focus solely
on perceptual attribute similarity and fail to capture the rich, often surprising relational
similarities that humans perceive. How can we go beyond the visible content of an image to capture
its relational properties? How can we bring images with the same relational logic closer together in
representation space? To answer these questions, we first formulate relational image similarity as a
measurable problem: two images are relationally similar when their internal relations or functions
among visual elements correspond, even if their visual attributes differ. We then curate 114k
image-caption dataset in which the captions are anonymized -- describing the underlying relational
logic of the scene rather than its surface content. Using this dataset, we finetune a
Vision-Language model to measure the relational similarity between images. This model serves as the
first step toward connecting images by their underlying relational structure rather than their
visible appearance. Our study shows that while relational similarity has a lot of real-world
applications, existing image similarity models fail to capture it -- revealing a critical gap in
visual computing.

