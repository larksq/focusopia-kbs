---
doc_type: short
full_text: sources/0848 - Towards Real-World Document Parsing via Realistic Scene Synthesis and Document-Aware Training.md
---

# 0848. Towards Real-World Document Parsing via Realistic Scene Synthesis and Document-Aware Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Real-World Document Parsing via Realistic Scene Synthesis and Document-Aware Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Towards_Real-World_Document_Parsing_via_Realistic_Scene_Synthesis_and_Document-Aware_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Towards_Real-World_Document_Parsing_via_Realistic_Scene_Synthesis_and_Document-Aware_CVPR_2026_paper.pdf

## Abstract-backed summary

Document parsing has recently advanced with multimodal large language models (MLLMs) that directly
map document images to structured outputs. Traditional cascaded pipelines depend on precise layout
analysis and often fail under casually captured or non-standard conditions. Although end-to-end
approaches mitigate this dependency, they still exhibit repetitive, hallucinated, and structurally
inconsistent predictions--primarily due to the scarcity of large-scale, high-quality full-page
(document-level) end-to-end parsing data and the lack of structure-aware training strategies. To
address these challenges, we propose a data-training co-design framework for robust end-to-end
document parsing. A Realistic Scene Synthesis strategy constructs large-scale, structurally diverse
full-page end-to-end supervision by composing layout templates with rich document elements, while a
Document-Aware Training Recipe introduces progressive learning and structure-token optimization to
enhance structural fidelity and decoding stability. We further build Wild-OmniDocBench, a benchmark
derived from real-world captured documents for robustness evaluation. Integrated into a 1B-parameter
MLLM, our method achieves superior accuracy and robustness across both scanned/digital and
real-world captured scenarios. All models, data synthesis pipelines, and benchmarks will be publicly
released to advance future research in document understanding.

## Key concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/0848 - Towards Real-World Document Parsing via Realistic Scene Synthesis and Document-Aware Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Gengluo, Lyu, Pengyuan, Zhang, Chengquan, Shen, Huawen, Wu, Liang, Wan, Xingyu, Zeng, Gangyan, Hu, Han, Ma, Can, Zhou, Yu

