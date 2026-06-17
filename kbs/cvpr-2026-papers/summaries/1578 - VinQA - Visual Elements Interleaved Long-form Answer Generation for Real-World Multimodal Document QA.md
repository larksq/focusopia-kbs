---
doc_type: short
full_text: sources/1578 - VinQA - Visual Elements Interleaved Long-form Answer Generation for Real-World Multimodal Document QA.md
---

# 1578. VinQA: Visual Elements Interleaved Long-form Answer Generation for Real-World Multimodal Document QA

**Source type:** CVPR 2026 accepted paper
**Paper title:** VinQA: Visual Elements Interleaved Long-form Answer Generation for Real-World Multimodal Document QA
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jang_VinQA_Visual_Elements_Interleaved_Long-form_Answer_Generation_for_Real-World_Multimodal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jang_VinQA_Visual_Elements_Interleaved_Long-form_Answer_Generation_for_Real-World_Multimodal_CVPR_2026_paper.pdf

## Abstract-backed summary

Real-world documents combine text with tables, charts, photographs, and diagrams arranged in diverse
layouts, yet existing research on multimodal large language models (MLLMs) for document QA
predominantly produces text-only responses, underutilizing these visual elements. We introduce
VinQA, a dataset designed for long-form answer generation where cited visual elements are explicitly
interleaved with their supporting text and grounded in relevant document pages. To support this
task, we study two encoding methods for feeding raw document page images into an MLLM, along with
their visual-element citation mechanisms: (1) Page Encoding, which directly encodes full-page images
with bounding boxes of visual elements and treats these boxed regions as citable units; and (2)
Modality Encoding, which parses each page to extract text and crop visual elements, encodes them
separately, and uses these cropped elements as citable units. In our experiments, we propose
M-GroSE, a multimodal evaluation framework extending GroUSE to assess such answers along four
dimensions: completeness, answer relevancy, faithfulness, and unanswerability. We additionally
report Visual Source F1 to directly measure visual citation accuracy. Although proprietary frontier
models still achieve the best overall scores on the VinQA test split, fine-tuning open Qwen2.5-VL
models on the VinQA training split substantially improves their performance and markedly narrows
this gap. Modality Encoding is initially more robust than Page Encoding for complex documents with
long text, many visual elements, and diverse visual citation requirements. After training on VinQA,
however, Page Encoding reaches a comparable performance level, showing that it can compete
effectively even without the explicit parsing used in Modality Encoding. Finally, Visual G-Eval, an
MLLM-based judge, confirms that fine-tuned models insert visual elements at semantically appropriate
positions with faithful supporting text.

## Key concepts

- [[concepts/document-intelligence|Document Intelligence]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1578 - VinQA - Visual Elements Interleaved Long-form Answer Generation for Real-World Multimodal Document QA]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jang, Young Rok, Kong, Hyesoo, An, Kyunghwan, Huh, Jae Sub, KIM, Gyeonghun, Choi, Stanley Jungkyu

