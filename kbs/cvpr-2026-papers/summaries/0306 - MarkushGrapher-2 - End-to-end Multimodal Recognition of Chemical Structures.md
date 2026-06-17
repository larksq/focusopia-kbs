---
doc_type: short
full_text: sources/0306 - MarkushGrapher-2 - End-to-end Multimodal Recognition of Chemical Structures.md
---

# 0306. MarkushGrapher-2: End-to-end Multimodal Recognition of Chemical Structures

**Source type:** CVPR 2026 accepted paper
**Paper title:** MarkushGrapher-2: End-to-end Multimodal Recognition of Chemical Structures
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Strohmeyer_MarkushGrapher-2_End-to-end_Multimodal_Recognition_of_Chemical_Structures_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Strohmeyer_MarkushGrapher-2_End-to-end_Multimodal_Recognition_of_Chemical_Structures_CVPR_2026_paper.pdf

## Abstract-backed summary

Automatically extracting chemical structures from documents is essential for the large-scale
analysis of the literature in chemistry. Automatic pipelines have been developed to recognize
molecules represented either in figures or in text independently. However, methods for recognizing
chemical structures from multimodal descriptions (Markush structures) lag behind in precision and
cannot be used for automatic large-scale processing. In this work, we present MarkushGrapher-2, an
end-to-end approach for the multimodal recognition of chemical structures in documents. First, our
method employs a dedicated OCR model to extract text from chemical images. Second, the text, image,
and layout information are jointly encoded through a Vision-Text-Layout encoder and an Optical
Chemical Structure Recognition vision encoder. Finally, the resulting encodings are effectively
fused through a two-stage training strategy and used to auto-regressively generate a representation
of the Markush structure. To address the lack of training data, we introduce an automatic pipeline
for constructing a large-scale dataset of real-world Markush structures. In addition, we present
IP5-M, a large manually-annotated benchmark of real-world Markush structures, designed to advance
research on this challenging task. Extensive experiments show that our approach substantially
outperforms state-of-the-art models in multimodal Markush structure recognition, while maintaining
strong performance in molecule structure recognition. Code, models, and datasets will be released
publicly.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0306 - MarkushGrapher-2 - End-to-end Multimodal Recognition of Chemical Structures]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Strohmeyer, Tim, Morin, Lucas, Meijer, Gerhard Ingmar, Weber, Valery, Nassar, Ahmed, Staar, Peter

