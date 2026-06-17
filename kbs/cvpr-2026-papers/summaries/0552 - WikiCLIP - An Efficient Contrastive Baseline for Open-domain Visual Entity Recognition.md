---
doc_type: short
full_text: sources/0552 - WikiCLIP - An Efficient Contrastive Baseline for Open-domain Visual Entity Recognition.md
---

# 0552. WikiCLIP: An Efficient Contrastive Baseline for Open-domain Visual Entity Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** WikiCLIP: An Efficient Contrastive Baseline for Open-domain Visual Entity Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ning_WikiCLIP_An_Efficient_Contrastive_Baseline_for_Open-domain_Visual_Entity_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ning_WikiCLIP_An_Efficient_Contrastive_Baseline_for_Open-domain_Visual_Entity_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-domain visual entity recognition (VER) seeks to associate images with entities in encyclopedic
knowledge bases such as Wikipedia. Recent generative methods tailored for VER demonstrate strong
performance but incur high computational costs, limiting their scalability and practical deployment.
In this work, we revisit the contrastive paradigm for VER and introduce WikiCLIP, a simple yet
effective framework that establishes a strong and efficient baseline for open-domain VER. WikiCLIP
leverages large language model embeddings as knowledge-rich entity representations and enhances them
with a Vision-Guided Knowledge Adaptor (VGKA) that aligns textual semantics with visual cues at the
patch level. To further encourage fine-grained discrimination, a Hard Negative Synthesis Mechanism
generates visually similar but semantically distinct negatives during training. Experimental results
on popular open-domain VER benchmarks, such as OVEN, demonstrate that WikiCLIP significantly
outperforms strong baselines. Specifically, WikiCLIP achieves a 16% improvement on the challenging
OVEN unseen set, while reducing inference latency by nearly 100 times compared with the leading
generative model, AutoVER. The project page is available at
https://artanic30.github.io/project_pages/WikiCLIP/.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]

## Source note

- [[sources/0552 - WikiCLIP - An Efficient Contrastive Baseline for Open-domain Visual Entity Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ning, Shan, Qiu, Longtian, Sun, Jiaxuan, He, Xuming

