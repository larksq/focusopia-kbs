---
doc_type: short
full_text: sources/1788 - Lenses - Toward Polysemous Vision-Language Understanding.md
---

# 1788. Lenses: Toward Polysemous Vision-Language Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Lenses: Toward Polysemous Vision-Language Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Alomari_Lenses_Toward_Polysemous_Vision-Language_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Alomari_Lenses_Toward_Polysemous_Vision-Language_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Most vision-language models assume images have a single literal meaning, even though images are
inherently polysemous. We propose a retrieval paradigm that models many-to-many relationships
between images and text using interpretive lenses and introduce Lenses, a multi-prompt embedding
model and dataset for polysemous image-text retrieval. The Lenses dataset contains 105,669 images
and 732,405 captions, with each image paired with multiple captions and image-side prompts annotated
across five categories: Literal, Figurative, Abstract, Background, and Emotional. Building on a
multimodal large language model, the Lenses model uses learned lens tokens to extract lens-specific
embeddings for every image and caption and compares these using a lens-masking similarity function
with a global fallback that prioritizes same-lens matches while retaining a global pathway. Training
uses a category-aware multi-positive contrastive loss and intra-set diversity regularization to
align corresponding perspectives while preventing semantic collapse across lenses. We further
propose lens-aware evaluation protocols, including category-aware ranking, that better reflect how
humans match images and text. Experiments on the Lenses dataset and public benchmarks show that our
model outperforms baselines on literal and non-literal retrieval and reduces over-reliance on
literal cues.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1788 - Lenses - Toward Polysemous Vision-Language Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Alomari, Hani, Asgarov, Ali, Thomas, Chris

