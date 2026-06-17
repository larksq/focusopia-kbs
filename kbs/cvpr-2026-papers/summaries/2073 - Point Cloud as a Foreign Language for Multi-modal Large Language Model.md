---
doc_type: short
full_text: sources/2073 - Point Cloud as a Foreign Language for Multi-modal Large Language Model.md
---

# 2073. Point Cloud as a Foreign Language for Multi-modal Large Language Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Point Cloud as a Foreign Language for Multi-modal Large Language Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Paul_Point_Cloud_as_a_Foreign_Language_for_Multi-modal_Large_Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Paul_Point_Cloud_as_a_Foreign_Language_for_Multi-modal_Large_Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-modal large language models (MLLMs) have shown remarkable progress in integrating visual and
linguistic understanding. Recent efforts have extended these capabilities to 3D understanding
through encoder-based architectures that rely on pre-trained 3D encoders to extract geometric
features. However, such approaches suffer from semantic misalignment between geometric and
linguistic spaces, resolution sensitivity, and substantial computational overhead. In this work, we
present SAGE, the first end-to-end 3D MLLM that directly processes raw point clouds without relying
on a pre-trained 3D encoder. Our approach introduces a lightweight 3D tokenizer that combines
geometric sampling and neighbourhood aggregation with vector quantization to convert point clouds
into discrete tokens--treating 3D data as a foreign language that naturally extends the LLM's
vocabulary. Furthermore, to enhance the model's reasoning capability on complex 3D tasks, we propose
a preference optimization training strategy with a semantic alignment-based reward, specifically
designed for open-ended 3D question answering where responses are descriptive. Extensive experiments
across diverse 3D understanding benchmarks demonstrate that our end-to-end approach outperforms
existing encoder-based methods while offering significant advantages in computational efficiency,
generalization across LLM backbones, and robustness to input resolution variations. Code is
available at: https://github.com/snehaputul/SAGE3D.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/2073 - Point Cloud as a Foreign Language for Multi-modal Large Language Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Paul, Sneha, Patterson, Zachary, Bouguila, Nizar

