---
doc_type: short
full_text: sources/3283 - EasyV2V - A High-quality Instruction-based Video Editing Framework.md
---

# 3283. EasyV2V: A High-quality Instruction-based Video Editing Framework

**Source type:** CVPR 2026 accepted paper
**Paper title:** EasyV2V: A High-quality Instruction-based Video Editing Framework
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mai_EasyV2V_A_High-quality_Instruction-based_Video_Editing_Framework_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mai_EasyV2V_A_High-quality_Instruction-based_Video_Editing_Framework_CVPR_2026_paper.pdf

## Abstract-backed summary

While image editing has advanced rapidly, video editing remains less explored, facing challenges in
consistency, control, and generalization.We study the design space of data, architecture, and
control, and introduce EasyV2V, a simple and effective framework for instruction-based video
editing. On the data side, we compose existing experts with fast inverses to build diverse video
pairs, lift image edit pairs into videos via single-frame supervision and pseudo pairs with shared
affine motion, mine dense-captioned clips for video pairs, and add transition supervision to teach
how edits unfold.On the model side, we observe that pretrained text-to-video models possess editing
capability, motivating a simplified design. Simple sequence concatenation for conditioning with
light LoRA fine-tuning suffices to train a strong model.For control, we unify spatiotemporal control
via a single mask mechanism and support optional reference images.Overall, EasyV2V works with
flexible inputs, e.g., video+text, video+mask+text, video+mask+reference+text, and achieves
state-of-the-art video editing results, surpassing concurrent and commercial systems.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/3283 - EasyV2V - A High-quality Instruction-based Video Editing Framework]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mai, Jinjie, Wang, Chaoyang, Qian, Gordon Guocheng, Menapace, Willi, Tulyakov, Sergey, Ghanem, Bernard, Wonka, Peter, Mirzaei, Ashkan

