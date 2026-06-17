---
doc_type: source
venue: CVPR 2026
paper_index: 1072
---

# 1072. Focus, Don't Prune: Identifying Instruction-Relevant Regions for Information-Rich Image Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kwon_Focus_Dont_Prune_Identifying_Instruction-Relevant_Regions_for_Information-Rich_Image_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kwon_Focus_Dont_Prune_Identifying_Instruction-Relevant_Regions_for_Information-Rich_Image_Understanding_CVPR_2026_paper.pdf
- Authors: Kwon, Mincheol, Lee, Minseung, Choi, Seonga, Choi, Miso, Oh, Kyeongjin, Lee, Hyunyoung, Park, Cheonyoung, Song, Yongho, Park, Seunghyun, Kim, Jinkyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1072 - Focus, Don't Prune - Identifying Instruction-Relevant Regions for Information-Rich Image Understanding]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Large Vision-Language Models (LVLMs) have shown strong performance across various multimodal tasks
by leveraging the reasoning capabilities of Large Language Models (LLMs). However, processing
visually complex and information-rich images, such as infographics or document layouts, requires
these models to generate a large number of visual tokens, leading to significant computational
overhead. To address this, we propose PinPoint, a novel two-stage framework that first identifies
instruction-relevant image regions and then refines them to extract fine-grained visual features for
improved reasoning and efficiency. Central to our approach is the Instruction-Region Alignment,
which localizes relevant regions using both visual input and textual instructions. We further
introduce new annotations that provide richer ground-truth supervision for instruction-relevant
regions across challenging VQA benchmarks: InfographicVQA, MultiPageDocVQA, and SinglePageDocVQA.
Experimental results show that PinPoint not only achieves superior accuracy compared to existing
methods but also reduces computational overhead by minimizing irrelevant visual tokens.

