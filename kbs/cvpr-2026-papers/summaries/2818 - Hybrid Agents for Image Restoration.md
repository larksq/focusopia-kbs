---
doc_type: short
full_text: sources/2818 - Hybrid Agents for Image Restoration.md
---

# 2818. Hybrid Agents for Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hybrid Agents for Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Hybrid_Agents_for_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Hybrid_Agents_for_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing Image Restoration (IR) studies typically focus on task-specific or universal modes
individually, relying on the mode selection of users and lacking cooperation between multiple
task-specific/universal restoration modes. This leads to insufficient interaction for unprofessional
users and limits their restoration capability for complicated real-world applications. In this work,
we present HybridAgent, intending to incorporate multiple restoration modes into a unified image
restoration model and achieve intelligent and efficient user interaction through our proposed hybrid
agents. Concretely, we propose the hybrid rule of fast, slow, and feedback restoration agents. Here,
the slow restoration agent optimizes the powerful multimodal large language model (MLLM) with our
proposed instruction-tuning dataset to identify degradations within images with ambiguous user
prompts and invokes proper restoration tools accordingly. The fast restoration agent is designed
based on a lightweight large language model (LLM) via in-context learning to understand the user
prompts with simple and clear requirements, which can obviate the unnecessary time/resource costs of
MLLM. Moreover, we introduce the mixed distortion removal mode for our HybridAgents, which is
crucial but not concerned in previous agent-based works. It can effectively prevent the error
propagation of step-by-step image restoration and largely improve the efficiency of the agent
system. We validate the effectiveness of HybridAgent with both synthetic and real-world IR tasks.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2818 - Hybrid Agents for Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Bingchen, Li, Xin, Lu, Yiting, Chen, Zhibo

