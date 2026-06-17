---
doc_type: short
full_text: sources/2833 - PhotoFramer - Multi-modal Image Composition Instruction.md
---

# 2833. PhotoFramer: Multi-modal Image Composition Instruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhotoFramer: Multi-modal Image Composition Instruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/You_PhotoFramer_Multi-modal_Image_Composition_Instruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/You_PhotoFramer_Multi-modal_Image_Composition_Instruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Composition matters during the photo-taking process, yet many casual users struggle to frame
well-composed images. To provide composition guidance, we introduce PhotoFramer, a multi-modal
composition instruction framework. Given a poorly composed image, PhotoFramer first describes how to
improve the composition in natural language and then generates a well-composed example image. To
train such a model, we curate a large-scale dataset. Inspired by how humans take photos, we organize
composition guidance into a hierarchy of sub-tasks: shift, zoom-in, and view-change tasks. Shift and
zoom-in data are sampled from existing cropping datasets, while view-change data are obtained via a
two-stage pipeline. First, we sample pairs with varying viewpoints from multi-view datasets, and
train a degradation model to transform well-composed photos into poorly composed ones. Second, we
apply this degradation model to expert-taken photos to synthesize poor images to form training
pairs. Using this dataset, we finetune a model that jointly processes and generates both text and
images, enabling actionable textual guidance with illustrative examples. Extensive experiments
demonstrate that textual instructions effectively steer image composition, and coupling them with
exemplars yields consistent improvements over exemplar-only baselines. PhotoFramer offers a
practical step toward composition assistants that make expert photographic priors accessible to
everyday users.

## Key concepts

- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2833 - PhotoFramer - Multi-modal Image Composition Instruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: You, Zhiyuan, Wang, Ke, Zhang, He, Cai, Xin, Gu, Jinjin, Xue, Tianfan, Dong, Chao, Zhang, Zhoutong

