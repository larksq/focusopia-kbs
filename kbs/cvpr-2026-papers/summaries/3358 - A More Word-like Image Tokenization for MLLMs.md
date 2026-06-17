---
doc_type: short
full_text: sources/3358 - A More Word-like Image Tokenization for MLLMs.md
---

# 3358. A More Word-like Image Tokenization for MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** A More Word-like Image Tokenization for MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_A_More_Word-like_Image_Tokenization_for_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_A_More_Word-like_Image_Tokenization_for_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern multimodal large language models (MLLMs) typically keep the language model fixed and train a
visual projector that maps the pixels into a sequence of tokens in its embedding space, so that
images can be presented in essentially the same form as text. However, the language model has been
optimized to operate on discrete, semantically meaningful tokens, while prevailing visual projectors
transform an image into a long stream of continuous and highly correlated embeddings. This causes
the visual tokens to behave differently from the word-like units that LLMs are originally trained to
understand. We propose a novel Disentangled Visual Tokenization (DiVT) that clusters patch
embeddings into coherent semantic units, so each token corresponds to a distinct visual concept
instead of a rigid grid cell. DiVT further adapts its token budget to image complexity, providing an
explicit accuracy compute trade-off modifying neither the vision encoder nor the language model.
Across diverse multimodal benchmarks, DiVT matches or surpasses baselines with significantly fewer
visual tokens, demonstrating robustness under limited token budgets, significantly reducing memory
cost and latency while making visual inputs more compatible with LLMs. Our code is available at
https://github.com/snuviplab/DiVT.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/3358 - A More Word-like Image Tokenization for MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Hyun, Jeong, Hyemin, Kim, Yejin, Choi, Hyungwook, Cho, Hyunsoo, Kim, Soo Kyung, Lee, Joonseok

