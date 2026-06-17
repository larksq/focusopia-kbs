---
doc_type: short
full_text: sources/2159 - Ego2Web - A Web Agent Benchmark Grounded in Egocentric Videos.md
---

# 2159. Ego2Web: A Web Agent Benchmark Grounded in Egocentric Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Ego2Web: A Web Agent Benchmark Grounded in Egocentric Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Ego2Web_A_Web_Agent_Benchmark_Grounded_in_Egocentric_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Ego2Web_A_Web_Agent_Benchmark_Grounded_in_Egocentric_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal AI agents are increasingly automating complex real-world workflows that involve online
web execution. However, current web-agent benchmarks suffer from a critical limitation: they focus
entirely on web-based interaction and perception, lacking grounding in the user's real-world
physical surroundings. This limitation prevents evaluation in crucial scenarios, such as when an
agent must use egocentric visual perception (e.g., via AR glasses) to recognize an object in the
user's surroundings and then complete a related task online (e.g., making a purchase related to that
object). To address this gap, we introduce Ego2Web, the first benchmark designed to bridge
egocentric video perception and web agent execution. Ego2Web pairs real-world first-person video
recordings with web tasks that require visual understanding, web task planning, and interaction in
an online environment for successful completion. We utilize an automatic data-generation pipeline
combined with human verification and refinement to curate well- constructed, high-quality video-task
pairs across diverse task types, including e-commerce, media retrieval, knowledge lookup, etc. To
facilitate accurate and scalable evaluation for our benchmark, we also develop a novel
LLM-as-a-Judge automatic evaluation method, Ego2WebJudge, which achieves approximately 84% agreement
with human judgment, substantially higher than existing evaluation methods. Experiments with diverse
SoTA agents on our Ego2Web benchmark show that their performance is still weak, with substantial
headroom across all task categories. We also conduct a comprehensive ablation study on task design,
highlighting the necessity of accurate video understanding in Ego2Web and the limitations of current
agents. We hope Ego2Web can be a critical new resource for developing capable AI assistants that can
seamlessly see, understand, and act across the physical and digital worlds.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/2159 - Ego2Web - A Web Agent Benchmark Grounded in Egocentric Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Shoubin, Shu, Lei, Yang, Antoine, Fu, Yao, Sunkara, Srinivas, Wang, Maria, Chen, Jindong, Bansal, Mohit, Gong, Boqing

