---
doc_type: short
full_text: sources/1970 - FabricGen - Microstructure-Aware Woven Fabric Generation.md
---

# 1970. FabricGen: Microstructure-Aware Woven Fabric Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FabricGen: Microstructure-Aware Woven Fabric Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_FabricGen_Microstructure-Aware_Woven_Fabric_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_FabricGen_Microstructure-Aware_Woven_Fabric_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Woven fabric materials are widely used in rendering applications, yet designing realistic examples
typically involves multiple stages, requiring expertise in weaving principles and texture authoring.
Recent advances have explored diffusion models to streamline this process; however, pre-trained
diffusion models often struggle to generate intricate yarn-level details that conform to weaving
rules. To address this, we present FabricGen, an end-to-end framework for generating high-quality
woven fabric materials from textual descriptions. A key insight of our method is the decomposition
of macro-scale textures and micro-scale weaving patterns. To generate macro-scale textures free from
microstructures, we fine-tune pre-trained diffusion models on a collected dataset of
microstructure-free fabrics. As for micro-scale weaving patterns, we develop an enhanced procedural
geometric model capable of synthesizing natural yarn-level geometry with yarn sliding and flyaway
fibers. The procedural model is driven by a specialized large language model, WeavingLLM, which is
fine-tuned on an annotated dataset of formatted weaving drafts, and prompt-tuned with
domain-specific fabric expertise. Through fine-tuning and prompt tuning, WeavingLLM learns to design
weaving drafts and fabric parameters from textual prompts, enabling the procedural model to produce
diverse weaving patterns that stick to weaving principles. The generated macro-scale texture, along
with the micro-scale geometry, can be used for fabric rendering. Consequently, our framework
produces materials with significantly richer detail and realism compared to prior generative models.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1970 - FabricGen - Microstructure-Aware Woven Fabric Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Yingjie, Luo, Di, Wang, Zixiong, Ling, Xiaoli, Yang, Jian, Wang, Beibei

