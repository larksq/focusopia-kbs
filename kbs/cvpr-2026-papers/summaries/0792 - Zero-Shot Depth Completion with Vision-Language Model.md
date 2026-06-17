---
doc_type: short
full_text: sources/0792 - Zero-Shot Depth Completion with Vision-Language Model.md
---

# 0792. Zero-Shot Depth Completion with Vision-Language Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Zero-Shot Depth Completion with Vision-Language Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_Zero-Shot_Depth_Completion_with_Vision-Language_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_Zero-Shot_Depth_Completion_with_Vision-Language_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision language models (VLMs) have achieved remarkable success in semantic understanding tasks under
language guidance, yet their potential for geometric perception remains largely underexplored. This
paper introduces the first VLM-based depth completion framework. With almost no architectural
modifications, we propose a sparse depth injection mechanism that extends the capability of VLM
toward 3D perception through three key aspects: visual tokenization, textual prompt, and textual
supervision. At the visual input side, sparse depth is tokenized to provide absolute scale and
accurate geometric cues, alleviating the scale and camera ambiguities of RGB-only inputs. At the
textual input side, a binary mask derived from sparse depth serves as a prompt, instructing the
model where to complete and where to preserve. At the supervision side, the model is fine-tuned
using text labels generated from sparse depth, requiring no ground-truth depth. Benefiting from the
strong semantic priors and cross-modal expressiveness of VLM, our framework achieves superior
zero-shot performance across diverse sensors, sparsity levels, and scenes.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/0792 - Zero-Shot Depth Completion with Vision-Language Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yan, Zhiqiang, Wu, Yuan, Lee, Gim Hee

