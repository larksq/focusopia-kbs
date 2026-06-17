---
doc_type: short
full_text: sources/3906 - Structural Graph Probing of Vision-Language Models.md
---

# 3906. Structural Graph Probing of Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Structural Graph Probing of Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Structural_Graph_Probing_of_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Structural_Graph_Probing_of_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) achieve strong multimodal performance, yet how computation is
organized across populations of neurons remains poorly understood. In this work, we study VLMs
through the lens of neural topology, representing each layer as a within-layer correlation graph
derived from neuron-neuron co-activations. This view allows us to ask whether population-level
structure is behaviorally meaningful, how it changes across modalities and depth, and whether it
identifies causally influential internal components under intervention. We show that correlation
topology carries recoverable behavioral signal; moreover, cross-modal structure progressively
consolidates with depth around a compact set of recurrent hub neurons, whose targeted perturbation
materially alters model output. Neural topology thus emerges as a meaningful intermediate scale for
VLM interpretability: richer than local attribution, more tractable than full circuit recovery, and
empirically tied to multimodal behavior. Code is publicly available at
https://github.com/he-h/vlm-graph-probing.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3906 - Structural Graph Probing of Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Haoyu, Zhuo, Yue, Zheng, Yu, Wang, Qi R.

