---
doc_type: short
full_text: sources/0978 - Rethinking MLLM Itself as a Segmenter with a Single Segmentation Token.md
---

# 0978. Rethinking MLLM Itself as a Segmenter with a Single Segmentation Token

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking MLLM Itself as a Segmenter with a Single Segmentation Token
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Rethinking_MLLM_Itself_as_a_Segmenter_with_a_Single_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Rethinking_MLLM_Itself_as_a_Segmenter_with_a_Single_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent segmentation methods leveraging Multi-modal Large Language Models (MLLMs) have shown reliable
object-level segmentation and enhanced spatial perception. However, almost all previous methods
predominantly rely on specialist mask decoders to interpret masks from generated
segmentation-related embeddings and visual features, or incorporate multiple additional tokens to
assist. This paper aims to investigate whether and how we can unlock segmentation from MLLM itSELF
with 1 segmentation Embedding (SELF1E) while achieving competitive results, which eliminates the
need for external decoders. To this end, our approach targets the fundamental limitation of
resolution reduction in pixel-shuffled image features from MLLMs. First, we retain image features at
their original uncompressed resolution, and refill them with residual features extracted from
MLLM-processed compressed features, thereby improving feature precision. Subsequently, we integrate
pixel-unshuffle operations on image features with and without LLM processing, respectively, to
unleash the details of compressed features and amplify the residual features under uncompressed
resolution, which further enhances the resolution of refilled features. Moreover, we redesign the
attention mask with dual perception pathways, i.e., image-to-image and image-to-segmentation,
enabling rich feature interaction between pixels and the segmentation token. Comprehensive
experiments across multiple segmentation tasks validate that SELF1E achieves performance competitive
with specialist mask decoder-based methods, demonstrating the feasibility of decoder-free
segmentation in MLLMs. Project page: https://github.com/ANDYZAQ/SELF1E.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0978 - Rethinking MLLM Itself as a Segmenter with a Single Segmentation Token]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Anqi, Ji, Xiaokang, Gao, Guangyu, Jiao, Jianbo, Liu, Chi Harold, Wei, Yunchao

