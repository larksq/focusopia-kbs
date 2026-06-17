---
doc_type: short
full_text: sources/2819 - Same or Not? Enhancing Visual Perception in Vision-Language Models.md
---

# 2819. Same or Not? Enhancing Visual Perception in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Same or Not? Enhancing Visual Perception in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Marsili_Same_or_Not_Enhancing_Visual_Perception_in_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Marsili_Same_or_Not_Enhancing_Visual_Perception_in_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) excel at broad visual understanding but remain coarse-grained, exhibit
visual biases, and miss subtle visual details. Existing training corpora reinforce this limitation
by emphasizing general recognition ("Is it a cat or a dog?") over fine-grained perception. To
address this, we introduce a new training corpus and task designed to enhance the perceptual
abilities of VLMs. TWIN is a large-scale dataset of 561,000 image-pair queries that task models to
determine whether two visually similar images depict the same object, encouraging attention to
nuanced visual cues. The dataset spans a diverse range of everyday objects across contexts,
viewpoints, and appearances. Fine-tuning VLMs on TWIN yields notable gains in fine-grained
recognition, even on unseen domains such as art, animals, plants, and landmarks. To quantify these
gains, we introduce FGVQA, a benchmark suite of 12,000 queries that repurposes fine-grained
recognition and retrieval datasets from multiple domains. While existing VLMs struggle on FGVQA,
when fine-tuned on TWIN they improve by up to 19.3%, without compromising performance on general VQA
benchmarks. Finally, our TWIN dataset scales favorably with object annotations, and our analysis
shows that scale is key to performance. We envision TWIN as a drop-in addition to open-source VLM
training corpora, advancing perceptual precision of future models.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2819 - Same or Not? Enhancing Visual Perception in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Marsili, Damiano, Mehta, Aditya, Lin, Ryan Y., Gkioxari, Georgia

