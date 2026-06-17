---
doc_type: source
venue: CVPR 2026
paper_index: 1341
---

# 1341. Red-teaming Retrieval-Augmented Diffusion Models via Poisoning Knowledge Bases

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lyu_Red-teaming_Retrieval-Augmented_Diffusion_Models_via_Poisoning_Knowledge_Bases_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lyu_Red-teaming_Retrieval-Augmented_Diffusion_Models_via_Poisoning_Knowledge_Bases_CVPR_2026_paper.pdf
- Authors: Lyu, Xinqi, Liu, Yihao, Wang, Dong, Xiao, Bin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1341 - Red-teaming Retrieval-Augmented Diffusion Models via Poisoning Knowledge Bases]]

## Concepts

- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Abstract

Retrieval-augmented diffusion models (RAG-DMs) have been increasingly deployed across applications,
reflecting a broader trend of adopting retrieval-augmented pipelines in AI agent systems and the
emerging OpenClaw framework. Despite the success, their trustworthiness remains underexplored.
Existing backdoor attacks focus on either manipulating the generation phase or the retrieval phase
under the white-box setting, which suffer from knowledge conflicts between retrieved images and user
prompts. To bridge this gap, we propose a novel red-teaming approach JOB, which is the first jointly
optimized backdoor attack tailored to black-box RAG-DMs. Specifically, JOB poisons the knowledge
base with a small number of target class images and learns a trigger through multi-objective
optimization, steering retrieval toward poisoned images and aligning the generated outputs with the
target class, while preserving benign performance. Experiments show that JOB effectively attacks
black-box RAG-DMs, achieving high success rates and outperforming state-of-the-art baselines.

