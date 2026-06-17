---
doc_type: short
full_text: sources/0821 - Evo-Retriever - LLM-Guided Curriculum Evolution with Viewpoint-Pathway Collaboration for Multimodal Document Retrieval.md
---

# 0821. Evo-Retriever: LLM-Guided Curriculum Evolution with Viewpoint-Pathway Collaboration for Multimodal Document Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** Evo-Retriever: LLM-Guided Curriculum Evolution with Viewpoint-Pathway Collaboration for Multimodal Document Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Evo-Retriever_LLM-Guided_Curriculum_Evolution_with_Viewpoint-Pathway_Collaboration_for_Multimodal_Document_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Evo-Retriever_LLM-Guided_Curriculum_Evolution_with_Viewpoint-Pathway_Collaboration_for_Multimodal_Document_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual-language models (VLMs) excel at data mappings, but real-world document heterogeneity and
unstructuredness disrupt the consistency of cross-modal embeddings. Recent late-interaction methods
enhance image-text alignment through multi-vector representations, yet traditional training with
limited samples and static strategies cannot adapt to the model's dynamic evolution, causing
cross-modal retrieval confusion. To overcome this, we introduce Evo-Retriever, a retrieval framework
featuring an LLM-guided curriculum evolution built upon a novel Viewpoint-Pathway collaboration.
First, we employ multi-view image alignment to enhance fine-grained matching via multi-scale and
multi-directional perspectives. Then, a bidirectional contrastive learning strategy generates "hard
queries" and establishes complementary learning paths for visual and textual disambiguation to
rebalance supervision. Finally, the model-state summary from the above collaboration is fed into an
LLM meta-controller, which adaptively adjusts the training curriculum using expert knowledge to
promote the model's evolution. On ViDoRe V2 and MMEB (VisDoc), Evo-Retriever achieves
state-of-the-art performance, with nDCG@5 scores of 65.2 % and 77.1 %.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0821 - Evo-Retriever - LLM-Guided Curriculum Evolution with Viewpoint-Pathway Collaboration for Multimodal Document Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Weiqing, Guo, Jinyue, Wang, Yaqi, Xiao, Haiyang, Zhang, Yuewei, Liu, Guohua, Wang, Hao Henry

