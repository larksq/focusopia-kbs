---
doc_type: short
full_text: sources/0477 - M3Grounder - Mask-Based Multi-Span and Multi-Granular Grounding for Document QA.md
---

# 0477. M3Grounder: Mask-Based Multi-Span and Multi-Granular Grounding for Document QA

**Source type:** CVPR 2026 accepted paper
**Paper title:** M3Grounder: Mask-Based Multi-Span and Multi-Granular Grounding for Document QA
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Venna_M3Grounder_Mask-Based_Multi-Span_and_Multi-Granular_Grounding_for_Document_QA_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Venna_M3Grounder_Mask-Based_Multi-Span_and_Multi-Granular_Grounding_for_Document_QA_CVPR_2026_paper.pdf

## Abstract-backed summary

**Document QA** requires not only accurate answers but also identifying where each answer is
grounded on the page. Most models treat the task as text-only generation, while existing answer
grounding methods generate coarse bounding boxes that fail to capture curved text. We introduce
**M3Grounder, a hybrid vision-language and segmentation architecture that formulates document
grounding as pixel-level segmentation. It produces fine-grained evidence masks** refined by a
bleed-suppression loss to prevent spillover. M3Grounder autoregressively generates answer text
interleaved with [GROUND] tokens that link individual answer spans to their corresponding evidence
regions. Also, **M3Grounder grounds evidence hierarchically across phrase, line, and block levels**
using an enclosure loss that enforces spatial containment. We release **GroundingDocQA dataset (200K
documents, 2M multi-span and multi-granular QA pairs with pixel-level grounding masks)**, built
through a data engine that handles complex layouts, curved-text, and graphics-rich documents. We
also release **GroundingDocQA-Bench, a diverse and challenging human-verified benchmark**.
M3Grounder sets **a new state of the art in grounded DocVQA, advancing from coarse boxes to
hierarchical, fine-grained and contextually grounded evidence.**

## Key concepts

- [[concepts/document-intelligence|Document Intelligence]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0477 - M3Grounder - Mask-Based Multi-Span and Multi-Granular Grounding for Document QA]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Venna, Venkata Kesav, Gunda, Sai Madhusudan, Jinka, Jyothi Swaroopa, Rachakonda, Hrithik Sagar, Srinivasan, Anirudh, Sarvadevabhatla, Ravi Kiran

