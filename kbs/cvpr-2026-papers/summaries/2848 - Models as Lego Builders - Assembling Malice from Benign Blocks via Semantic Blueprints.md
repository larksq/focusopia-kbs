---
doc_type: short
full_text: sources/2848 - Models as Lego Builders - Assembling Malice from Benign Blocks via Semantic Blueprints.md
---

# 2848. Models as Lego Builders: Assembling Malice from Benign Blocks via Semantic Blueprints

**Source type:** CVPR 2026 accepted paper
**Paper title:** Models as Lego Builders: Assembling Malice from Benign Blocks via Semantic Blueprints
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Models_as_Lego_Builders_Assembling_Malice_from_Benign_Blocks_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Models_as_Lego_Builders_Assembling_Malice_from_Benign_Blocks_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the rapid progress of Large Vision-Language Models (LVLMs), the integration of visual
modalities introduces new safety vulnerabilities that adversaries can exploit to elicit biased or
malicious outputs. In this paper, we demonstrate an underexplored vulnerability via semantic slot
filling, where LVLMs complete missing slot values with unsafe content even when the slot types are
deliberately crafted to appear benign. Building on this finding, we propose StructAttack, a simple
yet effective single-query jailbreak framework under black-box settings. StructAttack decomposes a
harmful query into a central topic and a set of benign-looking slot types, then embeds them as
structured visual prompts (e.g., mind maps, tables, or sunburst diagrams) with small random
perturbations. Paired with a completion-guided instruction, LVLMs automatically recompose the
concealed semantics and generate unsafe outputs without triggering safety mechanisms. Although each
slot appears benign in isolation (local benignness), StructAttack exploits LVLMs' reasoning to
assemble these slots into coherent harmful semantics. Extensive experiments on multiple models and
benchmarks show the efficacy of our proposed StructAttack.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2848 - Models as Lego Builders - Assembling Malice from Benign Blocks via Semantic Blueprints]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Chenxi, Liu, Xianggan, Shen, Dake, Du, Yaosong, Yao, Zhibo, Jiang, Hao, Jiang, Linyi, Cao, Chengwei, Zhang, Jingzhe, Peng, RanYi, Bai, Peiling, Huang, Xiande

