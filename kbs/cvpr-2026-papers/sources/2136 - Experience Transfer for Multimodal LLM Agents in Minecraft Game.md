---
doc_type: source
venue: CVPR 2026
paper_index: 2136
---

# 2136. Experience Transfer for Multimodal LLM Agents in Minecraft Game

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Experience_Transfer_for_Multimodal_LLM_Agents_in_Minecraft_Game_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Experience_Transfer_for_Multimodal_LLM_Agents_in_Minecraft_Game_CVPR_2026_paper.pdf
- Authors: Li, Chenghao, Liu, Jun, Zhang, Songbo, Jian, Huadong, Ni, Hao, Lee, Lik-Hang, Bae, Sung-Ho, Wang, Guoqing, Yang, Yang, Zhang, Chaoning
- Local PDF: not downloaded

## Linked summary

- [[summaries/2136 - Experience Transfer for Multimodal LLM Agents in Minecraft Game]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Multimodal LLM agents operating in complex game environments must continually reuse past experience
to solve new tasks efficiently. In this work, we propose Echo, a transfer-oriented memory framework
that enables agents to derive actionable knowledge from prior interactions rather than treating
memory as a passive repository of static records. To make transfer explicit, Echo decomposes
reusable knowledge into five dimensions: structure, attribute, process, function, and interaction.
This formulation allows the agent to identify recurring patterns shared across different tasks and
infer what prior experience remains applicable in new situations. Building on this formulation, Echo
leverages In-Context Analogy Learning (ICAL) to retrieve relevant experiences and adapt them to
unseen tasks through contextual examples. Experiments in Minecraft show that, under a from-scratch
learning setting, Echo achieves a 1.3x-1.7x speed-up on object-unlocking tasks. Moreover, Echo
exhibits a burst-like chain-unlocking phenomenon, rapidly unlocking multiple similar items within a
short time interval after acquiring transferable experience. These results suggest that experience
transfer is a promising direction for improving the efficiency and adaptability of multimodal LLM
agents in complex interactive environments.

