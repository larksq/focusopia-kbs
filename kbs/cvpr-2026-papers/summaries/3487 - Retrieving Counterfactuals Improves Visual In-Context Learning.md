---
doc_type: short
full_text: sources/3487 - Retrieving Counterfactuals Improves Visual In-Context Learning.md
---

# 3487. Retrieving Counterfactuals Improves Visual In-Context Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Retrieving Counterfactuals Improves Visual In-Context Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiong_Retrieving_Counterfactuals_Improves_Visual_In-Context_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiong_Retrieving_Counterfactuals_Improves_Visual_In-Context_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) have achieved impressive performance across a wide range of multimodal
reasoning tasks, but they often struggle to disentangle fine-grained visual attributes and reason
about underlying causal relationships. In-context learning (ICL) offers a promising avenue for VLMs
to adapt to new tasks, but its effectiveness critically depends on the selection of demonstration
examples. Existing retrieval-augmented approaches typically rely on passive similarity-based
retrieval, which tends to select correlated but non-causal examples, amplifying spurious
associations and limiting model robustness. We introduce CIRCLES (Composed Image Retrieval for
Causal Learning Example Selection), a novel framework that actively constructs demonstration sets by
retrieving counterfactual-style examples through targeted, attribute-guided composed image
retrieval. By incorporating counterfactual-style examples, CIRCLES enables VLMs to implicitly reason
about the causal relations between attributes and outcomes, moving beyond superficial correlations
and fostering more robust and grounded reasoning. Comprehensive experiments on four diverse datasets
demonstrate that CIRCLES consistently outperforms existing methods across multiple architectures,
especially on small-scale models, with pronounced gains under information scarcity. Furthermore,
CIRCLES retrieves more diverse and causally informative examples, providing qualitative insights
into how models leverage in-context demonstrations for improved reasoning. Our code is available at
https://github.com/gzxiong/CIRCLES.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3487 - Retrieving Counterfactuals Improves Visual In-Context Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiong, Guangzhi, Sinha, Sanchit, He, Zhenghao, Zhang, Aidong

