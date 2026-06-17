---
doc_type: short
full_text: sources/1141 - Language-driven Fine-grained Retrieval.md
---

# 1141. Language-driven Fine-grained Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** Language-driven Fine-grained Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Language-driven_Fine-grained_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Language-driven_Fine-grained_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing fine-grained image retrieval (FGIR) methods learn discriminative embeddings by adopting
semantically sparse one-hot labels derived from category names as supervision. While effective on
seen classes, such supervision overlooks the rich semantics encoded in category names, hindering the
modeling of comparability among cross-category details and, in turn, limiting generalization to
unseen categories. To tackle this, we introduce LaFG, a Language-driven framework for Fine-Grained
Retrieval that converts class names into attribute-level supervision using large language models
(LLMs) and vision-language models (VLMs). Treating each name as a semantic anchor, LaFG prompts an
LLM to generate detailed, attribute-oriented descriptions. To mitigate attribute omission in these
descriptions, it leverages a frozen VLM to project them into a vision-aligned space, clustering them
into a dataset-wide attribute vocabulary while harvesting complementary attributes from related
categories. Leveraging this vocabulary, a global prompt template selects category-relevant
attributes, which are aggregated into category-specific linguistic prototypes. These prototypes
supervise the retrieval model to steer it toward pinpointing visual details consistent with
linguistic descriptions, thus modeling comparability among object details. Extensive evaluations
show that LaFG achieves impressive performance on both fine- and coarse-grained benchmarks and
generalizes well to unseen categories.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1141 - Language-driven Fine-grained Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Shijie, Yu, Xin, Luo, Yadan, Wang, Zijian, Zhang, Pengfei, Huang, Zi

