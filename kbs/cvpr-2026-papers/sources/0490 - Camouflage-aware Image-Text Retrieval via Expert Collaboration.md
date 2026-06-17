---
doc_type: source
venue: CVPR 2026
paper_index: 490
---

# 0490. Camouflage-aware Image-Text Retrieval via Expert Collaboration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Camouflage-aware_Image-Text_Retrieval_via_Expert_Collaboration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Camouflage-aware_Image-Text_Retrieval_via_Expert_Collaboration_CVPR_2026_paper.pdf
- Authors: Jiang, Yao, Mao, Zhongkuan, Wu, Xuan, Fu, Keren, Zhao, Qijun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0490 - Camouflage-aware Image-Text Retrieval via Expert Collaboration]]

## Concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Camouflaged scene understanding (CSU) has attracted significant attention due to its broad practical
implications. However, in this field, robust image-text cross-modal alignment remains
under-explored, hindering deeper understanding of camouflaged scenarios and their related
applications. To this end, we focus on the typical image-text retrieval task, and formulate a new
task dubbed "camouflage-aware image-text retrieval" (CA-ITR). We first construct a dedicated
camouflage image-text retrieval dataset (CamoIT), comprising ~10.5K samples with multi-granularity
textual annotations. Benchmark results conducted on CamoIT reveal the underlying challenges of
CA-ITR for existing cutting-edge retrieval techniques, which are mainly caused by objects'
camouflage properties as well as those complex image contents. As a solution, we propose a
camouflage-expert collaborative network (CECNet), which features a dual-branch visual encoder: one
branch captures holistic image representations, while the other incorporates a dedicated model to
inject representations of camouflaged objects. A novel confidence-conditioned graph attention
(C\textsuperscript 2 GA) mechanism is incorporated to exploit the complementarity across branches.
Comparative experiments show that CECNet achieves ~29% overall CA-ITR accuracy boost, surpassing
seven representative retrieval models. The dataset and code will be available at
https://github.com/jiangyao-scu/CA-ITR.

