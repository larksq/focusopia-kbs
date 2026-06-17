---
doc_type: short
full_text: sources/1905 - StructXLIP - Enhancing Vision-language Models with Multimodal Structural Cues.md
---

# 1905. StructXLIP: Enhancing Vision-language Models with Multimodal Structural Cues

**Source type:** CVPR 2026 accepted paper
**Paper title:** StructXLIP: Enhancing Vision-language Models with Multimodal Structural Cues
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ruan_StructXLIP_Enhancing_Vision-language_Models_with_Multimodal_Structural_Cues_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ruan_StructXLIP_Enhancing_Vision-language_Models_with_Multimodal_Structural_Cues_CVPR_2026_paper.pdf

## Abstract-backed summary

Edge-based representations are fundamental cues for visual understanding, a principle rooted in
early vision research and still central today. We extend this principle to vision-language
alignment, showing that isolating and aligning structural cues across modalities can greatly benefit
fine-tuning on long, detail-rich captions, with a specific focus on improving cross modal retrieval.
We introduce StructXLIP, a fine-tuning alignment paradigm that extracts edge maps (e.g., Canny),
treating them as proxies for the visual structure of an image, and filters the corresponding
captions to emphasize structural cues, making them "structure-centric". Fine-tuning augments the
standard alignment loss with three structure-centric losses: (i) aligning edge maps with structural
text, (ii) matching local edge regions to textual chunks, and (iii) connecting edge maps to color
images to prevent representation drift. From a theoretical standpoint, while standard CLIP maximizes
the mutual information between visual and textual embeddings, StructXLIP additionally maximizes the
mutual information between multimodal structural representations. This auxiliary optimization is
intrinsically harder, guiding the model toward more robust and semantically stable minima, enhancing
vision-language alignment. Beyond outperforming current competitors on cross-modal retrieval on both
general and specialized domains, our method serves as a general boosting recipe that can be
integrated into future approaches in a plug-and-play manner. Code and pretrained models are
available at: https://github.com/intelligolabs/StructXLIP.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1905 - StructXLIP - Enhancing Vision-language Models with Multimodal Structural Cues]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ruan, Zanxi, Gao, Songqun, Kong, Qiuyu, Wang, Yiming, Cristani, Marco

