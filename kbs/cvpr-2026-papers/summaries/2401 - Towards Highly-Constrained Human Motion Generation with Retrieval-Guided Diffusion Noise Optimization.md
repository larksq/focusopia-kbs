---
doc_type: short
full_text: sources/2401 - Towards Highly-Constrained Human Motion Generation with Retrieval-Guided Diffusion Noise Optimization.md
---

# 2401. Towards Highly-Constrained Human Motion Generation with Retrieval-Guided Diffusion Noise Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Highly-Constrained Human Motion Generation with Retrieval-Guided Diffusion Noise Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Towards_Highly-Constrained_Human_Motion_Generation_with_Retrieval-Guided_Diffusion_Noise_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Towards_Highly-Constrained_Human_Motion_Generation_with_Retrieval-Guided_Diffusion_Noise_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating human motion that satisfies customized zero-shot goal functions, enabling applications
such as controllable character animation and behavior synthesis for virtual agents, is a critical
capability. While current approaches handle many unseen constraints, they fail on tasks with very
challenging spatiotemporal restrictions, such as severe spatial obstacles or specified numbers of
walking steps. To equip motion generators for these highly constrained tasks, we present a
retrieval-guided method built on the training-free diffusion noise optimization framework. The key
idea is to search within large motion datasets for guidance that can potentially satisfy difficult
constraints. We introduce relational task parsing to group target constraints and identify the
difficult ones to be handled by retrieved reference. A better initialization for diffusion noise is
then obtained via a reward-guided mask that combines random noise with retrieved noise. By
optimizing diffusion noise from this improved initialization, we successfully solve highly
constrained generation tasks. By leveraging LLM for relational task parsing, the whole framework is
further enabled to automatically reason for what to retrieve, improving the intelligence of moving
agents under a training-free optimization scheme. Project page:
https://hanchaoliu.github.io/RetrievalGuidedDNO/

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/2401 - Towards Highly-Constrained Human Motion Generation with Retrieval-Guided Diffusion Noise Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Hanchao, Zhang, Fang-Lue, Zhang, Shining, Mu, Tai-Jiang, Hu, Shi-Min

