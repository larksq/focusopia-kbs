---
doc_type: short
full_text: sources/0786 - Seeing Clearly, Reasoning Confidently - Plug-and-Play Remedies for Vision Language Model Blindness.md
---

# 0786. Seeing Clearly, Reasoning Confidently: Plug-and-Play Remedies for Vision Language Model Blindness

**Source type:** CVPR 2026 accepted paper
**Paper title:** Seeing Clearly, Reasoning Confidently: Plug-and-Play Remedies for Vision Language Model Blindness
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_Seeing_Clearly_Reasoning_Confidently_Plug-and-Play_Remedies_for_Vision_Language_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_Seeing_Clearly_Reasoning_Confidently_Plug-and-Play_Remedies_for_Vision_Language_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision language models (VLMs) have achieved remarkable success in broad visual understanding, yet
they remain challenged by object-centric reasoning on rare objects due to the scarcity of such
instances in pretraining data. While prior efforts alleviate this issue by retrieving additional
data or introducing stronger vision encoders, these methods are still computationally intensive
during finetuning VLMs and don't fully exploit the original training data. In this paper, we
introduce an efficient plug-and-play module that substantially improves VLMs' reasoning over rare
objects by refining visual tokens and enriching input text prompts, without VLMs finetuning.
Specifically, we propose to learn multi-modal class embeddings for rare objects by leveraging prior
knowledge from vision foundation models and synonym-augmented text descriptions, compensating for
limited training examples. These embeddings refine the visual tokens in VLMs through a lightweight
attention-based enhancement module that improves fine-grained object details. In addition, we use
the learned embeddings as object-aware detectors to generate informative hints, which are injected
into the text prompts to help guide the VLM's attention toward relevant image regions. Experiments
on two benchmarks show consistent and substantial gains for pretrained VLMs in rare object
recognition and reasoning. Further analysis reveals how our method strengthens the VLM's ability to
focus on and reason about rare objects. Code is available at https://github.com/XinHu98/seeing

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0786 - Seeing Clearly, Reasoning Confidently - Plug-and-Play Remedies for Vision Language Model Blindness]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Xin, Ni, Haomiao, Zhang, Yunbei, Hamm, Jihun, Li, Zechen, Ding, Zhengming

