---
doc_type: short
full_text: sources/2018 - Cross-modal Fuzzy Alignment Network for Text-Aerial Person Retrieval and A Large-scale Benchmark.md
---

# 2018. Cross-modal Fuzzy Alignment Network for Text-Aerial Person Retrieval and A Large-scale Benchmark

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-modal Fuzzy Alignment Network for Text-Aerial Person Retrieval and A Large-scale Benchmark
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_Cross-modal_Fuzzy_Alignment_Network_for_Text-Aerial_Person_Retrieval_and_A_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_Cross-modal_Fuzzy_Alignment_Network_for_Text-Aerial_Person_Retrieval_and_A_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-aerial person retrieval aims to identify targets in UAV-captured images from eyewitness
descriptions, supporting intelligent transportation and public security applications. Compared to
ground-view text-image person retrieval, UAV-captured images often suffer from degraded visual
information due to drastic variations in viewing angles and flight altitudes, making semantic
alignment with textual descriptions very challenging. To address this issue, we propose a novel
Cross-modal Fuzzy Alignment Network (CFANet), which quantifies the token-level reliability by fuzzy
logic to achieve accurate fine-grained alignment and incorporates ground-view images as a bridge
agent to further mitigate the gap between aerial images and text descriptions, for text-aerial
person retrieval. In particular, we design the Fuzzy Token Alignment module that employs the fuzzy
membership function to dynamically model token-level association strength and suppress the influence
of unobservable or noisy tokens. It can alleviate the semantic inconsistencies caused by missing
visual cues and significantly enhance the robustness of token-level semantic alignment. Moreover, to
further mitigate the gap between aerial images and text descriptions, we design a Context-Aware
Dynamic Alignment module to incorporates the ground-view agent as a bridge in text-aerial alignment
and adaptively combine direct alignment and agent-assisted alignment to improve the robustness. In
addition, we construct a large-scale benchmark dataset called AERI-PEDES by using a chain-of-thought
to decompose text generation into attribute parsing, initial captioning, and refinement, thus
boosting textual accuracy and semantic consistency. Experiments on AERI-PEDES and TBAPR demonstrate
the superiority of our method. The code and dataset will be publicly released.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/2018 - Cross-modal Fuzzy Alignment Network for Text-Aerial Person Retrieval and A Large-scale Benchmark]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Yifei, Li, Chenglong, Zhang, Yuyang, Hu, Guyue, Tang, Jin

