---
doc_type: short
full_text: sources/2254 - DreamOmni2 - Multimodal Instruction-based Generation and Editing.md
---

# 2254. DreamOmni2: Multimodal Instruction-based Generation and Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** DreamOmni2: Multimodal Instruction-based Generation and Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_DreamOmni2_Multimodal_Instruction-based_Generation_and_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_DreamOmni2_Multimodal_Instruction-based_Generation_and_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in instruction-based image editing and subject-driven generation have garnered
significant attention, yet both tasks still face limitations in meeting practical user needs.
Instruction-based editing relies solely on language instructions, which often fail to capture
specific editing details, making reference images necessary. Meanwhile, subject-driven generation is
limited to combining concrete objects or people, overlooking broader, abstract concepts. To address
these challenges, we propose two novel tasks: multimodal instruction-based editing and generation.
These tasks support both text and image instructions and extend the scope to include both concrete
and abstract concepts, greatly enhancing their practical applications. We introduce DreamOmni2,
tackling two primary challenges: data creation and model framework design. Our data synthesis
pipeline consists of three steps: (1) using a feature mixing method to create extraction data for
both abstract and concrete concepts, (2) generating multimodal instruction-based editing training
data using the editing and extraction models, and (3) further applying the extraction model to
create training data for multimodal instruction-based editing. For the framework, to handle
multi-image input, we propose an index encoding and position encoding shift scheme, which helps the
model distinguish images and avoid pixel confusion. Additionally, we introduce joint training with
the VLM and our generation/editing model to better process complex instructions. In addition, we
have proposed comprehensive benchmarks for these two new tasks to drive their development.
Experiments show that DreamOmni2 achieved impressive results.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/subject-driven-generation|Subject-Driven Generation]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]

## Source note

- [[sources/2254 - DreamOmni2 - Multimodal Instruction-based Generation and Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Bin, peng, bohao, Zhang, Yuechen, Huang, Junjia, Liu, Jiyang, Li, Jingyao, Tan, Haoru, Wu, Sitong, Wang, Chengyao, Wang, Yitong, Yu, Bei, Jia, Jiaya

