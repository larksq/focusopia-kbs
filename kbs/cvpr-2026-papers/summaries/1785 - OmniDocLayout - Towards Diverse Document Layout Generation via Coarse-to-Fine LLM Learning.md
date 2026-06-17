---
doc_type: short
full_text: sources/1785 - OmniDocLayout - Towards Diverse Document Layout Generation via Coarse-to-Fine LLM Learning.md
---

# 1785. OmniDocLayout: Towards Diverse Document Layout Generation via Coarse-to-Fine LLM Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniDocLayout: Towards Diverse Document Layout Generation via Coarse-to-Fine LLM Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_OmniDocLayout_Towards_Diverse_Document_Layout_Generation_via_Coarse-to-Fine_LLM_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_OmniDocLayout_Towards_Diverse_Document_Layout_Generation_via_Coarse-to-Fine_LLM_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Document AI has advanced rapidly and is attracting increasing attention. Yet, while most efforts
have focused on document layout analysis (DLA), its generative counterpart, layout generation,
remains underexplored. Distinct from traditional graphic layout design and room layout planning,
document layout generation typically involves a larger number of elements per page and exhibits
greater structural diversity and complexity. Currently, a major obstacle lies in the scarcity of
diverse document layouts: academic papers with Manhattan-style structures dominate existing studies,
while open-world genres such as newspapers and magazines remain severely underrepresented. To
address this gap, we curate OmniDocLayout-1M, the first million-scale dataset of diverse document
layouts, covering six common document types and comprising contemporary layouts collected from
multiple sources. Moreover, since existing methods struggle in complex domains and often fail to
arrange long sequences coherently, we introduce OmniDocLayout-LLM, a 0.5B model with designed
two-stage Coarse-to-Fine learning paradigm: 1) learning universal layout principles from our dataset
with coarse category definitions, and 2) transferring the knowledge to a specific domain with few
fine-grained annotated samples. Extensive experiments demonstrate that our approach achieves strong
performance on multiple domains in M^6Doc dataset, substantially surpassing both existing layout
generation experts and several latest general-purpose LLMs. More information can be found at
https://github.com/opendatalab/OmniDocLayout.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/document-intelligence|Document Intelligence]]
- [[concepts/document-understanding|Document Understanding]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1785 - OmniDocLayout - Towards Diverse Document Layout Generation via Coarse-to-Fine LLM Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Hengrui, Gu, Zhuangcheng, Zhao, Zhiyuan, Wen, Zichen, Wang, Bin, Li, Weijia, He, Conghui

