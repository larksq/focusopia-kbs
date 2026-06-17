---
doc_type: source
venue: CVPR 2026
paper_index: 649
---

# 0649. MMDIR: Multimodal Instruction-Driven Framework for Mixed-Degradation Document Image Restoration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MMDIR_Multimodal_Instruction-Driven_Framework_for_Mixed-Degradation_Document_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MMDIR_Multimodal_Instruction-Driven_Framework_for_Mixed-Degradation_Document_Image_Restoration_CVPR_2026_paper.pdf
- Authors: Li, Heng, Wang, Xingyuan, Fan, Yang, Zhang, Yunan, Wu, Xiangping, Chen, Qingcai
- Local PDF: not downloaded

## Linked summary

- [[summaries/0649 - MMDIR - Multimodal Instruction-Driven Framework for Mixed-Degradation Document Image Restoration]]

## Concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Restoring degraded document image is essential for both improving visual quality and optimizing
performance in downstream document analysis tasks. Although existing methods have demonstrated
substantial improvements in restoration outcomes, they primarily address single-type degradation
scenarios. Current approaches typically necessitate training multiple specialized models for
specific degradation types or rely on explicit prior knowledge of degradation patterns to guide the
training process. To overcome these limitations, we propose MMDIR, a multimodal instruction-driven
framework designed for document image restoration under mixed and uncertain degradation conditions.
By leveraging semantically structured instructions, MMDIR dynamically identifies present degradation
types (blur, shadow, text watermark, and seal), while enhancing degradation-aware representation
learning. Furthermore, we introduce a novel benchmark named MixedDoc comprising complex mixed
degradations, where each image contains randomized combinations of the aforementioned types. This
benchmark addresses a critical gap in existing datasets, which lack realistic multi-degradation
samples and often overlook common obstructions such as seals and text watermarks. The effectiveness
of our approach is thoroughly validated across both released public benchmarks and our newly
proposed dataset. The dataset is available at https://github.com/xiaomore/MMDIR.

